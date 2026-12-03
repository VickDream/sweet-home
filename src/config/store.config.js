/* ============================================================================
   store.config.js — ÚNICA fuente de verdad del negocio (motor White-Label)
   ----------------------------------------------------------------------------
   Para clonar la app para otro negocio:
   1. Cambia `store`, `contact` y `branding`.
   2. Cambia `currency`, `fulfillment` y `payments`.
   3. Reemplaza `catalog` y `modifiers` (toppings / jarabes / leches / extras).
   4. Ajusta los colores en src/App.css (:root). Nada de estilos vive aquí.
   Los componentes NO contienen textos, precios ni ids de negocio.
   ========================================================================== */

// ============================================================================
// Ilustraciones SVG originales (conservadas intactas para fallback o reuso)
// ============================================================================
import espressoImg from '../assets/espresso.svg'
import latteImg from '../assets/latte.svg'
import hotChocolateImg from '../assets/hot-chocolate.svg'
import frappeImg from '../assets/frappe.svg'
import milkshakeImg from '../assets/milkshake.svg'
import lemonadeImg from '../assets/lemonade.svg'
import matchaImg from '../assets/matcha.svg'
import teaImg from '../assets/tea.svg'
import cakeImg from '../assets/cake.svg'
import cheesecakeImg from '../assets/cheesecake.svg'
import brownieImg from '../assets/brownie.svg'
import flanImg from '../assets/flan.svg'
import waffleImg from '../assets/waffle.svg'
import crepeImg from '../assets/crepe.svg'
import tableModeImg from '../assets/mode-table.svg'
import bagModeImg from '../assets/mode-bag.svg'
import scooterModeImg from '../assets/mode-scooter.svg'

// Referencia a los SVGs originales para facilitar futuros reemplazos
export const svgAssets = {
  espresso: espressoImg,
  latte: latteImg,
  hotChocolate: hotChocolateImg,
  frappe: frappeImg,
  milkshake: milkshakeImg,
  lemonade: lemonadeImg,
  matcha: matchaImg,
  tea: teaImg,
  cake: cakeImg,
  cheesecake: cheesecakeImg,
  brownie: brownieImg,
  flan: flanImg,
  waffle: waffleImg,
  crepe: crepeImg,
}

// ============================================================================
// Fotografías de alta calidad de Unsplash (JPG/PNG para apetito visual)
// Optimizadas con parámetros de ancho, auto-formato y compresión.
// ============================================================================
export const photoImages = {
  // Cafés
  espresso: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800&auto=format&fit=crop&q=80',
  latteVainilla: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&auto=format&fit=crop&q=80',
  capuchino: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=800&auto=format&fit=crop&q=80',
  flatWhite: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?w=800&auto=format&fit=crop&q=80',
  chocolateCaliente: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800&auto=format&fit=crop&q=80',

  // Frappés & Fríos
  frappeOreo: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=80',
  frappeCaramelo: 'https://images.unsplash.com/photo-1579888071069-c107a6f79d82?w=800&auto=format&fit=crop&q=80',
  milkshakeFresa: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=800&auto=format&fit=crop&q=80',
  limonadaFresa: 'https://images.unsplash.com/photo-1560351520-48e05f3d7d16?w=800&auto=format&fit=crop&q=80',

  // Postres
  pastelChocolate: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=80',
  cheesecakeFrutos: 'https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=800&auto=format&fit=crop&q=80',
  brownieHelado: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&auto=format&fit=crop&q=80',
  flanNapolitano: 'https://images.unsplash.com/photo-1653988354010-39637252a2db?w=800&auto=format&fit=crop&q=80',
  tartaLimon: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800&auto=format&fit=crop&q=80',

  // Waffles & Crepes
  waffleClasico: 'https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800&auto=format&fit=crop&q=80',
  waffleNutella: 'https://images.unsplash.com/photo-1558584724-0e4d32ca55a4?w=800&auto=format&fit=crop&q=80',
  crepaCajeta: 'https://images.unsplash.com/photo-1661295469956-ebde4fb31910?w=800&auto=format&fit=crop&q=80',

  // Tés & Matcha
  matchaFrio: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=800&auto=format&fit=crop&q=80',
  chaiLatte: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&auto=format&fit=crop&q=80',
  teFrutosRojos: 'https://images.unsplash.com/photo-1604093592830-3e54e8d4c439?w=800&auto=format&fit=crop&q=80',
}

