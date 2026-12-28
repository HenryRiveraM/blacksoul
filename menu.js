// Cada producto lleva nombre, precio y, si corresponde, una descripción.
const carta = [
  {
    titulo: 'Cafés fríos',
    secciones: [
      {
        titulo: 'Cafés fríos',
        grupos: [
          [
            ['Cold brew', 18],
            ['Cold brew tonic', 25],
            ['Cold brew latte', 27],
            ['Cold brew jamaica', 27],
            ['Orange cold brew', 27]
          ],
          [
            ['Americano', 20],
            ['Latte frío', 24]
          ],
          [
            ['Frappé latte café', 26],
            ['Frappé con esencia', 28],
            ['Cookies cream frappé', 30],
            ['Frappé latte brownie', 30]
          ],
          [
            ['Affogato', 30],
            ['Espresso tonic', 25],
            ['Honey acid coffee', 25],
            ['Ice latte caramelo', 30],
            ['Soda de frutos rojos', 24],
            ['Soda de maracuyá', 26],
            ['Black maracuyá', 28]
          ]
        ]
      }
    ]
  },
  {
    titulo: 'Cafés clásicos',
    secciones: [
      {
        titulo: 'Cafés clásicos (espresso bar)',
        nota: 'La fuerza del grano en su máxima expresión',
        grupos: [[
          ['Espresso', 15],
          ['Cortado', 18],
          ['Americano', 17],
          ['Flat white', 25],
          ['Capuccino', 22],
          ['Latte', 24],
          ['Latte con esencia', 28],
          ['Mokaccino', 26]
        ]]
      },
      {
        titulo: 'Matcha',
        grupos: [[
          ['Matcha latte', 24],
          ['Matcha orange', 28],
          ['Strawberry matcha', 28],
          ['Mango matcha latte', 28],
          ['Matcha affogato', 30],
          ['Matcha latte soft', 30]
        ]]
      },
      {
        titulo: 'Chocolates',
        grupos: [[
          ['Submarino', 25],
          ['Chocolate caliente', 24],
          ['MokaStrawBerry', 30],
          ['Ice moka', 28]
        ]]
      },
      {
        titulo: 'Otros',
        grupos: [[
          ['Chai', 20],
          ['Chai latte', 24],
          ['Sultana', 18]
        ]]
      }
    ]
  },
  {
    titulo: 'Pastelería y croissants',
    secciones: [
      {
        titulo: 'Pastelería & dulces',
        grupos: [[
          ['Torta del día', 28],
          ['Brownie', 18],
          ['Brownie con helado', 22],
          ['Pie de limón', 24],
          ['Rollo de canela', 12],
          ['Galletas', 8]
        ]],
        pie: 'Elaborada artesanalmente, pieza por pieza, con ingredientes cuidadosamente seleccionados para complementar nuestros cafés.'
      },
      {
        titulo: 'Croissants',
        grupos: [
          [
            ['Croissant', 15],
            ['Crema de avellana', 24],
            ['Frutos rojos', 24],
            ['Queso crema y frutos rojos', 28]
          ],
          [
            ['Pernil ahumado y cheddar', 24],
            ['Tocino, queso y palta', 30],
            ['Completo', 35, 'Tocino, cheddar, pernil ahumado, tomate seco, cebollín y queso crema.'],
            ['Crunch', 35, 'Queso crema, pernil ahumado, cebollita crunch, cebollín y tomate seco.'],
            ['Hot Honey', 35, 'Cheddar, tocino, jalapeños, pepinillos y miel de lavanda.']
          ]
        ]
      }
    ]
  },
  {
    titulo: 'Coffee Lab',
    secciones: [
      {
        titulo: 'Coffee Lab (métodos)',
        nota: 'Nanolotes',
        grupos: [[
          ['Origami', 30],
          ['V60', 30],
          ['Chemex', 30],
          ['Gina', 35],
          ['Clever', 30],
          ['AeroPress', 30],
          ['Sifón japonés', 30],
          ['Prensa francesa', 30],
          ['Meteor', 30],
          ['Hario Switch', 30],
          ['Kalita', 30],
          ['Mugen', 30],
          ['Flair Pro Espresso', 30]
        ]]
      }
    ]
  },
  {
    titulo: 'Jugos y refrescantes',
    secciones: [
      {
        titulo: 'Jugos y refrescantes',
        grupos: [
          [
            ['Té helado de maracuyá', 20],
            ['Té de café (sultana)', 15]
          ],
          [
            ['Jugo natural con agua', 20],
            ['Jugo natural con leche', 24],
            ['Jugo natural frappé', 26]
          ],
          [
            ['Manzana, piña y frutilla con hierbabuena', 22],
            ['Limonada de coco', 28],
            ['Piña Coffee colada', 28]
          ]
        ]
      },
      {
        titulo: 'Bebidas básicas',
        grupos: [[
          ['Agua (sin gas / con gas)', 10],
          ['Gaseosas', 10]
        ]]
      }
    ]
  }
]
