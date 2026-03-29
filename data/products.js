// Verified Unsplash eyewear photo IDs
const FRAMES_IMGS = [
  'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1543076659-9380531eee46?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1615875605825-5eb9bb5d52ac?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1604537529428-15bcbeecfe4d?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&h=260&fit=crop&q=80&cs=tinysrgb',
  'https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&h=260&fit=crop&q=80&cs=tinysrgb',
  'https://images.unsplash.com/photo-1543076659-9380531eee46?w=400&h=260&fit=crop&q=80&cs=tinysrgb',
];

const SUN_IMGS = [
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1553735945-e9aab09dd4d7?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=260&fit=crop&q=80&cs=tinysrgb',
  'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=260&fit=crop&q=80&cs=tinysrgb',
  'https://images.unsplash.com/photo-1508296695146-257a814070b4?w=400&h=260&fit=crop&q=80&cs=tinysrgb',
  'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=400&h=260&fit=crop&q=80&cs=tinysrgb',
  'https://images.unsplash.com/photo-1553735945-e9aab09dd4d7?w=400&h=260&fit=crop&q=80&cs=tinysrgb',
];

const CONTACT_IMGS = [
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80',
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80&cs=tinysrgb',
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80&crop=top',
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80&crop=bottom',
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80&crop=left',
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80&crop=right',
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80&crop=entropy',
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80&crop=focalpoint',
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80&crop=faces',
  'https://images.unsplash.com/photo-1585314062604-1a357de8b000?w=400&h=260&fit=crop&q=80&crop=edges',
];