/* --------------------------------------------------------------------------
   1. Identidad del negocio
   -------------------------------------------------------------------------- */
export const store = {
  id: 'sweet-home',
  name: 'Sweet Home',
  legalName: 'Sweet Home Cafetería & Postres',
  tagline: 'Café de especialidad, postres de casa y un rincón para quedarte.',
  shortTagline: 'Cafetería & Postres',
  currency: 'MXN',
  locale: 'es-MX',
  timeZone: 'America/Mexico_City',
  storageKey: 'sweet-home:cart:v1',
}

/* --------------------------------------------------------------------------
   2. Contacto y canales
   -------------------------------------------------------------------------- */
export const contact = {
  // Formato internacional SIN signos: 52 + 10 dígitos (México)
  whatsapp: '5215512345678',
  phoneDisplay: '+52 1 55 1234 5678',
  instagram: '@sweethome.cafe',
  instagramUrl: 'https://instagram.com/sweethome.cafe',
  email: 'hola@sweethome.cafe',
  address: 'Av. Plaza Zamarrero 142, Local 3 · Col. Centro',
  mapsUrl: 'https://maps.google.com/?q=Plaza+Zamarrero',
  hours: [
    { days: 'Jueves a Domingo', time: '6:00PM – 23:00PM' }
  ],
  serviceNote:
    'Pago en persona al recibir. No se cobra nada en línea: tu pedido se confirma al momento.',
}

/* --------------------------------------------------------------------------
   3. Branding (solo datos; los colores viven en App.css)
   -------------------------------------------------------------------------- */
export const branding = {
  logoSrc: new URL('../assets/logo.svg', import.meta.url).href,
  logoAlt: 'Sweet Home',
  heroImage: new URL('../assets/hero-dessert.svg', import.meta.url).href,
  heroKicker: 'Hecho en casa, todos los días',
  heroTitle: 'Pide desde tu mesa\no para llevar.',
  heroDescription:
    'Elige tus favoritos, personalízalos a tu gusto y envía el pedido fácilmente. Pagas al momento de la entrega.',
  heroHighlights: ['Pago en persona', 'Sin apps ni registro', 'Listo en 15–20 min'],
  heroQuote: 'Café de especialidad, postres de casa\ny un rincón para quedarte.',
}

/* --------------------------------------------------------------------------
   4. Modalidades de entrega
   `modes` controla qué se muestra en FulfillmentSelector.
   -------------------------------------------------------------------------- */
export const fulfillment = {
  defaultMode: 'dine-in',
  modes: [
    {
      id: 'dine-in',
      label: 'En mesa',
      shortLabel: 'Mesa',
      description: 'Te llevamos el pedido a tu mesa.',
      icon: 'table',
      image: tableModeImg,
      requiresTable: true,
      fee: 0,
      etaLabel: '15 – 20 min',
    },
    {
      id: 'pickup',
      label: 'Para llevar',
      shortLabel: 'Llevar',
      description: 'Recoges en el local, sin fila.',
      icon: 'bag',
      image: bagModeImg,
      requiresName: true,
      fee: 0,
      etaLabel: '10 – 15 min',
    },
  ],
  tables: {
    label: '¿En qué mesa estás?',
    tables: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  },
  pickupSlots: ['Lo antes posible', 'En 30 min', 'En 1 hora', 'En 2 horas'],
  heroQuickMode: {
    title: 'Pide en 3 pasos',
    steps: [
      'Elige tus favoritos del menú',
      'Personaliza y arma tu pedido',
      'Envíalo y paga al recibir',
    ],
  },
  fields: {
    name: { label: 'Nombre de quien recibe', placeholder: 'Ej. Ana Martínez' },
    phone: { label: 'Teléfono de contacto', placeholder: '55 1234 5678' },
    address: { label: 'Calle y número', placeholder: 'Av. Reforma 220, int. 4' },
    neighborhood: { label: 'Colonia / referencias', placeholder: 'Col. Centro, portón verde' },
    notes: { label: 'Notas para el pedido', placeholder: 'Sin azúcar, cubiertos extra, alergias…' },
  },
}

