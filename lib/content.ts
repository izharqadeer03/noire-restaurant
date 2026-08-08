import { IMAGES, type ImageKey } from './images'

export const BRAND = {
  name: 'NOIRÉ',
  tagline: 'An Experience Beyond Taste.',
  statement: 'Where fire, flavour and imagination meet.',
  cuisine: 'Modern European · Contemporary Fusion',
  city: 'New Delhi',
  address: ['14 Amrita Shergill Marg', 'Lodhi Estate, New Delhi 110003', 'India'],
  phone: '+91 11 4210 8800',
  phoneHref: 'tel:+911142108800',
  email: 'reservations@noire.restaurant',
  instagram: 'https://instagram.com',
  established: 2019,
} as const

export const NAV_LINKS = [
  { label: 'Experience', href: '#experience' },
  { label: 'Menu', href: '#menu' },
  { label: 'Story', href: '#story' },
  { label: 'Chef', href: '#chef' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservations', href: '#reservations' },
] as const

export const LOADER_STAGES = ['Fire', 'Flavour', 'Experience'] as const

/* --------------------------------------------------------------- Chapters */

export interface Chapter {
  id: string
  index: string
  title: string
  subtitle: string
  body: string
  image: ImageKey
}

export const CHAPTERS: Chapter[] = [
  {
    id: 'fire',
    index: '01',
    title: 'Fire',
    subtitle: 'Open flame cooking',
    body: 'Everything begins at the hearth. Binchōtan, ash and a live flame we never let die — heat treated as an ingredient rather than a method.',
    image: 'flameKitchen',
  },
  {
    id: 'earth',
    index: '02',
    title: 'Earth',
    subtitle: 'Seasonal ingredients',
    body: 'Sourced within a fortnight of harvest. Truffle from Alba, saffron from Pampore, sea salt drawn by hand from the Konkan coast.',
    image: 'citrusNoir',
  },
  {
    id: 'craft',
    index: '03',
    title: 'Craft',
    subtitle: 'Precision plating',
    body: 'Nine pairs of hands and a single line of sight. Each plate leaves the pass only when it reads exactly as it was drawn.',
    image: 'chefPlatingNoir',
  },
  {
    id: 'culture',
    index: '04',
    title: 'Culture',
    subtitle: 'Modern interpretation of tradition',
    body: 'A European technique, an Indian memory. We cook the grammar of one and the vocabulary of the other — never the reverse.',
    image: 'platingSauce',
  },
  {
    id: 'experience',
    index: '05',
    title: 'Experience',
    subtitle: 'A memorable dining journey',
    body: 'Three hours, eleven movements, one room lit almost entirely by candle. You will remember the evening longer than the meal.',
    image: 'interiorTables',
  },
]

/* ----------------------------------------------------------------- Dishes */

export interface Dish {
  id: string
  name: string
  ingredients: string
  price: string
  note: string
  image: ImageKey
}

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: 'truffle-forest',
    name: 'Truffle Forest',
    ingredients: 'Black truffle · Wild mushroom · Parmesan foam',
    price: '₹ 2,850',
    note: 'Served under a cloche of applewood smoke, released at the table.',
    image: 'dishTruffleBoard',
  },
  {
    id: 'ember-sea',
    name: 'Ember Sea',
    ingredients: 'Charred scallop · Saffron · Citrus beurre blanc',
    price: '₹ 3,200',
    note: 'Diver scallops seared over binchōtan for forty seconds a side.',
    image: 'dishScallopWood',
  },
  {
    id: 'noir-lamb',
    name: 'Noir Lamb',
    ingredients: 'Slow-cooked lamb · Smoked aubergine · Black garlic',
    price: '₹ 3,650',
    note: 'Twelve hours at sixty-two degrees, finished hard over open flame.',
    image: 'dishLambPan',
  },
  {
    id: 'garden-after-rain',
    name: 'Garden After Rain',
    ingredients: 'Seasonal vegetables · Herb oil · Fermented citrus',
    price: '₹ 2,400',
    note: 'Composed each morning from whatever the Sikkim growers send.',
    image: 'dishGreenNoir',
  },
  {
    id: 'midnight-chocolate',
    name: 'Midnight Chocolate',
    ingredients: 'Dark chocolate · Sea salt · Espresso',
    price: '₹ 1,650',
    note: 'Seventy-two percent single-origin, tempered to a mirror.',
    image: 'dessertNoir',
  },
]

/* ------------------------------------------------------------------- Menu */

export interface MenuItem {
  name: string
  detail: string
  price: string
}

