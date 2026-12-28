const form = document.querySelector('form')
const input = form.querySelector('input')
const output = document.querySelector('section')
const error = document.querySelector('#error')
const canvas = document.querySelector('canvas')
input.oninput = () => {
  error.textContent = ''
  output.hidden = true
}
form.onsubmit = event => {
  event.preventDefault()
  const url = new URL(input.value)
  const host = url.hostname
  if (url.protocol !== 'https:' || url.username || url.password || !host.includes('.') ||
      /(^|\.)(localhost|local)$|^(0|127|10|192\.168|172\.(1[6-9]|2\d|3[01])|169\.254)\./i.test(host)) {
    error.textContent = 'Usa la dirección pública HTTPS del menú. La dirección local solo funciona en tu equipo.'
    return
  }
  const code = qrcode(0, 'M')
  code.addData(url.href)
  code.make()
  const n = code.getModuleCount()
  const cell = 18
  canvas.width = canvas.height = (n + 8) * cell
  const ctx = canvas.getContext('2d')
  ctx.fillStyle = 'white'
  ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.fillStyle = 'black'
  for (let i=0; i<n; i++) for (let j=0; j<n; j++) {
    if (code.isDark(i,j)) ctx.fillRect((j+4)*cell,(i+4)*cell,cell,cell)
  }
  output.hidden = false
  error.textContent = 'Comprueba el destino con tu teléfono antes de imprimir.'
}
document.querySelector('#save').onclick = () => {
  const download = document.createElement('a')
  download.href = canvas.toDataURL()
  download.download = 'blacksoul-menu.png'
  download.click()
}
document.querySelector('#print').onclick = () => window.print()
