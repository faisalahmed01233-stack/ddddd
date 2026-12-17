export type ScentFamily = 'Warm & Spiced' | 'Floral & Vanilla' | 'Fresh Aromatic';

export interface PerfumeVariant {
  id: string;
  label: string;
  volume: string;
  priceBdt: number;
  stockLabel: string;
}

export interface AccordProfile {
  label: string;
  intensity: number; // 1 to 100
}

export interface PerfumeProduct {
  id: string;
  house: string;
  name: string;
  subtitle: string;
  family: ScentFamily;
  concentration: string;
  origin: string;
  gender: string;
  image: string;
  summary: string;
  editorialQuote: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  accords: AccordProfile[];
  longevityHours: string;
  projection: string;
  season: string;
  occasions: ('daily' | 'evening' | 'festive')[];
  vibe: 'coffee-sweet' | 'floral-vanilla' | 'fresh-woody';
  variants: PerfumeVariant[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  house: string;
  variantLabel: string;
  volume: string;
  priceBdt: number;
  image: string;
  quantity: number;
}

export interface PlacedOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  zoneLabel: string;
  address: string;
  paymentMethod: 'Cash on Delivery' | 'bKash' | 'Nagad';
  trxId?: string;
  items: CartItem[];
  subtotalBdt: number;
  shippingBdt: number;
  totalBdt: number;
  status: string;
}

export const BRAND_LOGO_PATH = '/assets/aistudio/image_9635d5eb.png';

export const DISCOVERY_BUNDLE_PRICE_BDT = 1450;

export const SHIPPING_ZONES = [
  { id: 'dhaka-city', label: 'Inside Dhaka Metro', eta: '24 Hours', feeBdt: 70 },
  {
    id: 'dhaka-suburb',
    label: 'Dhaka Suburbs (Savar, Gazipur, Narayanganj)',
    eta: '24–48 Hours',
    feeBdt: 100,
  },
  {
    id: 'outside-dhaka',
    label: 'Outside Dhaka (Nationwide Courier)',
    eta: '48–72 Hours',
    feeBdt: 130,
  },
] as const;

export const FREE_DELIVERY_THRESHOLD_BDT = 5000;