/* --------------------------------------------------------------------------
   5. Métodos de pago (todos se cobran en persona)
   -------------------------------------------------------------------------- */
export const payments = {
  label: '¿Cómo vas a pagar?',
  note: 'El cobro se realiza al entregar el pedido.',
  methods: [
    { id: 'cash', label: 'Efectivo', hint: 'Lleva cambio si es posible', icon: 'cash' },
    { id: 'card', label: 'Terminal', hint: 'Tarjeta débito o crédito', icon: 'card' },
    { id: 'transfer', label: 'Transferencia', hint: 'Te compartimos los datos por WhatsApp', icon: 'transfer' },
  ],
  defaultMethod: 'cash',
}

/* --------------------------------------------------------------------------
   6. Catálogo — categorías y productos
   sizes / milks / extras: precio absoluto o delta respecto al precio base.
   -------------------------------------------------------------------------- */
export const categories = [
  { id: 'cafes', name: 'Cafés', icon: 'coffee', image: photoImages.latteVainilla, svgImage: espressoImg, blurb: 'Espresso, latte y métodos de casa' },
  { id: 'frios', name: 'Frappés & Fríos', icon: 'iced', image: photoImages.frappeCaramelo, svgImage: frappeImg, blurb: 'Bebidas heladas y refrescantes' },
  { id: 'postres', name: 'Postres', icon: 'cake', image: photoImages.cheesecakeFrutos, svgImage: cakeImg, blurb: 'Repostería hecha cada mañana' },
  { id: 'waffles', name: 'Waffles & Crepes', icon: 'waffle', image: photoImages.waffleNutella, svgImage: waffleImg, blurb: 'Recién planchados, siempre calientes' },
  { id: 'tes', name: 'Tés & Matcha', icon: 'tea', image: photoImages.matchaFrio, svgImage: matchaImg, blurb: 'Infusiones y matcha ceremonial' },
]

