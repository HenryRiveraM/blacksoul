const detail = $('#detail')
const choice = $('#choice')
const finder = $('#finder')

for (const modal of $$('.info')) {
  const close = $('.dismiss').cloneNode(true)
  close.onclick = () => modal.close()
  modal.prepend(close)
  modal.onclick = event => {
    if (event.target !== modal) return
    const box = modal.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close()
  }
}
$('.visit').onclick = () => $('#locations').showModal()

const galleryPhotos = [
  ['local', 'BlackSoul en el puesto 15 de Sudamérica · 2026', 'p/DdjYGO0EZjZ'],
  ['pimienta', 'De nuestra barra · Pimienta rosa & café', 'p/DfFUtKwp6Cy'],
  ['festival', 'BlackSoul al aire libre', 'reel/Dd4x3eDBn7S'],
  ['equipo', 'El equipo detrás de la barra', 'reel/Dd9HJn1pJQ1'],
  ['caja', 'Café de Bolivia', 'p/DhRF2Zakq4L'],
  ['entrada', 'La entrada de BlackSoul', 'reel/DaqynjmppMf'],
  ['origen', 'Café boliviano más allá de nuestras fronteras', 'p/Db_Cv-QEVBV']
]

function gallery(node) {
  let position = 0
  const photo = node.querySelector('img')
  const caption = node.querySelector('span')
  const [prev, next] = node.querySelectorAll('button')
  function move(delta) {
    position = (position + delta + galleryPhotos.length) % galleryPhotos.length
    const [file, title, post] = galleryPhotos[position]
    photo.src = 'assets/instagram/' + file + '.jpg'
    photo.alt = t(title) + ' · ' + t('Ver en Instagram')
    caption.textContent = t(title)
    node.querySelector('a').href = 'https://www.instagram.com/blacksoulcafeteria/' + post + '/'
  }
  prev.onclick = () => move(-1)
  next.onclick = () => move(1)
  document.addEventListener('language', () => move(0))
  move(0)
}
gallery(dialog.querySelector('.gallery'))
gallery(story.querySelector('.gallery'))

function illustration(item) {
  const art = element('div', 'art')
  if (item.method) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg','svg')
    const lines = document.createElementNS(svg.namespaceURI, 'path')
    svg.setAttribute('viewBox','0 0 100 100')
    lines.setAttribute('d', trazos[item.key])
    svg.append(lines)
    art.append(svg)
  } else if (item.photo !== undefined) {
    const id = item.photo
    art.style.backgroundImage = 'url(assets/carta-' + Math.floor(id / 16) + '.webp)'
    art.style.backgroundPosition = (id % 4) * 100/3 + '% ' + (Math.floor(id/4) % 4) * 100/3 + '%'
  }
  return art
}

// Los métodos se distinguen también dentro del tríptico.
panels[3].querySelectorAll('.product-link').forEach(button => {
  const method = products.find(item => item.key === button.textContent)
  if (method) button.prepend(illustration(method))
})

function showProduct(item, group, suggested = false) {
  const list = group || products.filter(p => p.titulo === item.titulo)
  const index = list.indexOf(item)
  const category = item.titulo.split(' (')[0]
  const gallery = detail.querySelector('.product-image')
  gallery.replaceChildren(illustration(item))
  detail.querySelector('.eyebrow').textContent = t(suggested ? 'Tu café ideal' : category) + ' · Bs ' + item.precio
  $('#product').textContent = t(item.key)
  $('.profile').textContent = t(item.method?.[0] || '')
  $('.summary').textContent = t(item.method?.[1] || item.description || '')
  $('.detail-actions span').textContent = t(item.method ? 'El perfil varía según el grano' : 'Imagen ilustrativa')
  $('.retry').hidden = !suggested
  $('.previous-product').hidden = $('.next-product').hidden = suggested || list.length < 2
  $('.previous-product').onclick = () => showProduct(list[(index - 1 + list.length) % list.length], list)
  $('.next-product').onclick = () => showProduct(list[(index + 1) % list.length], list)
  if (!detail.open) detail.showModal()
  detail.scrollTop = 0
}
detail.onkeydown = e => {
  if (!$('.retry').hidden) return
  if (e.key === 'ArrowLeft') $('.previous-product').click()
  if (e.key === 'ArrowRight') $('.next-product').click()
}

const query = finder.querySelector('input')
const normalize = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
function search() {
  const words = normalize(query.value).trim().split(/\s+/)
  const matches = products.filter(p => {
    const haystack = normalize([...[p.titulo, p.key, p.description, ...(p.method || [])].flatMap(v => [v, translations.get(v)])].join(' '))
    return words.every(word => haystack.includes(word))
  })
  $('.count').textContent = matches.length ? matches.length === 1 ? t('1 resultado') : matches.length + ' ' + t('resultados') : t('No hay coincidencias. Prueba con otro nombre.')
  $('.matches').replaceChildren(...matches.map(p => {
    const row = element('button', 'match')
    const title = element('span', '', t(p.key))
    title.append(element('small', '', t(p.titulo.split(' (')[0])))
    row.append(illustration(p), title, element('span', '', 'Bs ' + p.precio))
    row.onclick = () => showProduct(p, matches)
    return row
  }))
}
query.oninput = search
$$('.find').forEach(button => button.onclick = () => {
  query.value = ''
  search()
  finder.showModal()
  finder.scrollTop = 0
  query.focus()
})

const questions = [
  ['¿Frío o caliente?', 'Caliente', 'Frío'],
  ['¿Qué textura prefieres?', 'Ligera, sin leche', 'Cremosa, con leche'],
  ['¿Qué sabor te apetece?', 'Suave y delicado', 'Café intenso', 'Con un toque dulce']
]
const recommendations = [
  [['Chemex','Espresso','Hario Switch'], ['Latte','Flat white','Mokaccino']],
  [['Cold brew','Americano frío','Orange cold brew'], ['Latte frío','Cold brew latte','Ice latte caramelo']]
]
let answers = []
function ask() {
  const i = answers.length
  const [title, ...options] = questions[i]
  choice.querySelector('.eyebrow').textContent = t('Tu café ideal') + ' · ' + (i + 1) + ' / 3'
  $('#question').textContent = t(title)
  $('.return').hidden = !i
  $('.options').replaceChildren(...options.map((option, index) => {
    const button = element('button','option',t(option))
    button.onclick = () => {
      answers.push(index)
      if (answers.length < 3) return ask()
      const [temperature, texture, taste] = answers
      const key = recommendations[temperature][texture][taste]
      choice.close()
      showProduct(products.find(p => p.key === key), null, true)
    }
    return button
  }))
  if (!choice.open) choice.showModal()
  $('#question').focus({preventScroll:true})
}
$('.return').onclick = () => { answers.pop(); ask() }
function quiz() { answers = []; ask() }
$$('.quiz').forEach(button => button.onclick = quiz)
$('.retry').onclick = () => { detail.close(); quiz() }

const light = $('#light')
let automatic = true
function lighting(night) {
  document.body.classList.toggle('night', night)
  light.querySelector('use').setAttribute('href', night ? '#sun' : '#moon')
  light.title = t(night ? 'Cambiar a día' : 'Cambiar a noche')
  light.setAttribute('aria-label', light.title)
}
function updateLight() {
  const hour = new Date().getHours()
  if (automatic) lighting(hour < 7 || hour >= 19)
}
updateLight()
setInterval(updateLight, 60000)
light.onclick = () => { automatic = false; lighting(!document.body.classList.contains('night')) }