export const PRODUCTS: PerfumeProduct[] = [
  {
    id: 'lattafa-khamrah-qahwa',
    house: 'Lattafa',
    name: 'Khamrah Qahwa',
    subtitle: 'Spiced Arabica & Roasted Praline',
    family: 'Warm & Spiced',
    concentration: 'Eau de Parfum',
    origin: 'United Arab Emirates',
    gender: 'Unisex',
    image: '/assets/aistudio/image_412a4ce7.png',
    editorialQuote: 'Dark roasted Arabica poured over caramelized praline and warm cardamom.',
    summary:
      'Dark roasted Arabica coffee cuts through warm cardamom, candied fruit, and creamy praline—deepening the signature Khamrah sweetness into an unmistakable evening statement.',
    topNotes: ['Cardamom', 'Ginger', 'Cinnamon'],
    heartNotes: ['Praline', 'Candied Fruits', 'White Flowers'],
    baseNotes: ['Roasted Coffee', 'Vanilla', 'Tonka Bean', 'Benzoin'],
    accords: [
      { label: 'Roasted Coffee', intensity: 92 },
      { label: 'Warm Spice', intensity: 85 },
      { label: 'Sweet Praline', intensity: 88 },
    ],
    longevityHours: '10–12 hrs',
    projection: 'Strong',
    season: 'Evening & Cool Weather',
    occasions: ['evening', 'festive'],
    vibe: 'coffee-sweet',
    variants: [
      {
        id: 'qahwa-100ml',
        label: '100ml Sealed Box',
        volume: '100 ml',
        priceBdt: 3450,
        stockLabel: 'In Stock',
      },
      {
        id: 'qahwa-10ml',
        label: '10ml Glass Decant',
        volume: '10 ml',
        priceBdt: 550,
        stockLabel: 'In Stock',
      },
    ],
  },
  {
    id: 'lattafa-asad-bourbon',
    house: 'Lattafa',
    name: 'Asad Bourbon',
    subtitle: 'Amberwood, Cacao & Spiced Pepper',
    family: 'Warm & Spiced',
    concentration: 'Eau de Parfum',
    origin: 'United Arab Emirates',
    gender: 'Men / Unisex',
    image: '/assets/aistudio/image_f6ecb5db.png',
    editorialQuote: 'Velvet cacao and spiced pink pepper grounded in resonant bourbon vanilla.',
    summary:
      'A richly textured composition where pink pepper and mirabelle plum meet dark cacao, nutmeg, and smooth bourbon vanilla over resonant amberwood.',
    topNotes: ['Pink Pepper', 'Lavender', 'Mirabelle Plum'],
    heartNotes: ['Cacao', 'Nutmeg', 'Davana'],
    baseNotes: ['Bourbon Vanilla', 'Amberwood', 'Vetiver'],
    accords: [
      { label: 'Bourbon Vanilla', intensity: 90 },
      { label: 'Dark Cacao', intensity: 82 },
      { label: 'Spiced Amber', intensity: 86 },
    ],
    longevityHours: '8–10 hrs',
    projection: 'Strong',
    season: 'Night & Formal Occasions',
    occasions: ['evening', 'festive'],
    vibe: 'coffee-sweet',
    variants: [
      {
        id: 'bourbon-100ml',
        label: '100ml Sealed Box',
        volume: '100 ml',
        priceBdt: 3250,
        stockLabel: 'In Stock',
      },
      {
        id: 'bourbon-10ml',
        label: '10ml Glass Decant',
        volume: '10 ml',
        priceBdt: 520,
        stockLabel: 'In Stock',
      },
    ],
  },
  {
    id: 'lattafa-angham',
    house: 'Lattafa',
    name: 'Angham',
    subtitle: 'Luminous Vanilla, Lavender & Cacao',
    family: 'Floral & Vanilla',
    concentration: 'Eau de Parfum',
    origin: 'United Arab Emirates',
    gender: 'Women / Unisex',
    image: '/assets/aistudio/image_bca50cfd.png',
    editorialQuote: 'Silky vanilla and aromatic lavender woven with golden ginger and amber.',
    summary:
      'A harmonious interplay of crisp mandarin and spiced ginger unfolding into lavender, creamy praline, and a velvety triad of vanilla, musk, and warm amber.',
    topNotes: ['Mandarin', 'Ginger', 'Pink Pepper'],
    heartNotes: ['Lavender', 'Praline', 'Cacao', 'Jasmine'],
    baseNotes: ['Vanilla', 'Amber', 'Musk'],
    accords: [
      { label: 'Silky Vanilla', intensity: 94 },
      { label: 'Aromatic Lavender', intensity: 76 },
      { label: 'Warm Amber', intensity: 80 },
    ],
    longevityHours: '8–10 hrs',
    projection: 'Moderate to Strong',
    season: 'All-Season Signature',
    occasions: ['daily', 'evening', 'festive'],
    vibe: 'floral-vanilla',
    variants: [
      {
        id: 'angham-100ml',
        label: '100ml Sealed Box',
        volume: '100 ml',
        priceBdt: 3650,
        stockLabel: 'In Stock',
      },
      {
        id: 'angham-10ml',
        label: '10ml Glass Decant',
        volume: '10 ml',
        priceBdt: 580,
        stockLabel: 'In Stock',
      },
    ],
  },
  {
    id: 'lattafa-angham-second-song',
    house: 'Lattafa',
    name: 'Angham Second Song',
    subtitle: 'Peach Nectar, Jasmine & Sandalwood',
    family: 'Floral & Vanilla',
    concentration: 'Eau de Parfum',
    origin: 'United Arab Emirates',
    gender: 'Women',
    image: '/assets/aistudio/image_67214bb1.png',
    editorialQuote: 'Sunlit peach nectar and white jasmine resting on creamy sandalwood.',
    summary:
      'A softer, sunlit companion to the original Angham—blending radiant citrus blossom and ripe peach nectar with delicate jasmine, cashmere musk, and creamy sandalwood.',
    topNotes: ['Citrus Blossom', 'Bergamot', 'Peach Nectar'],
    heartNotes: ['Jasmine Sambac', 'Orange Flower', 'Rose'],
    baseNotes: ['Sandalwood', 'Vanilla Bean', 'Clean Musk'],
    accords: [
      { label: 'White Floral', intensity: 88 },
      { label: 'Peach Nectar', intensity: 80 },
      { label: 'Creamy Woods', intensity: 74 },
    ],
    longevityHours: '7–9 hrs',
    projection: 'Moderate',
    season: 'Daytime & Warm Evenings',
    occasions: ['daily', 'festive'],
    vibe: 'floral-vanilla',
    variants: [
      {
        id: 'second-song-100ml',
        label: '100ml Sealed Box',
        volume: '100 ml',
        priceBdt: 3850,
        stockLabel: 'Limited Batch',
      },
      {
        id: 'second-song-10ml',
        label: '10ml Glass Decant',
        volume: '10 ml',
        priceBdt: 620,
        stockLabel: 'In Stock',
      },
    ],
  },
  {
    id: 'fakhar-lattafa-pride',
    house: 'Lattafa',
    name: 'Fakhar Black (Pride of Lattafa)',
    subtitle: 'Crisp Apple, Sage & Cedarwood',
    family: 'Fresh Aromatic',
    concentration: 'Eau de Parfum',
    origin: 'United Arab Emirates',
    gender: 'Men',
    image: '/assets/aistudio/image_107d1081.png',
    editorialQuote: 'Crisp green apple and aromatic sage engineered for Dhaka heat.',
    summary:
      'Built for Bangladesh humidity—crisp green apple, sparkling bergamot, and aromatic sage settle into clean lavender, tonka bean, and dry cedarwood.',
    topNotes: ['Green Apple', 'Bergamot', 'Ginger'],
    heartNotes: ['Lavender', 'Sage', 'Juniper Berries', 'Geranium'],
    baseNotes: ['Tonka Bean', 'Amberwood', 'Cedarwood', 'Vetiver'],
    accords: [
      { label: 'Fresh Aromatic', intensity: 90 },
      { label: 'Crisp Fruit', intensity: 82 },
      { label: 'Dry Cedarwood', intensity: 78 },
    ],
    longevityHours: '7–9 hrs',
    projection: 'Moderate to Strong',
    season: 'Daily Wear & Summer Heat',
    occasions: ['daily', 'evening'],
    vibe: 'fresh-woody',
    variants: [
      {
        id: 'fakhar-100ml',
        label: '100ml Sealed Box',
        volume: '100 ml',
        priceBdt: 2850,
        stockLabel: 'In Stock',
      },
      {
        id: 'fakhar-10ml',
        label: '10ml Glass Decant',
        volume: '10 ml',
        priceBdt: 480,
        stockLabel: 'In Stock',
      },
    ],
  },
];

export function formatBdt(amount: number): string {
  return `৳ ${amount.toLocaleString('en-BD')}`;
}
