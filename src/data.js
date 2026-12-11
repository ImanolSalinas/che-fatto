export const TOPPINGS = [
  { id: 'pepperoni', name: 'Salame picante', price: 1500 },
  { id: 'jamon', name: 'Jamón', price: 1400 },
  { id: 'champinones', name: 'Champiñones', price: 1300 },
  { id: 'aceitunas', name: 'Aceitunas', price: 900 },
  { id: 'tomate', name: 'Tomate', price: 900 },
  { id: 'pimiento', name: 'Morrón', price: 1000 },
  { id: 'cebolla', name: 'Cebolla', price: 800 },
  { id: 'albahaca', name: 'Albahaca', price: 700 },
]

export const PIZZAS = [
  {
    id: 'margherita',
    name: 'Margherita',
    tag: 'La clásica',
    description: 'San Marzano, fior di latte, albahaca fresca y aceite de oliva.',
    price: 10500,
    toppings: ['tomate', 'albahaca'],
  },
  {
    id: 'marinara',
    name: 'Marinara',
    tag: 'Tradizionale',
    description: 'Salsa de tomate, ajo, orégano y aceitunas negras.',
    price: 9500,
    toppings: ['aceitunas'],
  },
  {
    id: 'diavola',
    name: 'Diavola',
    tag: 'Picante',
    description: 'Salame picante que se dora en el horno a leña.',
    price: 12000,
    toppings: ['pepperoni'],
  },
  {
    id: 'capricciosa',
    name: 'Capricciosa',
    tag: 'Favorita',
    description: 'Prosciutto cotto, champiñones y aceitunas negras.',
    price: 12500,
    toppings: ['jamon', 'champinones', 'aceitunas'],
  },
  {
    id: 'ortolana',
    name: 'Ortolana',
    tag: 'Veggie',
    description: 'Champiñones, morrón asado, cebolla morada y albahaca.',
    price: 11500,
    toppings: ['champinones', 'pimiento', 'cebolla', 'albahaca'],
  },
  {
    id: 'fugazzeta',
    name: 'Fugazzeta',
    tag: 'Napoli × Bs As',
    description: 'Cebolla caramelizada y doble mozzarella. Un guiño porteño.',
    price: 11000,
    toppings: ['cebolla', 'aceitunas'],
  },
]

export const SIZES = [
  { id: 'chica', name: 'Chica', detail: '4 porciones', multiplier: 0.8, scale: 0.72 },
  { id: 'mediana', name: 'Mediana', detail: '8 porciones', multiplier: 1, scale: 0.86 },
  { id: 'grande', name: 'Grande', detail: '12 porciones', multiplier: 1.3, scale: 1 },
]

const priceFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

export const formatPrice = (value) => priceFormatter.format(value)