export interface MenuCategory {
  id: string
  label: string
  caption: string
  image: ImageKey
  items: MenuItem[]
}

export const MENU: MenuCategory[] = [
  {
    id: 'starters',
    label: 'Starters',
    caption: 'Openings',
    image: 'platingBowl',
    items: [
      {
        name: 'Oyster, Green Apple, Dill',
        detail: 'Kelong oyster · granita · frozen dill',
        price: '₹ 1,450',
      },
      {
        name: 'Burnt Leek & Hazelnut',
        detail: 'Charred leek heart · brown butter · hazelnut',
        price: '₹ 1,180',
      },
      {
        name: 'Beetroot Cured Trout',
        detail: 'Himalayan trout · horseradish snow · rye',
        price: '₹ 1,620',
      },
      {
        name: 'Truffle Custard',
        detail: 'Savoury custard · Alba truffle · chive oil',
        price: '₹ 2,100',
      },
    ],
  },
  {
    id: 'mains',
    label: 'Mains',
    caption: 'The centre of the evening',
    image: 'dishRoastNoir',
    items: [
      {
        name: 'Noir Lamb',
        detail: 'Slow-cooked lamb · smoked aubergine · black garlic',
        price: '₹ 3,650',
      },
      {
        name: 'Ember Sea',
        detail: 'Charred scallop · saffron · citrus beurre blanc',
        price: '₹ 3,200',
      },
      {
        name: 'Aged Duck, Cherry, Juniper',
        detail: 'Dry-aged 21 days · sour cherry · juniper jus',
        price: '₹ 3,400',
      },
      {
        name: 'Garden After Rain',
        detail: 'Seasonal vegetables · herb oil · fermented citrus',
        price: '₹ 2,400',
      },
    ],
  },
  {
    id: 'chefs-special',
    label: "Chef's Special",
    caption: 'Eleven movements',
    image: 'chefPlatingLamps',
    items: [
      {
        name: 'The NOIRÉ Tasting',
        detail: 'Eleven courses · seasonal · 3 hours',
        price: '₹ 9,500',
      },
      { name: 'Wine Pairing', detail: 'Seven pours · selected by our sommelier', price: '₹ 6,200' },
      {
        name: 'Non-Alcoholic Pairing',
        detail: 'Ferments, teas and cold infusions',
        price: '₹ 3,800',
      },
      {
        name: "Chef's Table Menu",
        detail: 'Fourteen courses · at the pass · six seats',
        price: '₹ 14,000',
      },
    ],
  },
  {
    id: 'desserts',
    label: 'Desserts',
    caption: 'Closings',
    image: 'dessertChocolateStack',
    items: [
      {
        name: 'Midnight Chocolate',
        detail: 'Dark chocolate · sea salt · espresso',
        price: '₹ 1,650',
      },
      {
        name: 'Saffron & Milk',
        detail: 'Pampore saffron · caramelised milk · cardamom',
        price: '₹ 1,420',
      },
      {
        name: 'Burnt Honey Tart',
        detail: 'Wild honey · brown butter · bee pollen',
        price: '₹ 1,380',
      },
      {
        name: 'Citrus, Olive Oil, Salt',
        detail: 'Blood orange · Koroneiki oil · fleur de sel',
        price: '₹ 1,250',
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    caption: 'The long list',
    image: 'barNoir',
    items: [
      {
        name: 'NOIRÉ Old Fashioned',
        detail: 'Smoked bourbon · black cherry · bitters',
        price: '₹ 1,300',
      },
      { name: 'Saffron Martini', detail: 'Gin · saffron · citrus', price: '₹ 1,250' },
      { name: 'Midnight Negroni', detail: 'Gin · Campari · coffee infusion', price: '₹ 1,280' },
      {
        name: 'Cellar Selection',
        detail: '340 labels · Burgundy, Barolo, Nashik',
        price: 'On request',
      },
    ],
  },
]

/* ------------------------------------------------------------------- Chef */

export const CHEF = {
  name: 'Chef Armaan Khanna',
  title: 'Executive Chef',
  experience: '15+ Years',
  quote: 'We don’t serve dishes. We create memories.',
  bio: [
    'Trained across Copenhagen, San Sebastián and Kyoto, Armaan Khanna returned to Delhi in 2019 with a single conviction: that Indian produce deserved the same reverence he had watched given to Nordic root vegetables and Basque seafood.',
    'NOIRÉ is the argument he has been making ever since. There is no fusion here in the tired sense of the word — only a technique learned in one place applied faithfully to an ingredient grown in another.',
  ],
  credentials: [
    { label: 'Formerly', value: 'Geranium, Copenhagen' },
    { label: 'Formerly', value: 'Mugaritz, San Sebastián' },
    { label: 'Recognition', value: 'Chef of the Year 2026' },
  ],
  portrait: 'chefPlatingLamps' as ImageKey,
}

/* ----------------------------------------------------------- Kitchen reel */

export interface KitchenFrame {
  id: string
  caption: string
  line: string
  image: ImageKey
}

export const KITCHEN_FRAMES: KitchenFrame[] = [
  {
    id: 'k1',
    caption: 'The hearth',
    line: '17:40 — the fire is lit and will not go out until midnight.',
    image: 'flamePan',
  },
  {
    id: 'k2',
    caption: 'The pass',
    line: '18:15 — every plate is read twice before it leaves the light.',
    image: 'chefPlatingNoir',
  },
  {
    id: 'k3',
    caption: 'The hands',
    line: '19:02 — tweezers, not tongs. Nothing is placed by accident.',
    image: 'platingHands',
  },
  {
    id: 'k4',
    caption: 'The smoke',
    line: '20:30 — applewood, released at the table under a lacquered cloche.',
    image: 'woodFire',
  },
  {
    id: 'k5',
    caption: 'The room',
    line: '21:45 — sixty covers, one hundred and forty candles.',
    image: 'interiorTables',
  },
]

/* ------------------------------------------------------------ Ingredients */

export interface Ingredient {
  id: string
  name: string
  origin: string
  flavour: string
  technique: string
  image: ImageKey
}

export const INGREDIENTS: Ingredient[] = [
  {
    id: 'truffle',
    name: 'Truffle',
    origin: 'Alba, Piedmont',
    flavour: 'Earth, garlic, wet stone',
    technique: 'Shaved raw at the table, never heated',
    image: 'truffles',
  },
  {
    id: 'saffron',
    name: 'Saffron',
    origin: 'Pampore, Kashmir',
    flavour: 'Honey, hay, bitter orange',
    technique: 'Bloomed in warm milk for six hours',
    image: 'saffronLit',
  },
  {
    id: 'sea-salt',
    name: 'Sea Salt',
    origin: 'Konkan Coast',
    flavour: 'Mineral, clean, slow-dissolving',
    technique: 'Hand-drawn flakes, added off the heat',
    image: 'spicesDark',
  },
  {
    id: 'olive-oil',
    name: 'Olive Oil',
    origin: 'Messenia, Greece',
    flavour: 'Green almond, pepper, cut grass',
    technique: 'Unfiltered, poured cold as a finish',
    image: 'oliveOil',
  },
  {
    id: 'mushrooms',
    name: 'Wild Mushrooms',
    origin: 'Sikkim Highlands',
    flavour: 'Forest floor, umami, smoke',
    technique: 'Dry-seared, then basted in aged butter',
    image: 'dishTruffleBoard',
  },
  {
    id: 'chocolate',
    name: 'Dark Chocolate',
    origin: 'Idukki, Kerala',
    flavour: 'Red fruit, tobacco, long finish',
    technique: 'Tempered to 31°C for a mirror break',
    image: 'dessertCake',
  },
]

/* ------------------------------------------------------------- Experiences */

export interface Experience {
  id: string
  name: string
  seats: string
  duration: string
  description: string
  image: ImageKey
}

export const EXPERIENCES: Experience[] = [
  {
    id: 'main-dining',
    name: 'The Main Dining Room',
    seats: '60 covers',
    duration: '2.5 hours',
    description:
      'Elegant evening dining beneath a canopy of low claret light. The à la carte and the eleven-course tasting are both served here.',
    image: 'interiorWarm',
  },
  {
    id: 'chefs-table',
    name: "The Chef's Table",
    seats: '6 seats',
    duration: '3.5 hours',
    description:
      'Six seats at the pass, an arm’s length from the fire. Fourteen courses, narrated by the chef who plated them.',
    image: 'chefPlatingLamps',
  },
  {
    id: 'private-dining',
    name: 'Private Dining',
    seats: '2 – 24 guests',
    duration: 'Bespoke',
    description:
      'A separate room, a separate entrance and a menu written for the occasion. Exclusive celebrations, closed doors.',
    image: 'interiorDusk',
  },
]

/* ----------------------------------------------------------------- Drinks */

export interface Drink {
  id: string
  name: string
  ingredients: string
  price: string
  category: string
  image: ImageKey
}

export const DRINKS: Drink[] = [
  {
    id: 'old-fashioned',
    name: 'NOIRÉ Old Fashioned',
    ingredients: 'Smoked bourbon · Black cherry · Bitters',
    price: '₹ 1,300',
    category: 'Signature',
    image: 'cocktailNoir',
  },
  {
    id: 'saffron-martini',
    name: 'Saffron Martini',
    ingredients: 'Gin · Saffron · Citrus',
    price: '₹ 1,250',
    category: 'Signature',
    image: 'cocktailPour',
  },
  {
    id: 'midnight-negroni',
    name: 'Midnight Negroni',
    ingredients: 'Gin · Campari · Coffee infusion',
    price: '₹ 1,280',
    category: 'Signature',
    image: 'cocktailLayered',
  },
  {
    id: 'cellar',
    name: 'The Cellar',
    ingredients: '340 labels · Burgundy · Barolo · Nashik',
    price: 'By the glass',
    category: 'Wine',
    image: 'winePour',
  },
  {
    id: 'garden-mocktail',
    name: 'Garden Ferment',
    ingredients: 'Kombucha · Cucumber · Green cardamom',
    price: '₹ 780',
    category: 'Zero proof',
    image: 'cocktailPair',
  },
  {
    id: 'espresso',
    name: 'Single Origin Espresso',
    ingredients: 'Chikmagalur · Roasted weekly',
    price: '₹ 420',
    category: 'Coffee',
    image: 'coffee',
  },
]

/* ----------------------------------------------------------- Testimonials */

export interface Testimonial {
  id: string
  quote: string
  name: string
  city: string
  rating: number
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'An extraordinary evening from the first course to the last.',
    name: 'Ananya Rao',
    city: 'Mumbai',
    rating: 5,
  },
  {
    id: 't2',
    quote: 'I have eaten in Copenhagen and in Kyoto. This belongs in that conversation.',
    name: 'Julian Mercier',
    city: 'Paris',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'The room goes quiet when the cloche is lifted. That is the whole restaurant, in one gesture.',
    name: 'Rhea Kapoor',
    city: 'New Delhi',
    rating: 5,
  },
  {
    id: 't4',
    quote: 'Three hours that felt like forty minutes.',
    name: 'Tomás Ferreira',
    city: 'Lisbon',
    rating: 5,
  },
]

/* ----------------------------------------------------------------- Awards */

export interface Award {
  id: string
  title: string
  detail: string
  year: string
}

export const AWARDS: Award[] = [
  { id: 'a1', title: 'Michelin Guide', detail: 'One Star · Selected', year: '2026' },
  { id: 'a2', title: 'Best Fine Dining', detail: 'Condé Nast Traveller India', year: '2025' },
  { id: 'a3', title: 'Top 50 Restaurants', detail: 'Asia’s Best · No. 27', year: '2025' },
  { id: 'a4', title: 'Chef of the Year', detail: 'Armaan Khanna', year: '2026' },
]

/* --------------------------------------------------------------- Location */

export const HOURS = [
  { days: 'Tuesday — Thursday', time: '19:00 — 23:00' },
  { days: 'Friday — Saturday', time: '18:30 — 00:00' },
  { days: 'Sunday', time: '12:30 — 15:30 · 19:00 — 22:30' },
  { days: 'Monday', time: 'Closed' },
]

/* ----------------------------------------------------------------- Social */

export const SOCIAL_GALLERY: ImageKey[] = [
  'dishEditorialA',
  'flamePan',
  'dessertRaspberry',
  'platingSauce',
  'cocktailAmber',
  'truffles',
  'dishDuckPuree',
  'interiorLanterns',
]

/* ---------------------------------------------------------------- Gallery */

export interface GalleryItem {
  id: string
  label: string
  image: ImageKey
  span: 'tall' | 'wide' | 'full' | 'square'
}

export const GALLERY: GalleryItem[] = [
  { id: 'g1', label: 'The Dining Room', image: 'interiorWarm', span: 'tall' },
  { id: 'g2', label: 'The Bar', image: 'barBulbs', span: 'square' },
  { id: 'g3', label: 'The Pass', image: 'chefPlatingNoir', span: 'wide' },
  { id: 'g4', label: 'Private Dining', image: 'interiorDusk', span: 'square' },
  { id: 'g5', label: 'The Terrace', image: 'interiorGreen', span: 'tall' },
  { id: 'g6', label: "Chef's Table", image: 'interiorLanterns', span: 'wide' },
]

export const ALL_IMAGE_KEYS = Object.keys(IMAGES) as ImageKey[]
