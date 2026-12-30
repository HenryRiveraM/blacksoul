const $ = selector => document.querySelector(selector)
const $$ = selector => document.querySelectorAll(selector)
const compact = matchMedia('(max-width: 960px)')
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const home = $('#home')
const reader = $('#reader')
const spread = $('.spread')
const selector = $('#page')
const dialog = $('#history')
const products = []
let page = 1
let opener
let transitions = []

function element(tag, className, text) {
  const node = document.createElement(tag)
  if (className) node.className = className
  if (text) node.textContent = text
  return node
}

function panel({ secciones }, index) {
  const sheet = element('article', 'paper sheet')
  if (index === 3) sheet.classList.add('brewers')
  for (const { titulo, nota, grupos, pie } of secciones) {
    const section = element('section')
    section.append(element('h2', titulo.length > 22 ? 'display long' : 'display', titulo))
    if (nota) section.append(element('p', 'note', index === 3 ? 'Nanolotes · Elige un método para ver cómo se prepara' : nota))
    for (const grupo of grupos) {
      const list = element('dl')
      for (const [nombre, precio, detalle] of grupo) {
        const row = element('div', 'item')
        const key = nombre === 'Americano' && index === 0 ? 'Americano frío' : nombre
        const [photo, description] = fichas[key] || []
        const product = { key, nombre, precio, titulo, photo, description: detalle || description, method: metodos[key], index }
        products.push(product)
        const label = element('dt')
        const button = element('button', 'product-link', nombre)
        button.setAttribute('aria-haspopup', 'dialog')
        button.onclick = () => showProduct(product)
        label.append(button)
        row.append(label, element('dd', 'price', precio))
        list.append(row)
        if (detalle) row.append(element('dd', 'description', detalle))
      }
      section.append(list)
    }
    if (pie) section.append(element('p', 'aside', pie))
    sheet.append(section)
  }
  if (index === 3) {
    const tools = $('.drawings').cloneNode()
    tools.className = 'tools'
    sheet.append(tools)
  }
  return sheet
}

const panels = carta.map(panel)
const story = $('.story').cloneNode(true)
story.querySelector('h2').removeAttribute('id')
story.classList.add('paper', 'sheet')
panels.push(story)
const names = [...carta.map(item => item.titulo), 'Nuestro café']
names.forEach((name, index) => selector.add(new Option(name, index)))

function finishFold() {
  resetPaper()
  home.hidden = document.body.classList.contains('reading')
  reader.hidden = !home.hidden
  home.classList.remove('folding')
  reader.classList.remove('folding')
}

function stopAnimations() {
  transitions.forEach(animation => {
    animation.onfinish = null
    animation.cancel()
  })
  transitions = []
  finishFold()
}

function animate(node, frames, duration, reverse = false) {
  const animation = node.animate(frames, {
    duration, direction: reverse ? 'reverse' : 'normal',
    easing: 'cubic-bezier(.42, .04, .25, 1)'
  })
  transitions.push(animation)
  return animation
}

// El lomo izquierdo sirve de bisagra a la portada y los dos laterales
// giran desde el panel central. Al cerrar se invierte el mismo movimiento.
function fold(closing) {
  if (reducedMotion.matches) return finishFold()
  home.hidden = reader.hidden = false
  home.classList.add('folding')
  if (closing) reader.classList.add('folding')
  const stack = $('.stack')
  const start = stack.getBoundingClientRect()
  const target = spread.children[compact.matches ? 0 : 1].getBoundingClientRect()
  const scale = target.width / stack.offsetWidth
  const dx = target.left + target.width / 2 - start.left - start.width / 2
  const dy = target.top + stack.offsetHeight * scale / 2 - start.top - start.height / 2
  const duration = closing ? 490 : 640
  const motion = animate(stack, [
    { transform: 'rotate(var(--angle))' },
    { transform: `translate(${dx}px, ${dy}px) scale(${scale})` }
  ], duration, closing)
  motion.onfinish = finishFold
  for (const tab of $$('.tab')) {
    animate(tab, [
      { opacity: 1 }, { opacity: 1, offset: .22 },
      { opacity: 0, offset: .38 }, { opacity: 0 }
    ], duration, closing)
  }
  const turn = animate(bendPaper(), [
    { transform: 'perspective(1800px) rotateY(0deg)' },
    { transform: 'perspective(1800px) rotateY(-100deg)' }
  ], duration, closing)
  followTurn(turn)
  if (compact.matches) {
    animate(spread, [
      { transform: 'perspective(1600px) rotateY(42deg)', opacity: 0 },
      { opacity: 1, offset: .4 },
      { transform: 'perspective(1600px) rotateY(0)', opacity: 1 }
    ], duration, closing)
  } else {
    animate(spread, [
      { opacity: 0, transform: 'scale(.86)' },
      { opacity: 1, offset: .36 },
      { opacity: 1, transform: 'scale(1)' }
    ], duration, closing)
    for (const [i, angle, edge] of [[0, 156, 'right'], [2, -156, 'left']]) {
      const wing = spread.children[i]
      wing.style.backfaceVisibility = 'hidden'
      wing.style.transformOrigin = edge + ' 30%'
      animate(wing, [
        { transform: `rotateY(${angle}deg)`, opacity: 0 },
        { opacity: 1, offset: .5 },
        { transform: 'rotateY(0deg)', opacity: 1 }
      ], duration, closing)
    }
  }
}

