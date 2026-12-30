# BlackSoul. Café Brewing Lab

Abre `index.html` en el navegador. La web funciona desde la carpeta, sin instalar dependencias ni tener conexión. Los enlaces de Google Maps, Instagram y TikTok abren páginas externas.

Para verla con un servidor local, ejecuta desde esta carpeta

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Abre [la vista previa](http://127.0.0.1:4173/). Detén el servidor con Ctrl+C.

## Cambiar la carta

Edita `menu.js` y recarga la página. Una fila como `['Espresso', 15]` contiene el nombre y el precio. El tercer campo opcional contiene los ingredientes. Cada grupo de filas se separa visualmente del siguiente. La carta conserva los números de las fotos sin símbolo de moneda.

El texto de «Nuestro café» y las redes se editan en `index.html`. Los fondos de mesa son imágenes generadas para la web. Las tipografías locales Space Mono y Anton incluyen sus licencias en `assets/fonts`.

## Consultar el menú

- La portada y las dos pestañas superiores abren la carta.
- En computadora, usa el botón de giro o las flechas del teclado para cambiar de cara.
- En pantallas pequeñas, usa el selector, las flechas o desliza un dedo sobre el panel.
- El botón de cierre, el logotipo y la tecla Escape pliegan la carta.

## Funciones de la carta

- Arrastra la portada hacia un lado para desplegar el tríptico. En el interior también puedes arrastrar para cambiar de página.
- La lupa busca por producto, categoría e ingredientes escritos. Las fichas y el cuestionario «Encuentra tu café» toman los precios de `menu.js`. Las fichas indican los importes en bolivianos.
- La iluminación se ajusta a la hora del dispositivo entre las 7 y las 19. El botón de la luna o del sol cambia el modo hasta recargar la página.
- Abre [qr.html](qr.html) para crear un PNG o imprimir el QR de las mesas cuando exista una URL pública. El generador utiliza QR Code Generator de Kazuhiko Arase (MIT) en el navegador.
- La versión local está en silencio. No se pudieron guardar las pistas de ambiente, papel y café.

## Procedencia y revisión

Las siete imágenes de «Nuestro café» provienen del [perfil de BlackSoul](https://www.instagram.com/blacksoulcafeteria/). Cada foto enlaza a la publicación original desde `cafe.js`. La galería incluye portadas de reels. La fecha de apertura y el reconocimiento de Sudamérica provienen de [The World’s 100 Best Coffee Shops](https://theworlds100bestcoffeeshops.com/locales-south/blacksoul-cafe-brewing-lab/).

Las fichas usan ilustraciones y 48 imágenes generadas, algunas compartidas entre variantes. Los índices 0–47 de `productos.js` corresponden a los tres mosaicos de 16 imágenes en `assets/carta-*.webp`. Si cambias nombres en la carta, actualiza las claves de las fichas y las recomendaciones en `cafe.js`. Las descripciones de las preparaciones y los perfiles de sabor son orientativos. Confirma las recetas con el equipo antes de publicar.

Las direcciones se tomaron de la biografía del perfil. Los horarios son referencias externas de [Quijarro](https://mapcarta.com/es/N13261676803) y [San Pedro](https://mapcarta.com/N13752918860). Confírmalos con cada sucursal antes de publicar.

## Idiomas, mapa y portada

El selector EN/ES conserva la preferencia en el navegador. Las traducciones de los productos en idioma.js usan como clave el nombre de la carta en español. Al agregar un producto, completa también su entrada en inglés. La búsqueda admite ambos idiomas.

El mapa de origen usa límites departamentales simplificados de [Natural Earth](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/) en bolivia.js. Los puntos indican localidades y la línea ilustra la relación entre origen y cafetería. Chulumani corresponde al Catuaí Honey de María Nieves Quispe documentado en la [visita a El Guadal](https://www.instagram.com/blacksoulcafeteria/p/Db3wEP1iWUE/) y la [colección 2026](https://www.instagram.com/blacksoulcafeteria/p/DhRF2Zakq4L/). La disponibilidad de los lotes cambia.

papel.js simula una portada flexible con 16 franjas y retorno elástico. La opción de reducir movimiento del sistema desactiva el efecto.