const PRODUCTS = [
  // Prescription Frames
  {
    id: 1, category: 'Prescription Frames', price: 189, stock_quantity: 24,
    name: 'Ray-Ban RB5154 Clubmaster',
    description: 'Iconic browline silhouette with acetate frame. Available in multiple colourways.',
    image: FRAMES_IMGS[0],
  },
  {
    id: 2, category: 'Prescription Frames', price: 145, stock_quantity: 18,
    name: 'Warby Parker Haskell',
    description: 'Mixed-material rectangular frame with keyhole bridge. Lightweight and modern.',
    image: FRAMES_IMGS[1],
  },
  {
    id: 3, category: 'Prescription Frames', price: 199, stock_quantity: 12,
    name: 'Oakley Holbrook RX OX8156',
    description: 'Sport-inspired rectangular frame engineered for performance. O Matter material.',
    image: FRAMES_IMGS[2],
  },
  {
    id: 4, category: 'Prescription Frames', price: 325, stock_quantity: 8,
    name: 'Persol PO3007V',
    description: 'Italian-made acetate with Meflecto flexible hinge. Timeless craftsmanship.',
    image: FRAMES_IMGS[3],
  },
  {
    id: 5, category: 'Prescription Frames', price: 395, stock_quantity: 6,
    name: 'Tom Ford FT5634-B',
    description: 'Sophisticated square frame with blue-light blocking lenses. Italian luxury.',
    image: FRAMES_IMGS[4],
  },
  {
    id: 6, category: 'Prescription Frames', price: 420, stock_quantity: 5,
    name: 'Gucci GG0396O',
    description: 'Oval metal frame with signature GG logo on temples. Contemporary luxury.',
    image: FRAMES_IMGS[5],
  },
  {
    id: 7, category: 'Prescription Frames', price: 480, stock_quantity: 7,
    name: 'Oliver Peoples Ezra OV5449U',
    description: 'Classic acetate round frame handcrafted in Japan. Premium quality materials.',
    image: FRAMES_IMGS[6],
  },
  {
    id: 8, category: 'Prescription Frames', price: 390, stock_quantity: 9,
    name: 'Prada PR 08YS',
    description: 'Rectangular acetate with geometric design and iconic Prada logo detail.',
    image: FRAMES_IMGS[7],
  },
  {
    id: 9, category: 'Prescription Frames', price: 695, stock_quantity: 4,
    name: 'Silhouette Titan Minimal Art',
    description: 'Ultra-lightweight rimless titanium. Virtually invisible, just pure vision.',
    image: FRAMES_IMGS[8],
  },
  {
    id: 10, category: 'Prescription Frames', price: 249, stock_quantity: 11,
    name: 'Maui Jim Pokowai Arch MJ410',
    description: 'Sporty acetate frame compatible with Maui Jim premium prescription lenses.',
    image: FRAMES_IMGS[9],
  },

  // Sunglasses
  {
    id: 11, category: 'Sunglasses', price: 163, stock_quantity: 32,
    name: 'Ray-Ban Aviator Classic RB3025',
    description: 'The original aviator since 1937. Crystal glass lenses, gold metal frame.',
    image: SUN_IMGS[0],
  },
  {
    id: 12, category: 'Sunglasses', price: 197, stock_quantity: 27,
    name: 'Oakley Holbrook OO9102',
    description: 'PRIZM lens technology for enhanced colour and contrast in the outdoors.',
    image: SUN_IMGS[1],
  },
  {
    id: 13, category: 'Sunglasses', price: 154, stock_quantity: 30,
    name: 'Ray-Ban Wayfarer RB2140',
    description: 'The most recognisable frame in history. Iconic acetate design since 1956.',
    image: SUN_IMGS[2],
  },
  {
    id: 14, category: 'Sunglasses', price: 349, stock_quantity: 14,
    name: 'Maui Jim Peahi MJ202',
    description: 'PolarisedPlus2 eliminates 99.9% of glare. Built for performance outdoors.',
    image: SUN_IMGS[3],
  },
  {
    id: 15, category: 'Sunglasses', price: 280, stock_quantity: 10,
    name: 'Persol PO0649',
    description: 'Supreme Italian craftsmanship. Crystal glass lenses with Meflecto hinges.',
    image: SUN_IMGS[4],
  },
  {
    id: 16, category: 'Sunglasses', price: 375, stock_quantity: 8,
    name: 'Tom Ford Snowdon FT0237',
    description: 'Signature oversized square frame. A celebrity-favourite luxury staple.',
    image: SUN_IMGS[5],
  },
  {
    id: 17, category: 'Sunglasses', price: 290, stock_quantity: 9,
    name: 'Gucci GG0010S',
    description: 'Round metal sunglasses with Gucci distinctive Web stripe on temples.',
    image: SUN_IMGS[6],
  },
  {
    id: 18, category: 'Sunglasses', price: 430, stock_quantity: 6,
    name: 'Dior Signature S6U',
    description: 'Architectural butterfly silhouette with gold CD Christian Dior logo.',
    image: SUN_IMGS[7],
  },
  {
    id: 19, category: 'Sunglasses', price: 265, stock_quantity: 11,
    name: 'Versace VE2150Q',
    description: 'Medusa Biggie chain-link embellished frame. Bold glamorous Italian design.',
    image: SUN_IMGS[8],
  },
  {
    id: 20, category: 'Sunglasses', price: 380, stock_quantity: 7,
    name: 'Prada PR 17WS',
    description: 'Retro-inspired square acetate with gradient lenses. Modern Prada aesthetic.',
    image: SUN_IMGS[9],
  },

  // Contact Lenses
  {
    id: 21, category: 'Contact Lenses', price: 38, stock_quantity: 50,
    name: 'Acuvue Oasys 1-Day (30pk)',
    description: 'HYDRALUXE technology. Superior breathability for all-day screen use.',
    image: CONTACT_IMGS[0],
  },
  {
    id: 22, category: 'Contact Lenses', price: 45, stock_quantity: 45,
    name: 'Dailies Total 1 (30pk)',
    description: 'Water gradient technology with 80% water at the surface for exceptional comfort.',
    image: CONTACT_IMGS[1],
  },
  {
    id: 23, category: 'Contact Lenses', price: 52, stock_quantity: 38,
    name: 'Biofinity Monthly (6pk)',
    description: 'Aquaform Technology. Extended wear approved. Three months supply.',
    image: CONTACT_IMGS[2],
  },
  {
    id: 24, category: 'Contact Lenses', price: 48, stock_quantity: 42,
    name: 'Air Optix HydraGlyde (6pk)',
    description: 'SmartShield prevents deposits. HYDRAGLYDE moisturising matrix.',
    image: CONTACT_IMGS[3],
  },
  {
    id: 25, category: 'Contact Lenses', price: 44, stock_quantity: 30,
    name: 'PureVision 2 HD (6pk)',
    description: 'High Definition Optics reduce halos and starburst effects at night.',
    image: CONTACT_IMGS[4],
  },
  {
    id: 26, category: 'Contact Lenses', price: 55, stock_quantity: 28,
    name: 'Bausch + Lomb ULTRA (6pk)',
    description: 'MoistureSeal retains 95% moisture for 16 hours of all-day comfort.',
    image: CONTACT_IMGS[5],
  },
  {
    id: 27, category: 'Contact Lenses', price: 42, stock_quantity: 35,
    name: 'MyDay Daily Disposable (30pk)',
    description: 'Smart Silicone delivers natural-feeling comfort. Ideal for daily use.',
    image: CONTACT_IMGS[6],
  },
  {
    id: 28, category: 'Contact Lenses', price: 46, stock_quantity: 25,
    name: 'Avaira Vitality (6pk)',
    description: 'Silicone hydrogel with UV protection. Natural oxygen transmission.',
    image: CONTACT_IMGS[7],
  },
  {
    id: 29, category: 'Contact Lenses', price: 40, stock_quantity: 33,
    name: 'Proclear 1 Day (30pk)',
    description: 'PC Technology attracts and binds water molecules to the lens surface.',
    image: CONTACT_IMGS[8],
  },
  {
    id: 30, category: 'Contact Lenses', price: 35, stock_quantity: 40,
    name: 'SofLens Daily Disposable (30pk)',
    description: 'Ultra-thin design with ComfortMoist Technology. Easy to handle and insert.',
    image: CONTACT_IMGS[9],
  },
];

module.exports = PRODUCTS;