export const products = [
  {
    id: 'espresso-doble',
    categoryId: 'cafes',
    name: 'Espresso doble',
    description: 'Doble extracción de nuestro blend de la casa. Cuerpo intenso, final a cacao.',
    price: 42,
    image: photoImages.espresso,
    svgImage: espressoImg,
    badge: 'Clásico',
    tags: ['Intenso', 'Sin azúcar'],
    featured: false,
    prepTime: '4 min',
    sizes: [
      { id: 'doble', label: 'Doble 2 oz', priceDelta: 0 },
      { id: 'triple', label: 'Triple 3 oz', priceDelta: 12 },
    ],
    allowsMilk: false,
    allowsToppings: false,
    allowsSyrups: true,
    maxSyrups: 1,
    allowsExtras: true,
  },
  {
    id: 'latte-vainilla',
    categoryId: 'cafes',
    name: 'Latte de vainilla',
    description: 'Espresso suave, leche vaporizada a 62 °C y vainilla de Madagascar.',
    price: 58,
    image: photoImages.latteVainilla,
    svgImage: latteImg,
    badge: 'Favorito',
    tags: ['Cremoso', 'Caliente'],
    featured: true,
    prepTime: '6 min',
    sizes: [
      { id: 'chico', label: 'Chico 8 oz', priceDelta: -6 },
      { id: 'mediano', label: 'Mediano 12 oz', priceDelta: 0 },
      { id: 'grande', label: 'Grande 16 oz', priceDelta: 9 },
    ],
    allowsMilk: true,
    allowsToppings: true,
    maxToppings: 3,
    allowsSyrups: true,
    maxSyrups: 2,
    allowsExtras: true,
  },
  {
    id: 'capuchino',
    categoryId: 'cafes',
    name: 'Capuchino',
    description: 'Tercios perfectos: espresso, leche y una corona de espuma seca.',
    price: 55,
    image: photoImages.capuchino,
    svgImage: latteImg,
    badge: null,
    tags: ['Caliente'],
    featured: false,
    prepTime: '6 min',
    sizes: [
      { id: 'chico', label: 'Chico 8 oz', priceDelta: -5 },
      { id: 'mediano', label: 'Mediano 12 oz', priceDelta: 0 },
    ],
    allowsMilk: true,
    allowsToppings: false,
    allowsSyrups: true,
    maxSyrups: 1,
    allowsExtras: true,
  },
  {
    id: 'flat-white',
    categoryId: 'cafes',
    name: 'Flat white',
    description: 'Doble ristretto con microespuma sedosa. Para los que van en serio.',
    price: 60,
    image: photoImages.flatWhite,
    svgImage: latteImg,
    badge: 'Barista',
    tags: ['Intenso', 'Arte latte'],
    featured: false,
    prepTime: '7 min',
    sizes: [{ id: 'unico', label: 'Único 8 oz', priceDelta: 0 }],
    allowsMilk: true,
    allowsToppings: false,
    allowsSyrups: true,
    maxSyrups: 1,
    allowsExtras: true,
  },
  {
    id: 'chocolate-caliente',
    categoryId: 'cafes',
    name: 'Chocolate caliente',
    description: 'Chocolate de metate 70 %, leche entera y una pizca de canela.',
    price: 52,
    image: photoImages.chocolateCaliente,
    svgImage: hotChocolateImg,
    badge: null,
    tags: ['Dulce', 'Sin café'],
    featured: false,
    prepTime: '6 min',
    sizes: [
      { id: 'chico', label: 'Chico 8 oz', priceDelta: -5 },
      { id: 'mediano', label: 'Mediano 12 oz', priceDelta: 0 },
    ],
    allowsMilk: true,
    allowsToppings: true,
    maxToppings: 3,
    allowsSyrups: true,
    maxSyrups: 1,
    allowsExtras: false,
  },
  {
    id: 'frappe-oreo',
    categoryId: 'frios',
    name: 'Frappé Oreo',
    description: 'Blend de café, leche y galleta Oreo, corona de crema y lluvia de galleta.',
    price: 68,
    image: photoImages.frappeOreo,
    svgImage: frappeImg,
    badge: 'Más vendido',
    tags: ['Helado', 'Dulce'],
    featured: true,
    prepTime: '8 min',
    sizes: [
      { id: 'mediano', label: 'Mediano 12 oz', priceDelta: 0 },
      { id: 'grande', label: 'Grande 16 oz', priceDelta: 12 },
    ],
    allowsMilk: true,
    allowsToppings: true,
    maxToppings: 3,
    allowsSyrups: true,
    maxSyrups: 2,
    allowsExtras: true,
  },
  {
    id: 'frappe-caramelo',
    categoryId: 'frios',
    name: 'Frappé caramelo salado',
    description: 'Café frío batido con caramelo salado, sal de mar y crema batida.',
    price: 72,
    image: photoImages.frappeCaramelo,
    svgImage: frappeImg,
    badge: 'Nuevo',
    tags: ['Helado', 'Caramelo'],
    featured: true,
    prepTime: '8 min',
    sizes: [
      { id: 'mediano', label: 'Mediano 12 oz', priceDelta: 0 },
      { id: 'grande', label: 'Grande 16 oz', priceDelta: 12 },
    ],
    allowsMilk: true,
    allowsToppings: true,
    maxToppings: 3,
    allowsSyrups: true,
    maxSyrups: 2,
    allowsExtras: true,
  },
  {
    id: 'milkshake-fresa',
    categoryId: 'frios',
    name: 'Milkshake de fresa',
    description: 'Fresa natural, helado de vainilla y leche fría. Sin saborizantes.',
    price: 62,
    image: photoImages.milkshakeFresa,
    svgImage: milkshakeImg,
    badge: null,
    tags: ['Helado', 'Sin café'],
    featured: false,
    prepTime: '7 min',
    sizes: [
      { id: 'mediano', label: 'Mediano 12 oz', priceDelta: 0 },
      { id: 'grande', label: 'Grande 16 oz', priceDelta: 10 },
    ],
    allowsMilk: true,
    allowsToppings: true,
    maxToppings: 3,
    allowsSyrups: true,
    maxSyrups: 2,
    allowsExtras: false,
  },
  {
    id: 'limonada-fresa',
    categoryId: 'frios',
    name: 'Limonada de fresa',
    description: 'Limonada recién exprimida con puré de fresa y hielo frappé.',
    price: 48,
    image: photoImages.limonadaFresa,
    svgImage: lemonadeImg,
    badge: null,
    tags: ['Refrescante', 'Sin café'],
    featured: false,
    prepTime: '5 min',
    sizes: [
      { id: 'mediano', label: 'Mediano 12 oz', priceDelta: 0 },
      { id: 'jarra', label: 'Jarra 1 L', priceDelta: 32 },
    ],
    allowsMilk: false,
    allowsToppings: false,
    allowsSyrups: true,
    maxSyrups: 1,
    allowsExtras: false,
  },
  {
    id: 'pastel-chocolate',
    categoryId: 'postres',
    name: 'Rebanada de chocolate',
    description: 'Tres capas de bizcocho húmedo, ganache semiamargo y sal de mar.',
    price: 65,
    image: photoImages.pastelChocolate,
    svgImage: cakeImg,
    badge: 'Hecho en casa',
    tags: ['Chocolate', 'Para compartir'],
    featured: true,
    prepTime: '2 min',
    sizes: [
      { id: 'rebanada', label: 'Rebanada', priceDelta: 0 },
      { id: 'entero', label: 'Pastel entero (8 porciones)', priceDelta: 380 },
    ],
    allowsMilk: false,
    allowsToppings: false,
    allowsSyrups: false,
    allowsExtras: true,
  },
  {
    id: 'cheesecake-frutos',
    categoryId: 'postres',
    name: 'Cheesecake de frutos rojos',
    description: 'Base de galleta mantequillada, queso crema batido y coulis de berries.',
    price: 70,
    image: photoImages.cheesecakeFrutos,
    svgImage: cheesecakeImg,
    badge: 'Favorito',
    tags: ['Frío', 'Frutos rojos'],
    featured: true,
    prepTime: '2 min',
    sizes: [{ id: 'rebanada', label: 'Rebanada', priceDelta: 0 }],
    allowsMilk: false,
    allowsToppings: false,
    allowsSyrups: false,
    allowsExtras: true,
  },
  {
    id: 'brownie-helado',
    categoryId: 'postres',
    name: 'Brownie con helado',
    description: 'Brownie tibio de chocolate 70 % con bola de vainilla y caramelo.',
    price: 62,
    image: photoImages.brownieHelado,
    svgImage: brownieImg,
    badge: 'Tibio',
    tags: ['Chocolate', 'Con helado'],
    featured: false,
    prepTime: '6 min',
    sizes: [{ id: 'unico', label: 'Una porción', priceDelta: 0 }],
    allowsMilk: false,
    allowsToppings: true,
    maxToppings: 2,
    allowsSyrups: true,
    maxSyrups: 1,
    allowsExtras: true,
  },
  {
    id: 'flan-napolitano',
    categoryId: 'postres',
    name: 'Flan napolitano',
    description: 'Receta de la abuela: vainilla, queso crema y caramelo quemado.',
    price: 45,
    image: photoImages.flanNapolitano,
    svgImage: flanImg,
    badge: null,
    tags: ['Clásico', 'Frío'],
    featured: false,
    prepTime: '2 min',
    sizes: [{ id: 'unico', label: 'Una porción', priceDelta: 0 }],
    allowsMilk: false,
    allowsToppings: false,
    allowsSyrups: false,
    allowsExtras: false,
  },
  {
    id: 'tarta-limon',
    categoryId: 'postres',
    name: 'Tarta de limón',
    description: 'Curd de limón amarillo, merengue tostado y base de sablé.',
    price: 60,
    image: photoImages.tartaLimon,
    svgImage: cakeImg,
    badge: null,
    tags: ['Ácido', 'Frío'],
    featured: false,
    prepTime: '2 min',
    sizes: [{ id: 'rebanada', label: 'Rebanada', priceDelta: 0 }],
    allowsMilk: false,
    allowsToppings: false,
    allowsSyrups: false,
    allowsExtras: false,
  },
  {
    id: 'waffle-clasico',
    categoryId: 'waffles',
    name: 'Waffle clásico',
    description: 'Waffle belga crujiente con mantequilla, azúcar glass y miel de abeja.',
    price: 68,
    image: photoImages.waffleClasico,
    svgImage: waffleImg,
    badge: null,
    tags: ['Caliente', 'Para compartir'],
    featured: false,
    prepTime: '10 min',
    sizes: [{ id: 'unico', label: 'Una pieza', priceDelta: 0 }],
    allowsMilk: false,
    allowsToppings: true,
    maxToppings: 4,
    allowsSyrups: true,
    maxSyrups: 2,
    allowsExtras: true,
  },
  {
    id: 'waffle-nutella',
    categoryId: 'waffles',
    name: 'Waffle Nutella & fresa',
    description: 'Nuestra insignia: Nutella tibia, fresa en láminas y crema batida.',
    price: 82,
    image: photoImages.waffleNutella,
    svgImage: waffleImg,
    badge: 'Insignia',
    tags: ['Caliente', 'Dulce'],
    featured: true,
    prepTime: '12 min',
    sizes: [{ id: 'unico', label: 'Una pieza', priceDelta: 0 }],
    allowsMilk: false,
    allowsToppings: true,
    maxToppings: 4,
    allowsSyrups: true,
    maxSyrups: 2,
    allowsExtras: true,
  },
  {
    id: 'crepa-cajeta',
    categoryId: 'waffles',
    name: 'Crepa de cajeta',
    description: 'Crepa delgada rellena de cajeta quemada y nuez tostada.',
    price: 75,
    image: photoImages.crepaCajeta,
    svgImage: crepeImg,
    badge: null,
    tags: ['Caliente', 'Cajeta'],
    featured: false,
    prepTime: '10 min',
    sizes: [{ id: 'unico', label: 'Una pieza', priceDelta: 0 }],
    allowsMilk: false,
    allowsToppings: true,
    maxToppings: 3,
    allowsSyrups: true,
    maxSyrups: 2,
    allowsExtras: true,
  },
  {
    id: 'matcha-frio',
    categoryId: 'tes',
    name: 'Matcha latte frío',
    description: 'Matcha ceremonial batido a mano con leche fría y hielo cristalino.',
    price: 65,
    image: photoImages.matchaFrio,
    svgImage: matchaImg,
    badge: 'Vegano opcional',
    tags: ['Frío', 'Matcha'],
    featured: false,
    prepTime: '7 min',
    sizes: [
      { id: 'mediano', label: 'Mediano 12 oz', priceDelta: 0 },
      { id: 'grande', label: 'Grande 16 oz', priceDelta: 10 },
    ],
    allowsMilk: true,
    allowsToppings: false,
    allowsSyrups: true,
    maxSyrups: 1,
    allowsExtras: false,
  },
  {
    id: 'chai-latte',
    categoryId: 'tes',
    name: 'Chai latte',
    description: 'Mezcla de especias de la casa, té negro y leche vaporizada.',
    price: 58,
    image: photoImages.chaiLatte,
    svgImage: latteImg,
    badge: null,
    tags: ['Especiado', 'Caliente'],
    featured: false,
    prepTime: '7 min',
    sizes: [
      { id: 'chico', label: 'Chico 8 oz', priceDelta: -5 },
      { id: 'mediano', label: 'Mediano 12 oz', priceDelta: 0 },
    ],
    allowsMilk: true,
    allowsToppings: false,
    allowsSyrups: true,
    maxSyrups: 1,
    allowsExtras: false,
  },
  {
    id: 'te-frutos-rojos',
    categoryId: 'tes',
    name: 'Té de frutos rojos',
    description: 'Infusión de hibisco, frambuesa y mora. Servido en tetera individual.',
    price: 42,
    image: photoImages.teFrutosRojos,
    svgImage: teaImg,
    badge: null,
    tags: ['Sin cafeína', 'Caliente'],
    featured: false,
    prepTime: '5 min',
    sizes: [{ id: 'tetera', label: 'Tetera 500 ml', priceDelta: 0 }],
    allowsMilk: false,
    allowsToppings: false,
    allowsSyrups: true,
    maxSyrups: 1,
    allowsExtras: false,
  },
]

