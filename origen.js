// Los puntos representan localidades, no las coordenadas privadas de la finca.
const atlas = $('#atlas')
const towns = [...$$('.town')]
for (const [name,d] of Object.entries(departamentos)) {
  const path = document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d',d)
  path.dataset.name = name
  atlas.querySelector('g').append(path)
}
function locate(i) {
  towns.forEach((town,n) => town.setAttribute('aria-pressed',n === i))
  for (const path of atlas.querySelectorAll('g path')) {
    path.classList.toggle('selected',path.dataset.name === (i ? 'Cochabamba' : 'La Paz'))
  }
  const copy = (es,en) => english ? en : es
  $('.place').innerHTML = i ?
    `<div class="eyebrow">02 / Cochabamba · Bolivia</div><h3>BlackSoul.</h3>
    <p>${copy('De Chulumani a nuestra barra en Cochabamba. En la colección de 2026 compartimos el Catuaí Honey de María Nieves Quispe junto a dos interpretaciones de Geisha natural.', 'From Chulumani to our coffee bar in Cochabamba. Our 2026 collection paired María Nieves Quispe’s Catuaí Honey with two takes on natural Geisha.')}</p>
    <a href="https://www.instagram.com/blacksoulcafeteria/p/DhRF2Zakq4L/" target="_blank" rel="noopener">${copy('Colección 2026','2026 collection')} ↗</a>` :
    `<div class="eyebrow">01 / Sud Yungas · La Paz</div><h3>El Guadal</h3>
    <strong>Catuaí Honey · 1650 m · 87 ${copy('puntos','points')}</strong>
    <p>${copy('María Nieves Quispe y su familia cosechan y procesan este café en Chulumani. El bambú que da nombre a la finca también sirve para construir las camas de secado.', 'María Nieves Quispe and her family harvest and process this coffee in Chulumani. The bamboo that gives the farm its name also provides material for the drying beds.')}</p>
    <p>${copy('En taza, jazmín, pasas, miel y damasco.', 'In the cup, jasmine, raisins, honey and apricot.')}</p>
    <a href="https://www.instagram.com/blacksoulcafeteria/p/Db3wEP1iWUE/" target="_blank" rel="noopener">${copy('Visita a la finca','Farm visit')} ↗</a>`
}
towns.forEach((town,i) => town.onclick = () => locate(i))
for (const button of [...$$('.origin'),story.querySelector('.origin')]) {
  button.onclick = () => { locate(0); atlas.showModal(); atlas.scrollTop = 0 }
}

// Conservamos cada texto original, incluso en los paneles fuera del DOM.
const labels = []
for (const root of [document.body,...panels]) {
  const walker = document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node = walker.currentNode
    const value = node.data.trim()
    if (translations.has(value) && !node.parentElement.closest('.gallery-controls span')) {
      const source = node.data
      labels.push(() => node.data = source.replace(value,t(value)))
    }
  }
  for (const node of root.querySelectorAll('[aria-label],[placeholder]')) {
    for (const attr of ['aria-label','placeholder']) {
      const value = node.getAttribute(attr)
      if (translations.has(value)) labels.push(() => node.setAttribute(attr,t(value)))
    }
  }
}
function applyLanguage() {
  document.documentElement.lang = english ? 'en' : 'es'
  labels.forEach(update => update())
  for (const button of $$('.language')) {
    button.textContent = english ? 'ES' : 'EN'
    button.title = english ? 'Cambiar a español' : 'Switch to English'
    button.setAttribute('aria-label',button.title)
    button.onclick = () => {
      english = !english
      try { localStorage.setItem('language', english ? 'en' : 'es') } catch {}
      applyLanguage()
    }
  }
  document.dispatchEvent(new Event('language'))
  lighting(document.body.classList.contains('night'))
  if (!reader.inert) render()
}
applyLanguage()