function render() {
  const back = page >= 3
  const start = back ? 3 : 0
  spread.replaceChildren(...(compact.matches ? [panels[page]] : panels.slice(start, start + 3)))
  selector.value = page
  $$('.flip span').forEach(label => label.textContent = t(back ? 'Cafés y pastelería' : 'Métodos y jugos'))
  $('.status').textContent = compact.matches ? t(names[page]) : names.slice(start, start + 3).map(t).join(', ')
}

function toggleMenu(open, source) {
  stopAnimations()
  if (open) {
    opener = source
    page = Number(source.dataset.page ?? 1)
    render()
  }
  window.scrollTo(0, 0)
  $('.home-nav').hidden = open
  $('.reader-nav').hidden = !open
  document.body.classList.toggle('reading', open)
  home.inert = open
  reader.inert = !open
  fold(!open)
  const focus = open ? (compact.matches ? $('.close') : $('.reader-nav .flip')) : opener
  focus.focus({preventScroll: true})
}

function changePage(next, direction = 1) {
  stopAnimations()
  page = (next + panels.length) % panels.length
  render()
  window.scrollTo(0, 0)
  if (!reducedMotion.matches) {
    animate(spread, [
      { transform: `perspective(1800px) rotateY(${direction * (compact.matches ? 52 : 80)}deg)`, opacity: .25 },
      { transform: 'perspective(1800px) rotateY(0)', opacity: 1 }
    ], 360)
  }
}

$$('.stack button, .nav-menu').forEach(button => button.onclick = () => toggleMenu(true, button))
$('.close').onclick = () => toggleMenu(false)
$('.brand').onclick = () => reader.inert ? window.scrollTo(0, 0) : toggleMenu(false)
$('.about').onclick = () => dialog.showModal()
$('.dismiss').onclick = () => dialog.close()
dialog.onclick = event => {
  if (event.target === dialog) dialog.close()
}
selector.onchange = () => changePage(Number(selector.value))
function step(direction) {
  if (compact.matches) changePage(page + direction, direction)
  else changePage(page < 3 ? 3 : 1, direction)
}
$$('.next, .flip').forEach(button => button.onclick = () => step(1))
$('.prev').onclick = () => step(-1)
document.addEventListener('keydown', event => {
  if ($('dialog[open]') || reader.inert || event.altKey || event.metaKey || event.ctrlKey) return
  if (event.key === 'Escape') toggleMenu(false)
  if (event.target === selector) return
  if (event.key === 'ArrowRight') step(1)
  if (event.key === 'ArrowLeft') step(-1)
})
compact.addEventListener('change', () => {
  if (!reader.inert) {
    stopAnimations()
    render()
  }
})

// Al arrastrar la portada se controla directamente la línea de tiempo del pliegue.
function dragPaper(surface, opening) {
  let drag
  surface.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || $('.folding') || event.target.closest('a,.gallery')) return
    drag = { x: event.clientX, y: event.clientY, id: event.pointerId, progress: 0, active: false }
  })
  window.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return
    const dx = drag.x - event.clientX
    if (!drag.active) {
      if (Math.abs(event.clientY - drag.y) > 10) { drag = null; return }
      if (Math.abs(dx) < 10) return
      drag.active = true
      document.documentElement.setPointerCapture(event.pointerId)
      stopAnimations()
      if (opening) {
        window.scrollTo(0, 0)
        page = 1
        render()
        document.body.classList.add('reading')
        fold(false)
        transitions.forEach(animation => animation.pause())
      }
    }
    drag.direction = Math.sign(dx)
    drag.progress = Math.min(1, Math.abs(dx) / Math.min(310, window.innerWidth * .62))
    if (reducedMotion.matches) return
    if (opening) {
      transitions.forEach(animation => animation.currentTime = drag.progress * 639)
    } else {
      spread.style.transform = `perspective(1800px) rotateY(${-dx / 9}deg) translateX(${-dx * .28}px)`
      spread.style.opacity = 1 - drag.progress * .55
    }
  })
  function release(event) {
    if (!drag || drag.id !== event.pointerId) return
    const { active, progress, direction } = drag
    drag = null
    if (!active) return
    const commit = event.type === 'pointerup' && progress > .24
    if (opening) {
      document.body.classList.toggle('reading', commit)
      home.inert = commit
      reader.inert = !commit
      $('.home-nav').hidden = commit
      $('.reader-nav').hidden = !commit
      opener = surface
      if (reducedMotion.matches) finishFold()
      else transitions.forEach(animation => {
        animation.playbackRate = commit ? 1.4 : -2
        animation.play()
      })
      if (commit) (compact.matches ? $('.close') : $('.reader-nav .flip')).focus({preventScroll:true})
    } else {
      spread.style.transform = ''
      spread.style.opacity = ''
      if (commit) step(direction)
    }
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) window.addEventListener(type, release)
}
dragPaper($('.cover'), true)
dragPaper(spread, false)
