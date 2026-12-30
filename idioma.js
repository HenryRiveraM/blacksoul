let english = false
try { english = localStorage.getItem('language') === 'en' } catch {}
const translations = new Map()
function pairs(lines) {
  for (const line of lines.trim().split('\n')) {
    const [es,en] = line.split('|')
    translations.set(es,en)
  }
}
pairs(`
BlackSoul, ir a la portada|BlackSoul, go to cover
Principal|Main
Menú|Menu
Nuestro café|Our coffee
Visítanos|Visit us
Buscar en la carta|Search menu
Instagram de BlackSoul|BlackSoul on Instagram
TikTok de BlackSoul|BlackSoul on TikTok
Controles de la carta|Menu controls
Encuentra tu café|Find your coffee
Tu café ideal|Your coffee match
Métodos y jugos|Brewing methods & juices
Cafés y pastelería|Coffee & pastries
Cerrar menú|Close menu
Abrir menú|Open menu
Panel anterior|Previous panel
Panel siguiente|Next panel
Ir a la categoría|Go to category
Elige un producto para ver su ficha|Select an item for details
Siguiente|Next
Anterior|Previous
Cerrar|Close
Desde septiembre de 2022, nuestra barra en Cochabamba reúne a quienes cultivan, tuestan y disfrutan el café boliviano.|Since September 2022, our coffee bar in Cochabamba has brought together the people who grow, roast and enjoy Bolivian coffee.
Cada café que servimos comienza mucho antes de llegar a nuestra barra.|Every coffee we serve begins long before it reaches our bar.
Conocemos y seguimos el trabajo de cada productor y tostador. En cada origen seleccionamos lotes excepcionales en fincas y subastas.|We get to know each grower and roaster and follow their work. We select exceptional lots at farms and auctions in each region.
Trabajamos con lotes pequeños, procesos especiales y una trazabilidad que nos permite conocer cada historia, desde la finca hasta el tostador.|We work with small lots and special processing methods. We can trace each coffee’s story from farm to roaster.
A quienes cultivan, seleccionan y tuestan cada café, nuestro reconocimiento y gratitud.|Our thanks to everyone who grows, selects and roasts each coffee.
Detrás de cada taza hay personas, familias y dedicación.|Behind every cup are people, families and their dedication.
Foto anterior|Previous photo
Foto siguiente|Next photo
Calle Antonio Quijarro 1746, entre la Av. América y el parque Fidel Ance.|1746 Calle Antonio Quijarro, between Av. América and Fidel Ance Park.
Martes a domingo|Tuesday to Sunday
Ver en Google Maps ↗|View on Google Maps ↗
Av. Heroínas 1468, entre José Pol y el parque de la Torre.|1468 Av. Heroínas, between José Pol and Parque de la Torre.
Domingo a viernes|Sunday to Friday
Horarios de referencia. Revisa|Hours may vary. Check
antes de ir, especialmente en feriados.|before visiting, especially on holidays.
Buscar producto o ingrediente|Search by item or ingredient
Café, matcha, croissant…|Coffee, matcha, croissant…
← Volver|← Back
Volver a elegir|Try again
BlackSoul en el puesto 15 de Sudamérica · 2026|BlackSoul ranks 15th in South America · 2026
De nuestra barra · Pimienta rosa & café|From our bar · Pink peppercorn & coffee
BlackSoul al aire libre|BlackSoul outdoors
El equipo detrás de la barra|The team behind the bar
Café de Bolivia|Coffee from Bolivia
La entrada de BlackSoul|The entrance to BlackSoul
Café boliviano más allá de nuestras fronteras|Bolivian coffee around the world
Ver en Instagram|View on Instagram
El perfil varía según el grano|Flavour varies by bean
Imagen ilustrativa|Illustrative image
1 resultado|1 result
resultados|results
No hay coincidencias. Prueba con otro nombre.|No matches. Try another name.
¿Frío o caliente?|Hot or iced?
Caliente|Hot
Frío|Iced
¿Qué textura prefieres?|Which texture do you prefer?
Ligera, sin leche|Light, no milk
Cremosa, con leche|Creamy, with milk
¿Qué sabor te apetece?|What are you in the mood for?
Suave y delicado|Smooth and delicate
Café intenso|Intense coffee
Con un toque dulce|A touch of sweetness
Cambiar a día|Switch to daylight
Cambiar a noche|Switch to night
Cafés fríos|Iced coffees
Cafés clásicos|Classic coffees
Cafés clásicos (espresso bar)|Classic coffees (espresso bar)
La fuerza del grano en su máxima expresión|The full intensity of the bean
Otros|Other drinks
Chocolates|Chocolate drinks
Pastelería y croissants|Pastries & croissants
Pastelería & dulces|Pastries & sweets
Elaborada artesanalmente, pieza por pieza, con ingredientes cuidadosamente seleccionados para complementar nuestros cafés.|Handmade one piece at a time with ingredients chosen to pair with our coffees.
Tocino, cheddar, pernil ahumado, tomate seco, cebollín y queso crema.|Bacon, cheddar, smoked pork, sun-dried tomato, chives and cream cheese.
Queso crema, pernil ahumado, cebollita crunch, cebollín y tomate seco.|Cream cheese, smoked pork, crispy onions, chives and sun-dried tomato.
Cheddar, tocino, jalapeños, pepinillos y miel de lavanda.|Cheddar, bacon, jalapeños, pickles and lavender honey.
Coffee Lab (métodos)|Coffee Lab (brew methods)
Nanolotes · Elige un método para ver cómo se prepara|Nano lots · Select a method to see how it works
Jugos y refrescantes|Juices & refreshments
Bebidas básicas|Water & soft drinks
Origen del café|Coffee origins
`)
const entries = `
Cold brew||Coffee steeped in cold water for a smooth, mellow finish.
Cold brew tonic||Tonic water balances the smooth coffee with a bitter sparkle.
Cold brew latte||Cold-steeped coffee softened with milk.
Cold brew jamaica|Hibiscus cold brew|Hibiscus adds a tart floral note to cold brew.
Orange cold brew||Fresh citrus meets mellow cold brew.
Americano frío|Iced Americano|Espresso, water and ice.
Latte frío|Iced latte|Espresso and milk poured over ice.
Frappé latte café|Coffee latte frappé|Coffee, milk and ice blended until creamy.
Frappé con esencia|Flavoured frappé|Blended iced coffee with a flavoured syrup.
Cookies cream frappé|Cookies & cream frappé|An icy blend with a sweet cookie crunch.
Frappé latte brownie|Brownie latte frappé|Blended coffee with a rich brownie flavour.
Affogato||Hot espresso poured over ice cream.
Espresso tonic||Espresso with crisp, sparkling tonic water.
Honey acid coffee||Iced coffee with honey sweetness and bright acidity.
Ice latte caramelo|Iced caramel latte|Espresso, milk and caramel over ice.
Soda de frutos rojos|Berry soda|Mixed berries and sparkling water.
Soda de maracuyá|Passion fruit soda|Tart passion fruit with sparkling water.
Black maracuyá|Black passion fruit|Dark coffee with bright passion fruit.
Espresso||A short, concentrated shot of coffee.
Cortado||Espresso with a splash of milk.
Americano||Espresso topped up with hot water.
Flat white||Espresso with silky, finely textured milk.
Capuccino|Cappuccino|Espresso under a thick layer of milk foam.
Latte||Espresso with plenty of steamed milk.
Latte con esencia|Flavoured latte|Espresso and milk with a touch of flavoured syrup.
Mokaccino|Mocha|Coffee, milk and chocolate.
Matcha latte||Green tea powder whisked and paired with milk.
Matcha orange|Orange matcha|Citrusy orange balances the green tea.
Strawberry matcha||Strawberries with the fresh green notes of matcha.
Mango matcha latte||Matcha with milk and tropical mango.
Matcha affogato||Concentrated matcha poured over ice cream.
Matcha latte soft||A soft, creamy take on a matcha latte.
Submarino|Submarino|Chocolate melted into hot milk at the table.
Chocolate caliente|Hot chocolate|A warming cup of rich chocolate.
MokaStrawBerry|Strawberry mocha|Coffee and chocolate with strawberry.
Ice moka|Iced mocha|Coffee, milk and chocolate over ice.
Chai||A fragrant spiced tea.
Chai latte||Milk softens the spices in this aromatic tea.
Sultana|Cascara tea|An infusion of dried coffee cherry skins.
Torta del día|Cake of the day|Ask the team about today’s selection.
Brownie||A dense slice of chocolate brownie.
Brownie con helado|Brownie with ice cream|Rich chocolate paired with creamy ice cream.
Pie de limón|Lemon pie|A pastry crust with tangy lemon filling.
Rollo de canela|Cinnamon roll|Rolled dough with a fragrant cinnamon filling.
Galletas|Cookies|Ask which cookies are available today.
Croissant||Delicate layers of flaky pastry.
Crema de avellana|Hazelnut cream|Croissant filled with hazelnut cream.
Frutos rojos|Mixed berries|Croissant with a sweet and tart berry filling.
Queso crema y frutos rojos|Cream cheese & berries|Croissant with cream cheese and mixed berries.
Pernil ahumado y cheddar|Smoked pork & cheddar|Croissant with smoky pork and cheddar cheese.
Tocino, queso y palta|Bacon, cheese & avocado|Croissant filled with bacon, cheese and avocado.
Té helado de maracuyá|Passion fruit iced tea|Chilled tea with tangy passion fruit.
Té de café (sultana)|Coffee cherry tea|A fruity infusion of dried coffee cherry skins.
Jugo natural con agua|Fresh juice with water|Fruit blended with water for a light drink.
Jugo natural con leche|Fresh juice with milk|Fruit blended with milk for a creamy texture.
Jugo natural frappé|Frozen fruit juice|Fresh fruit blended with ice.
Manzana, piña y frutilla con hierbabuena|Apple, pineapple, strawberry & mint|A fresh fruit blend finished with mint.
Limonada de coco|Coconut lemonade|A creamy coconut twist on lemonade.
Piña Coffee colada|Pineapple coffee colada|Coffee paired with tropical pineapple.
Agua (sin gas / con gas)|Still or sparkling water|Choose still or sparkling water.
Gaseosas|Soft drinks|Ask about available flavours.
Origami||Deep ridges let air circulate as water flows through the grounds.|Pour-over · Aromatic
V60||A single opening gives the brewer control over the flow.|Pour-over · Bright
Chemex||Thick paper filters retain oils for a clean, delicate cup.|Pour-over · Delicate
Gina||A valve controls how long water stays in contact with coffee.|Adjustable flow · Versatile
Clever||Coffee steeps until the dripper rests on the cup and releases the brew.|Immersion · Rounded
AeroPress||A plunger gently presses steeped coffee through a filter.|Manual pressure · Silky
Sifón japonés|Japanese siphon|Water rises with heat and the vacuum draws coffee back down as it cools.|Vacuum · Aromatic
Prensa francesa|French press|A mesh plunger separates the grounds while retaining the oils.|Immersion · Full-bodied
Meteor||Water passes through a filter for an even extraction.|Pour-over · Balanced
Hario Switch||A valve switches between steeping and free flow.|Immersion & pour-over
Kalita||A flat base distributes water evenly over the grounds.|Pour-over · Balanced
Mugen||A single continuous pour wets the coffee bed.|Single pour · Smooth
Flair Pro Espresso||A hand-operated lever controls pressure during extraction.|Lever · Concentrated
`
for (const line of entries.trim().split('\n')) {
  const [key,name,description,profile] = line.split('|')
  const original = metodos[key] || fichas[key]
  if (name) translations.set(key,name)
  translations.set(original[1],description)
  if (profile) translations.set(original[0],profile)
}
function t(value) { return english && translations.get(value) || value }