/* --------------------------------------------------------------------------
   7. Modificadores globales
   -------------------------------------------------------------------------- */
export const modifiers = {
  milk: {
    id: 'milk',
    label: 'Tipo de leche',
    helper: 'Cambia la base de tu bebida',
    required: false,
    options: [
      { id: 'entera', label: 'Entera', priceDelta: 0 },
      { id: 'deslactosada', label: 'Deslactosada', priceDelta: 0 },
      { id: 'almendra', label: 'Almendra', priceDelta: 10 },
      { id: 'avena', label: 'Avena', priceDelta: 12 },
      { id: 'coco', label: 'Coco', priceDelta: 10 },
    ],
  },
  toppings: {
    id: 'toppings',
    label: 'Toppings',
    helper: 'Elige hasta {max} sin costo extra por el primero',
    freeCount: 0,
    options: [
      { id: 'crema', label: 'Crema batida', priceDelta: 10, emoji: '🍦' },
      { id: 'oreo', label: 'Oreo molido', priceDelta: 10, emoji: '🍪' },
      { id: 'chispas', label: 'Chispas de chocolate', priceDelta: 8, emoji: '🍫' },
      { id: 'caramelo', label: 'Hilo de caramelo', priceDelta: 8, emoji: '🍯' },
      { id: 'nutella', label: 'Nutella', priceDelta: 12, emoji: '🌰' },
      { id: 'malvavisco', label: 'Malvaviscos', priceDelta: 8, emoji: '☁️' },
      { id: 'fresa', label: 'Fresa fresca', priceDelta: 12, emoji: '🍓' },
      { id: 'nuez', label: 'Nuez tostada', priceDelta: 9, emoji: '🥜' },
      { id: 'condensada', label: 'Leche condensada', priceDelta: 8, emoji: '🥛' },
    ],
  },
  syrups: {
    id: 'syrups',
    label: 'Jarabes',
    helper: 'Saborizantes para tu bebida',
    freeCount: 0,
    options: [
      { id: 'vainilla', label: 'Vainilla', priceDelta: 7 },
      { id: 'caramelo', label: 'Caramelo', priceDelta: 7 },
      { id: 'avellana', label: 'Avellana', priceDelta: 7 },
      { id: 'fresa', label: 'Fresa', priceDelta: 7 },
      { id: 'lavanda', label: 'Lavanda', priceDelta: 9 },
      { id: 'menta', label: 'Menta', priceDelta: 7 },
      { id: 'endulzante', label: 'Endulzante sin azúcar', priceDelta: 0 },
    ],
  },
  extras: {
    id: 'extras',
    label: 'Extras',
    helper: 'Para subir el nivel',
    options: [
      { id: 'shot', label: 'Shot de espresso', priceDelta: 15 },
      { id: 'doble-shot', label: 'Doble shot', priceDelta: 25 },
      { id: 'helado', label: 'Bola de helado extra', priceDelta: 18 },
      { id: 'sin-gluten', label: 'Opción sin gluten', priceDelta: 10 },
      { id: 'para-llevar', label: 'Empaque para llevar', priceDelta: 5 },
    ],
  },
  notes: {
    label: 'Notas para la cocina',
    helper: 'Alergias, temperatura, nivel de dulzor…',
    maxLength: 140,
    maxLines: 3,
  },
}

/* --------------------------------------------------------------------------
   8. Utilidades de formato (derivadas de la config, no de los componentes)
   -------------------------------------------------------------------------- */
const currencyFormatter = new Intl.NumberFormat(store.locale, {
  style: 'currency',
  currency: store.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
})

export function formatCurrency(value) {
  return currencyFormatter.format(Number(value) || 0)
}

export const config = {
  store,
  contact,
  branding,
  fulfillment,
  payments,
  categories,
  products,
  modifiers,
}

export default config
