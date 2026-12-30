// Cada franja conserva su longitud. Sumamos los desplazamientos para
// que la siguiente empiece justo donde termina la anterior.
const cover = $('.cover')
const strips = 16
let curl, frame, width, lift = 0, speed = 0, goal = 0, heightRatio = .5
function bendPaper() {
  if (curl) return curl
  width = cover.offsetWidth
  curl = element('div','curl')
  curl.setAttribute('aria-hidden','true')
  for (let i=0;i<strips;i++) {
    const slice = element('div','paper facet')
    slice.innerHTML = cover.innerHTML
    const left = i*100/strips
    slice.style.clipPath = 'inset(0 calc('+(100-left-100/strips)+'% - 0.6px) 0 '+left+'%)'
    slice.style.transformOrigin = left+'% center'
    curl.append(slice)
  }
  cover.after(curl)
  return curl
}
function shape(amount) {
  const step = width/strips
  let x = 0, z = 0
  for (let i=0;i<strips;i++) {
    const slice = curl.children[i]
    const angle = amount*((i+.5)/strips)**2
    slice.style.transform = `translate3d(${x-i*step}px,0,${z}px) rotateY(${-angle}rad)`
    slice.style.setProperty('--shine',Math.abs(angle)*.7)
    x += step*Math.cos(angle)
    z += step*Math.sin(angle)
  }
  curl.style.perspectiveOrigin = '50% '+(100-heightRatio*100)+'%'
  curl.style.filter = `drop-shadow(${z*.25}px ${3+z*.26}px ${3+Math.abs(z)*.32}px #09040099)`
}
function resetPaper() {
  cancelAnimationFrame(frame)
  curl?.remove()
  curl = frame = null
  goal = speed = lift = 0
}
function spring() {
  speed = (speed+(goal-lift)*.14)*.72
  lift += speed
  if (!goal && Math.abs(lift)+Math.abs(speed)<.002) return resetPaper()
  shape(lift)
  frame = Math.abs(goal-lift)+Math.abs(speed)>.0002 ? requestAnimationFrame(spring) : null
}
cover.addEventListener('pointermove',e=>{
  if (reducedMotion.matches || e.pointerType !== 'mouse' || home.inert || home.classList.contains('folding')) return
  const rect = cover.getBoundingClientRect()
  heightRatio = (e.clientY-rect.top)/rect.height
  goal = .04+.29*((e.clientX-rect.left)/rect.width)**2
  bendPaper()
  if (!frame) spring()
})
cover.addEventListener('pointerleave',()=>{
  if (!curl || home.classList.contains('folding')) return
  goal = 0
  if (!frame) spring()
})
function followTurn(animation) {
  function tick() {
    const progress = animation.effect.getComputedTiming().progress
    if (!curl || progress == null) return
    shape(.55*Math.sin(Math.PI*progress))
    frame = requestAnimationFrame(tick)
  }
  tick()
}
document.addEventListener('language',resetPaper)
reducedMotion.addEventListener('change',resetPaper)
