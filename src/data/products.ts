import { Product, ProductCategory } from '../types';

export const HERO_EDITORIAL_IMAGE =
  '/src/assets/images/hero_luxora_editorial_1797340324696.jpg';

export const COLLECTION_DETAILS: Array<{
  category: ProductCategory;
  subtitle: string;
  description: string;
  accentImage?: string;
}> = [
  {
    category: 'Fashion',
    subtitle: 'Tailored Silhouettes',
    description:
      'Double-faced cashmere, virgin merino wool, and architectural tailoring crafted for timeless structure.',
    accentImage: '/src/assets/images/fashion_cashmere_coat_1797340324626.jpg',
  },
  {
    category: 'Electronics',
    subtitle: 'Acoustic Precision',
    description:
      'Anodized aluminum, studio-calibrated acoustics, and effortless wireless clarity for modern spaces.',
    accentImage: '/src/assets/images/electronics_anc_headphones_1797340323924.jpg',
  },
  {
    category: 'Accessories',
    subtitle: 'Heritage Objects',
    description:
      'Mechanical chronographs, full-grain Italian leather travel bags, and hand-finished eyewear.',
    accentImage: '/src/assets/images/accessories_chronograph_watch_1797340323912.jpg',
  },
  {
    category: 'Lifestyle',
    subtitle: 'Architectural Living',
    description:
      'Smoked botanical fragrances, solid brass vessels, and warm travertine lighting for serene interiors.',
    accentImage: '/src/assets/images/lifestyle_amber_diffuser_1797340325262.jpg',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'lux-01',
    slug: 'sienna-cashmere-overcoat',
    name: 'Sienna Double-Breasted Cashmere Overcoat',
    category: 'Fashion',
    price: 38500,
    shortDescription:
      'Tailored camel double-breasted overcoat woven from brushed Inner Mongolian cashmere.',
    description:
      'Cut with a sweeping architectural lapel and softly structured shoulders, the Sienna Overcoat balances warmth with effortless drape. Finished with horn buttons and a breathable cupro lining for all-season layering.',
    image: '/src/assets/images/fashion_cashmere_coat_1797340324626.jpg',
    variants: ['Camel Beige · S', 'Camel Beige · M', 'Camel Beige · L'],
    material: '100% Double-Faced Cashmere',
    origin: 'Biella Mill, Italy · Finished in Atelier',
    warranty: 'Complimentary Tailoring & Care',
    availability: 'In Stock',
    bestSeller: true,
    featuredOrder: 1,
  },
  {
    id: 'lux-02',
    slug: 'aethel-anc-headphones',
    name: 'Aethel Studio ANC Wireless Headphones',
    category: 'Electronics',
    price: 32900,
    shortDescription:
      'Matte obsidian acoustic headphones with brushed champagne-gold yokes and adaptive ANC.',
    description:
      'Engineered with custom 40mm beryllium drivers, hybrid active noise cancellation, and 45-hour battery endurance. Soft lambskin memory-foam ear cushions frame unhurried studio clarity.',
    image: '/src/assets/images/electronics_anc_headphones_1797340323924.jpg',
    variants: ['Obsidian / Brushed Gold', 'Warm Titanium / Black'],
    material: 'Anodized Aluminum & Lambskin',
    origin: 'Acoustic Lab · Precision Assembled',
    warranty: '2-Year Hardware Warranty',
    availability: 'In Stock',
    bestSeller: true,
    featuredOrder: 2,
  },
  {
    id: 'lux-03',
    slug: 'aurelia-chronograph-watch',
    name: 'Aurelia Automatic Chronograph Watch',
    category: 'Accessories',
    price: 48000,
    shortDescription:
      '40mm brushed soft-gold case, deep obsidian dial, and hand-stitched Italian leather strap.',
    description:
      'Powered by a 28,800 vph automatic column-wheel movement beneath domed anti-reflective sapphire crystal. The Aurelia pairs classical proportions with understated modern restraint.',
    image: '/src/assets/images/accessories_chronograph_watch_1797340323912.jpg',
    variants: ['Brushed Gold / Black Strap', 'Brushed Gold / Espresso Strap'],
    material: '316L Brushed Gold PVD & Sapphire',
    origin: 'Swiss Movement · Hand-Assembled',
    warranty: '5-Year Mechanical Warranty',
    availability: 'Limited Run',
    bestSeller: true,
    featuredOrder: 3,
  },
  {
    id: 'lux-04',
    slug: 'noir-leather-weekender',
    name: 'Noir Full-Grain Leather Weekender',
    category: 'Accessories',
    price: 29400,
    shortDescription:
      'Structured espresso-black pebble grain travel duffle with solid brushed brass hardware.',
    description:
      'Designed to fit overhead cabins with ease, this weekender features vegetable-tanned full-grain calfskin, a padded 16-inch laptop sleeve, and reinforced rolled leather handles.',
    image: '/src/assets/images/accessories_leather_weekender_1797340327020.jpg',
    variants: ['Obsidian Black · 42L', 'Deep Espresso · 42L'],
    material: 'Full-Grain Italian Calfskin',
    origin: 'Florence Tannery Workshop',
    warranty: 'Lifetime Stitch Guarantee',
    availability: 'In Stock',
    bestSeller: true,
    featuredOrder: 4,
  },
  {
    id: 'lux-05',
    slug: 'ambra-oak-fragrance-set',
    name: 'Ambra & Oak Travertine Fragrance Duo',
    category: 'Lifestyle',
    price: 8900,
    shortDescription:
      'Smoked amber Eau de Parfum paired with a hand-carved limestone beeswax candle.',
    description:
      'Top notes of Calabrian bergamot settle into cedarwood, smoked vetiver, and warm amber resin. Housed in heavy smoked glass alongside a refillable carved travertine stone vessel.',
    image: '/src/assets/images/lifestyle_amber_diffuser_1797340325262.jpg',
    variants: ['100ml Parfum + 280g Candle', 'Refill Duo Set'],
    material: 'Natural Travertine & Botanical Oils',
    origin: 'Small-Batch Botanical Studio',
    warranty: 'Quality Certified',
    availability: 'In Stock',
    featuredOrder: 5,
  },
  {
    id: 'lux-06',
    slug: 'obsidian-merino-blazer',
    name: 'Obsidian Merino Structured Blazer',
    category: 'Fashion',
    price: 24900,
    shortDescription:
      'Single-breasted super-140s virgin merino wool blazer with satin-lined interior.',
    description:
      'Tailored for razor-clean lines without stiffness. Half-canvas construction adapts subtly to the wearer while maintaining crisp collar roll from morning meetings through evening gallery openings.',
    artwork: 'blazer',
    variants: ['Charcoal Noir · 38', 'Charcoal Noir · 40', 'Charcoal Noir · 42'],
    material: 'Super 140s Virgin Merino Wool',
    origin: 'Artisanal Tailoring Atelier',
    warranty: 'Complimentary Pressing & Fit Check',
    availability: 'In Stock',
  },
  {
    id: 'lux-07',
    slug: 'ivory-mulberry-silk-shirt',
    name: 'Ivory Mulberry Silk Pleated Shirt',
    category: 'Fashion',
    price: 14200,
    shortDescription:
      'Lustrous 22-momme mulberry silk shirt featuring concealed mother-of-pearl plackets.',
    description:
      'Woven with a subtle matte crepe finish that catches warm interior light without harsh sheen. Minimal French cuffs and relaxed side gussets deliver effortless fluidity.',
    artwork: 'silk-shirt',
    variants: ['Warm Ivory · S', 'Warm Ivory · M', 'Warm Ivory · L'],
    material: '22-Momme 100% Mulberry Silk',
    origin: 'Heritage Silk Weaving House',
    warranty: 'Garment Care Kit Included',
    availability: 'In Stock',
  },
  {
    id: 'lux-08',
    slug: 'monolith-smart-speaker',
    name: 'Monolith Brushed Aluminum Speaker',
    category: 'Electronics',
    price: 27500,
    shortDescription:
      '360-degree omnidirectional home acoustic sculpture in bead-blasted champagne alloy.',
    description:
      'Combines room-adapting spatial DSP with a custom long-throw woofer and dual silk-dome tweeters. Supports lossless Wi-Fi AirPlay, Bluetooth 5.3, and tactile brass rotary volume control.',
    artwork: 'speaker',
    variants: ['Champagne Gold', 'Obsidian Slate'],
    material: 'Bead-Blasted Aluminum & Acoustic Wool',
    origin: 'Nordic Acoustic Design Studio',
    warranty: '2-Year Hardware Warranty',
    availability: 'In Stock',
  },
  {
    id: 'lux-09',
    slug: 'solis-titanium-earphones',
    name: 'Solis Titanium True Wireless Earphones',
    category: 'Electronics',
    price: 16800,
    shortDescription:
      'Pocket-sized brushed titanium charging vault housing studio-tuned wireless earbuds.',
    description:
      'Precision-milled from Grade 5 titanium for featherweight durability. Features multi-point pairing, wind-shielded triple microphones, and 36 hours of combined wireless charging life.',
    artwork: 'earphones',
    variants: ['Brushed Titanium', 'Matte Graphite'],
    material: 'Grade 5 Titanium & Ceramic',
    origin: 'Micro-Acoustic Engineering Lab',
    warranty: '2-Year Hardware Warranty',
    availability: 'In Stock',
  },
  {
    id: 'lux-10',
    slug: 'vesper-acetate-sunglasses',
    name: 'Vesper Tortoiseshell & Gold Sunglasses',
    category: 'Accessories',
    price: 11500,
    shortDescription:
      'Hand-beveled Japanese cellulose acetate frames with titanium gold temple cores.',
    description:
      'Fitted with polarized mineral glass lenses offering 100% UVA/UVB protection and warm amber contrast. Five-barrel riveted hinges ensure balanced weight across every bridge.',
    artwork: 'sunglasses',
    variants: ['Warm Havana / Gold', 'Jet Black / Gold'],
    material: 'Japanese Acetate & Mineral Glass',
    origin: 'Sabae Eyewear Craftsmanship',
    warranty: '2-Year Frame & Lens Care',
    availability: 'In Stock',
  },
  {
    id: 'lux-11',
    slug: 'kanso-brass-kettle',
    name: 'Kanso Sculpted Brass Pour-Over Kettle',
    category: 'Lifestyle',
    price: 9600,
    shortDescription:
      'Precision gooseneck pour-over kettle in satin-brushed brass and walnut handle.',
    description:
      'Balanced for slow, laminar extraction during morning coffee rituals. Built with surgical-grade stainless interior lining, induction-ready base, and an oil-rubbed walnut grip.',
    artwork: 'kettle',
    variants: ['Brushed Brass · 800ml', 'Matte Black · 800ml'],
    material: 'Brushed Brass, 304 Steel & Walnut',
    origin: 'Architectural Tabletop Studio',
    warranty: '3-Year Craft Warranty',
    availability: 'In Stock',
  },
  {
    id: 'lux-12',
    slug: 'atelier-alabaster-lamp',
    name: 'Atelier Hand-Turned Alabaster Table Lamp',
    category: 'Lifestyle',
    price: 19800,
    shortDescription:
      'Dimmable warm architectural luminaire carved from natural veined Spanish alabaster.',
    description:
      'Each shade carries one-of-a-kind mineral veining that glows softly at 2700K. Anchored on a weighted satin-brass plinth with a stepless tactile rotary dimmer.',
    artwork: 'lamp',
    variants: ['Natural Alabaster / Brass', 'Smoked Alabaster / Bronze'],
    material: 'Natural Alabaster & Solid Brass',
    origin: 'Lighting Atelier · Limited Batch',
    warranty: '3-Year Electrical Warranty',
    availability: 'Limited Run',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Aarav Mehta',
    role: 'Principal Architect, Studio M+K',
    city: 'Mumbai',
    product: 'Aethel Studio ANC Headphones',
    quote:
      'After switching to the Aethel headphones for studio reviews and flights, the acoustic neutrality and travertine-inspired matte finish feel closer to bespoke hi-fi hardware than mass electronics.',
  },
  {
    id: 't2',
    name: 'Ananya Deshmukh',
    role: 'Creative Director, Paper & Loom',
    city: 'Bengaluru',
    product: 'Sienna Double-Breasted Cashmere Overcoat',
    quote:
      'Every seam and horn button on the Sienna overcoat feels intentional. Arrived in archival garment packaging within 48 hours and needed zero alterations.',
  },
  {
    id: 't3',
    name: 'Rohan Kapoor',
    role: 'Founder, Northbound Hospitality',
    city: 'New Delhi',
    product: 'Noir Full-Grain Leather Weekender',
    quote:
      'Twelve domestic flights in and the Italian calfskin weekender has only developed a richer patina. LUXORA curates objects you keep for decades rather than seasons.',
  },
];
