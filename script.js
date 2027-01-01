/* ==========================================================================
   TechVault AI — script.js (Final Complete Version)
   ========================================================================== */
'use strict';

/* --------------------------------------------------------------------------
   1. Constants
   -------------------------------------------------------------------------- */
const STORAGE_KEYS = {
  wishlist: 'techvault.wishlist.v1',
  compare: 'techvault.compare.v1',
  currency: 'techvault.currency.v1'
};

const AFFILIATE_CONFIG = {
  amazon: {
    enabled: true,
    tag: 'saniasarwar-20',
    region: 'www.amazon.com'
  },
  aliExpress: {
    enabled: false,
    trackingId: 'YOUR_ALIEXPRESS_TRACKING_ID_HERE'
  }
};

const CURRENCY_RATES = {
  USD: 1, GBP: 0.79, EUR: 0.92, PKR: 278, CAD: 1.36, AUD: 1.52
};

const CURRENCY_SYMBOLS = {
  USD: '$', GBP: '£', EUR: '€', PKR: '₨', CAD: 'CA$', AUD: 'A$'
};

const BUDGET_BANDS = {
  'under-500': 500, '500-1000': 1000, '1000-2000': 2000,
  '2000-3500': 3500, '3500-plus': Infinity
};

const MAX_COMPARE = 4;

/* --------------------------------------------------------------------------
   2. Product catalogue
   -------------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 'macbook-air-m5',
    name: 'Apple MacBook Air M5',
    brand: 'Apple',
    model: 'MRXV3LL/A',
    category: 'Laptops',
    type: 'Laptop',
    description:
      'A thin and light ultrabook with Apple silicon, all-day battery life, and a fanless design suited to everyday productivity, coding, and creative work.',
    priceUSD: 1139,
    addedOrder: 1,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0GR1JTFP8',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Display: '13.6-inch Liquid Retina, 2560 × 1664',
      Chip: 'Apple M5 (8-core CPU, 10-core GPU)',
      Memory: '16 GB unified',
      Storage: '512 GB SSD',
      Battery: 'Up to 18 hours',
      Weight: '1.24 kg (2.7 lb)',
      Ports: '2× Thunderbolt / USB 4, MagSafe 3, 3.5 mm jack',
      Wireless: 'Wi-Fi 6E, Bluetooth 5.3'
    },
    highlights: ['Fanless Apple M5 chip', 'Silent operation under everyday loads', 'Long rated battery life', 'Compact and lightweight chassis'],
    pros: ['Excellent portability and build quality', 'Strong single-core performance for developer tools', 'Quiet fanless design', 'High-resolution display'],
    cons: ['Limited to two external displays (with lid closed)', 'No dedicated GPU for heavy creative workloads', 'Memory and storage not user-upgradable'],
    bestFor: 'Students, developers, and professionals who need a light, quiet, reliable laptop for everyday work and moderate multitasking.',
    notFor: 'Buyers who need a dedicated GPU, high-refresh gaming panels, extensive port selection, or heavy 3D rendering in a single portable machine.',
    keywords: ['laptop', 'ultrabook', 'apple', 'm5', 'macos', 'student', 'developer', 'portable', 'thin', 'light'],
    offers: [
      { retailer: 'Amazon', priceUSD: 1139, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' },
      { retailer: 'Best Buy', priceUSD: 1139, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' },
      { retailer: 'Walmart', priceUSD: 1159, availability: 'limited', region: 'US', lastChecked: null, dataStatus: 'sample' }
    ]
  },
  {
    id: 'sony-wh1000xm5',
    name: 'Sony WH-1000XM5',
    brand: 'Sony',
    model: 'WH1000XM5/B',
    category: 'Headphones & Audio',
    type: 'Headphones',
    description: 'Over-ear wireless headphones with strong active noise cancellation, a comfortable fit, and long battery life for commuting, study, and focused work.',
    priceUSD: 349,
    addedOrder: 2,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B09Y2MYL5C',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Type: 'Over-ear, closed-back',
      Drivers: '30 mm dynamic',
      'Noise cancellation': 'Active (ANC)',
      Battery: 'Up to 30 hours (ANC on)',
      Charging: 'USB-C, 3 min = 3 hr',
      Weight: '250 g',
      Connectivity: 'Bluetooth 5.2, multipoint',
      Microphones: '8 mics, beamforming'
    },
    highlights: ['Strong active noise cancellation', 'Comfortable lightweight design', 'Multipoint Bluetooth connection', 'Fast USB-C charging'],
    pros: ['Effective noise cancellation for commuting and open offices', 'Comfortable for long sessions', 'Good call quality with beamforming mics', 'Long battery life'],
    cons: ['No longer folds flat like the XM4', 'Premium price point', 'Touch controls can misfire in cold weather'],
    bestFor: 'Commuters, students, and remote workers who want effective noise cancellation and long battery life from a single pair of headphones.',
    notFor: 'Buyers looking for audiophile-grade wired monitoring, foldable portability, or a budget option under $200.',
    keywords: ['headphones', 'wireless', 'anc', 'noise cancelling', 'sony', 'over-ear', 'commute', 'travel'],
    offers: [
      { retailer: 'Amazon', priceUSD: 349, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' },
      { retailer: 'Best Buy', priceUSD: 349, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' }
    ]
  },
  {
    id: 'keychron-k8-pro',
    name: 'Keychron K8 Pro',
    brand: 'Keychron',
    model: 'K8P-J3',
    category: 'Keyboards & Mice',
    type: 'Keyboard',
    description: 'A wireless tenkeyless mechanical keyboard with QMK/VIA support, hot-swappable switches, and a sturdy aluminium frame for developers and typists.',
    priceUSD: 119.99,
    addedOrder: 3,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B09TRW9W3S',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Layout: 'Tenkeyless (87 keys)',
      Switches: 'Hot-swappable, Gateron Brown',
      Connectivity: 'Bluetooth 5.1, USB-C, 2.4 GHz (with dongle)',
      Frame: 'Aluminium',
      Keycaps: 'PBT, double-shot',
      Firmware: 'QMK/VIA compatible',
      Battery: '4000 mAh',
      Weight: 'Approx. 1.1 kg'
    },
    highlights: ['Hot-swappable switches', 'QMK/VIA firmware support', 'Triple-mode wireless', 'Sturdy aluminium frame'],
    pros: ['Customisable without soldering', 'Mac and Windows keycaps included', 'Solid build quality for the price', 'Wide switch compatibility'],
    cons: ['Heavier than typical wireless keyboards', 'No per-key RGB on all variants', 'Software setup for VIA can be intimidating for beginners'],
    bestFor: 'Developers, writers, and keyboard enthusiasts who want a hot-swappable mechanical keyboard with programmable firmware.',
    notFor: 'Buyers who prefer slim low-profile keyboards, need a numpad, or want an ultra-portable travel keyboard.',
    keywords: ['keyboard', 'mechanical', 'tenkeyless', 'tkl', 'qmk', 'via', 'hot-swap', 'wireless', 'keychron'],
    offers: [
      { retailer: 'Amazon', priceUSD: 119.99, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' },
      { retailer: 'Keychron Store', priceUSD: 119.99, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' }
    ]
  },
  {
    id: 'logitech-mx-master-4',
    name: 'Logitech MX Master 4',
    brand: 'Logitech',
    model: '910-006556',
    category: 'Keyboards & Mice',
    type: 'Mouse',
    description: 'A productivity-focused wireless mouse with advanced haptic feedback, ultra-fast scrolling, 8K DPI any-surface tracking, quiet clicks, and multi-device support.',
    priceUSD: 119.99,
    addedOrder: 4,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0FC5SJNQX',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Sensor: 'Darkfield, up to 8K DPI',
      Buttons: '7 programmable + Haptic feedback',
      Connectivity: 'Bluetooth LE, Logi Bolt USB receiver',
      Battery: 'Up to 70 days',
      Charging: 'USB-C',
      Weight: '141 g',
      Compatibility: 'Windows, macOS, Linux, iPadOS',
      Extras: 'MagSpeed scroll wheel, thumbwheel'
    },
    highlights: ['Advanced haptic feedback', 'MagSpeed electromagnetic scroll wheel', 'Quiet click buttons', 'Multi-device Logi Flow support'],
    pros: ['Excellent ergonomics for long sessions', 'New haptic feedback features', 'Reliable multi-device switching', 'Long battery life'],
    cons: ['Premium price point', 'Right-handed shape only', 'No Bluetooth if the dongle is lost (until re-paired)'],
    bestFor: 'Developers, designers, and office workers who want the most advanced, feature-rich productivity mouse available.',
    notFor: 'Left-handed users, competitive gamers who need a lightweight wired mouse, or buyers on a tight budget.',
    keywords: ['mouse', 'wireless', 'ergonomic', 'logitech', 'mx', 'productivity', 'bluetooth', 'multi-device', 'haptic'],
    offers: [
      { retailer: 'Amazon', priceUSD: 119.99, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' }
    ]
  },
  {
    id: 'dell-ultrasharp-u2723qe',
    name: 'Dell 27 S2725QC 4K Monitor',
    brand: 'Dell',
    model: 'S2725QC',
    category: 'Monitors',
    type: 'Monitor',
    description: 'A 27-inch 4K UHD IPS monitor with a fast 120Hz refresh rate, 99% sRGB color coverage, and integrated USB-C connectivity for professionals and gamers alike.',
    priceUSD: 349.99,
    addedOrder: 5,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0F1GFD44G',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      'Panel size': '27 inches',
      Resolution: '3840 × 2160 (4K UHD)',
      Panel: 'IPS',
      'Refresh rate': '120 Hz',
      'Colour coverage': '99% sRGB',
      'Response Time': '4ms',
      Features: 'FreeSync Premium, Anti-Glare, USB-C, HDMI, DisplayPort',
      Ergonomics: 'Height, tilt, swivel, pivot'
    },
    highlights: ['4K UHD IPS panel', 'Smooth 120Hz refresh rate', '99% sRGB colour coverage', 'USB-C connectivity'],
    pros: ['Excellent value for a 4K monitor', 'Smooth 120Hz gaming experience', 'Strong color accuracy', 'Versatile connectivity options'],
    cons: ['Stand may take up desk space', 'Built-in speakers are basic'],
    bestFor: 'Professionals and gamers who want a sharp, smooth 4K display with USB-C connectivity without breaking the bank.',
    notFor: 'Buyers looking for color-critical professional work needing DCI-P3 coverage, or those needing built-in high-end speakers.',
    keywords: ['monitor', '4k', '27-inch', 'dell', 'usb-c', '120hz', 'gaming', 'productivity'],
    offers: [
      { retailer: 'Amazon', priceUSD: 349.99, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' }
    ]
  },
  {
    id: 'asus-rog-zephyrus-g14',
    name: 'ASUS ROG Zephyrus G14 AI Gaming',
    brand: 'ASUS',
    model: 'GA403UI',
    category: 'Laptops',
    type: 'Laptop',
    description: 'A compact 14-inch gaming laptop with a dedicated GPU, high-refresh OLED display, and strong performance for gaming, AI development, and creative workloads.',
    priceUSD: 2049,
    addedOrder: 6,
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0HKS9ZF98',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Display: '14-inch OLED, 2880 × 1800, 120 Hz',
      CPU: 'AMD Ryzen 9 270',
      GPU: 'NVIDIA GeForce RTX 5060',
      Memory: '16 GB DDR5',
      Storage: '512 GB SSD',
      Battery: '73 Wh',
      Weight: '1.5 kg (3.3 lb)',
      Ports: 'USB-C, USB-A, HDMI 2.1, microSD, 3.5 mm jack'
    },
    highlights: ['High-refresh OLED display', 'Dedicated RTX 5060 GPU', 'Compact 14-inch chassis', 'Strong CPU for developer and AI workloads'],
    pros: ['High performance for its size', 'Excellent OLED display', 'Good port selection for a 14-inch laptop', 'Suitable for gaming, AI, and creative work'],
    cons: ['Fan noise under sustained load', 'Battery life shorter than ultrabooks', 'Memory is soldered'],
    bestFor: 'Gamers, AI enthusiasts, and creators who want strong performance in a 14-inch chassis and can accept higher fan noise under load.',
    notFor: 'Buyers who need all-day battery life and silent operation, or who prioritise the lightest possible ultrabook.',
    keywords: ['laptop', 'gaming', 'rog', 'asus', 'rtx', 'oled', 'ai', 'machine learning', 'creative', 'high performance'],
    offers: [
      { retailer: 'Amazon', priceUSD: 2049, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' },
      { retailer: 'Best Buy', priceUSD: 2049, availability: 'in-stock', region: 'US', lastChecked: null, dataStatus: 'sample' }
    ]
  },
  {
    id: 'apple-airtag-2',
    name: 'Apple AirTag (2nd Generation)',
    brand: 'Apple',
    model: 'MFE94LL/A',
    category: 'Smart Devices',
    type: 'Tracker',
    description:
      'A small Bluetooth tracker for keys, bags, and luggage that uses the Apple Find My network, with longer Precision Finding range and a louder speaker than the first generation.',
    priceUSD: 23,
    addedOrder: 7,
    image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0GJTFXNRX',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Network: 'Apple Find My',
      Finding: 'Precision Finding, up to 1.5x range of previous model',
      Speaker: 'Built-in, about 50% louder than previous model',
      Battery: 'Replaceable CR2032, about 1 year',
      Resistance: 'IP67 water and dust resistant',
      Compatibility: 'iPhone and iPad with latest iOS / iPadOS'
    },
    highlights: ['Find My network tracking', 'Longer Precision Finding range', 'Louder built-in speaker', 'Replaceable battery'],
    pros: ['Very easy setup with iPhone', 'Helps locate keys, bags, and luggage', 'Small and light at 11.8 g', 'Battery is user replaceable'],
    cons: ['Apple devices only, no Android support', 'No built-in keyring hole, holder sold separately', 'Precision Finding needs a compatible newer iPhone'],
    bestFor: 'iPhone owners who regularly misplace keys, bags, or luggage and want a simple way to find them.',
    notFor: 'Android users, or anyone who needs GPS live tracking over long distances without Apple devices nearby.',
    keywords: ['airtag', 'tracker', 'bluetooth', 'find my', 'apple', 'keys', 'luggage', 'smart'],
    offers: [
      { retailer: 'Amazon', priceUSD: 23, availability: 'in-stock', region: 'US', lastChecked: '2026-12-04', dataStatus: 'verified' }
    ]
  },
  {
    id: 'apple-earpods-usbc',
    name: 'Apple EarPods (USB-C)',
    brand: 'Apple',
    model: 'MTJY3AM/A',
    category: 'Headphones & Audio',
    type: 'Earphones',
    description:
      'Wired earbuds with a USB-C plug and a built-in remote and microphone. No charging, no pairing, and no battery anxiety — just plug in and listen.',
    priceUSD: 19,
    addedOrder: 8,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0DCH8VDXF',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Type: 'Wired in-ear',
      Connector: 'USB-C',
      Controls: 'Built-in remote and microphone',
      Compatibility: 'USB-C phones, tablets, and laptops',
      Battery: 'None, powered by the device'
    },
    highlights: ['No charging ever needed', 'Built-in mic and remote', 'Works with USB-C devices', 'Very low price'],
    pros: ['Zero setup, plug and play', 'Good call quality for the price', 'Never runs out of battery', 'Light and pocket friendly'],
    cons: ['Wired, so no wireless freedom', 'No noise cancellation', 'Cable can tangle in a bag'],
    bestFor: 'Students and everyday listeners who want a cheap, reliable backup pair of earbuds for calls, classes, and music.',
    notFor: 'Buyers who want wireless earbuds, active noise cancellation, or a Lightning connector for older iPhones.',
    keywords: ['earpods', 'wired', 'usb-c', 'earbuds', 'apple', 'budget', 'calls', 'mic'],
    offers: [
      { retailer: 'Amazon', priceUSD: 19, availability: 'in-stock', region: 'US', lastChecked: '2026-12-04', dataStatus: 'verified' }
    ]
  },
  {
    id: 'fire-tv-stick-hd-2026',
    name: 'Amazon Fire TV Stick HD (Newest Model)',
    brand: 'Amazon',
    model: 'B0DJGDC3BD',
    category: 'Smart Devices',
    type: 'Streaming Stick',
    description:
      'A compact streaming stick that plugs into any TV HDMI port and adds apps, free and live TV, and Alexa voice search to older or basic TVs.',
    priceUSD: 39.99,
    addedOrder: 9,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0DJGDC3BD',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Output: '1080p Full HD',
      Remote: 'Alexa Voice Remote included',
      Storage: '8 GB',
      Connectivity: 'Wi-Fi 6, HDMI',
      Power: 'Powered by the TV USB or adapter'
    },
    highlights: ['Turns any TV into a smart TV', 'Alexa voice search remote', 'Free and live TV channels', 'Very low price'],
    pros: ['Setup takes a few minutes', 'Huge app selection', 'Voice remote is easy for families', 'Small enough to travel with'],
    cons: ['Full HD only, not 4K', 'Home screen shows Amazon promotions', 'Some TVs cannot power it by USB alone'],
    bestFor: 'Anyone with an older or non-smart TV who wants streaming apps and voice search without buying a new TV.',
    notFor: '4K TV owners who want the sharpest picture — the Fire TV Stick 4K models fit better.',
    keywords: ['fire tv', 'streaming', 'stick', 'amazon', 'alexa', 'smart tv', 'hd'],
    offers: [
      { retailer: 'Amazon', priceUSD: 39.99, availability: 'in-stock', region: 'US', lastChecked: '2026-12-04', dataStatus: 'verified' }
    ]
  },
  {
    id: 'apple-airpods-pro-3',
    name: 'Apple AirPods Pro 3',
    brand: 'Apple',
    model: 'MFHP4LL/A',
    category: 'Headphones & Audio',
    type: 'Earbuds',
    description:
      'Wireless earbuds with strong active noise cancellation, heart rate sensing, Live Translation, and a USB-C MagSafe charging case.',
    priceUSD: 199,
    addedOrder: 10,
    image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0FQFB8FMG',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Chip: 'Apple H2',
      'Noise cancellation': 'Active (ANC) with Transparency',
      Battery: 'Up to 8 hours listening (ANC on), up to 24 hours with case',
      Case: 'USB-C, MagSafe and Apple Watch charger compatible',
      Resistance: 'IP57 sweat and dust resistant',
      Extras: 'Heart rate sensing, Live Translation, hearing aid feature'
    },
    highlights: ['Strongest ANC in the AirPods line', 'Heart rate sensing for workouts', 'Live Translation support', 'USB-C MagSafe case'],
    pros: ['Excellent noise cancellation for travel and offices', 'Comfortable sealed fit with five tip sizes', 'Great call and voice quality', 'Deep Apple ecosystem features'],
    cons: ['Best features need an iPhone', 'Premium price', 'No charging cable in the box'],
    bestFor: 'iPhone users, commuters, and frequent travellers who want top noise cancellation plus health and translation extras.',
    notFor: 'Android-first users, or buyers who only need a simple budget pair of earbuds.',
    keywords: ['airpods', 'pro', 'earbuds', 'anc', 'wireless', 'apple', 'noise cancelling', 'travel'],
    offers: [
      { retailer: 'Amazon', priceUSD: 199, availability: 'in-stock', region: 'US', lastChecked: '2026-12-04', dataStatus: 'verified' }
    ]
  },
  {
    id: 'amazon-echo-dot-5',
    name: 'Amazon Echo Dot (5th Gen)',
    brand: 'Amazon',
    model: 'C2N6L4',
    category: 'Smart Devices',
    type: 'Smart Speaker',
    description:
      'A compact Alexa smart speaker for music, timers, questions, and voice control of smart home devices, with a built-in temperature sensor.',
    priceUSD: 79.99,
    addedOrder: 11,
    image: 'https://images.unsplash.com/photo-1512446816042-444d641267d4?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B09B8V1LZ3',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Speaker: '1.73-inch front-firing',
      Assistant: 'Alexa built in',
      Sensors: 'Temperature sensor, tap gestures',
      Connectivity: 'Wi-Fi, Bluetooth, Matter support',
      Extras: 'Can extend eero Wi-Fi coverage'
    },
    highlights: ['Alexa voice control', 'Smart home hub features', 'Built-in temperature sensor', 'Compact ball design'],
    pros: ['Easy smart home starting point', 'Good sound for its size', 'Routines for lights and plugs', 'Mic off button for privacy'],
    cons: ['Sound is small-room sized only', 'Needs Wi-Fi and an Amazon account', 'Best value when bought on sale'],
    bestFor: 'Bedrooms, kitchens, and offices that want voice control for music, timers, and smart lights.',
    notFor: 'Buyers who want room-filling party sound or a fully offline speaker.',
    keywords: ['echo', 'dot', 'alexa', 'smart speaker', 'amazon', 'smart home', 'voice'],
    offers: [
      { retailer: 'Amazon', priceUSD: 79.99, availability: 'in-stock', region: 'US', lastChecked: '2026-12-04', dataStatus: 'verified' }
    ]
  },
  {
    id: 'beats-solo-4',
    name: 'Beats Solo 4',
    brand: 'Beats',
    model: 'MUW23LL/A',
    category: 'Headphones & Audio',
    type: 'Headphones',
    description:
      'On-ear wireless headphones with up to 50 hours of battery life, personalised spatial audio, and USB-C lossless wired listening.',
    priceUSD: 99,
    addedOrder: 12,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0CZPLV566',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Type: 'On-ear, wireless',
      Battery: 'Up to 50 hours, 10 min charge = 5 hours',
      Audio: 'Spatial audio with dynamic head tracking',
      Wired: 'USB-C lossless audio and 3.5 mm',
      Weight: '217 g',
      Connectivity: 'Bluetooth 5.4, Class 1'
    },
    highlights: ['50-hour battery life', 'Works fully with iPhone and Android', 'USB-C lossless wired mode', 'Fast Fuel quick charging'],
    pros: ['Battery lasts for weeks of commuting', 'One-tap pairing on iOS and Android', 'Folds flat with a carry case', 'Strong bass-forward sound'],
    cons: ['No active noise cancellation', 'On-ear fit can press during long sessions', 'Plastic build at this price'],
    bestFor: 'Commuters and students who want very long battery life and easy pairing on both iPhone and Android.',
    notFor: 'Buyers who need active noise cancellation for flights or open offices.',
    keywords: ['beats', 'solo 4', 'headphones', 'on-ear', 'wireless', 'battery', 'android', 'iphone'],
    offers: [
      { retailer: 'Amazon', priceUSD: 99, availability: 'in-stock', region: 'US', lastChecked: '2026-12-04', dataStatus: 'verified' }
    ]
  },
  {
    id: 'apple-ipad-a16',
    name: 'Apple iPad 11-inch (A16)',
    brand: 'Apple',
    model: 'MD3Y4LL/A',
    category: 'Smart Devices',
    type: 'Tablet',
    description:
      'The everyday iPad with an 11-inch Liquid Retina display, A16 chip, 128 GB storage, Touch ID, and all-day battery life for study, streaming, and light work.',
    priceUSD: 379,
    addedOrder: 13,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&q=80&auto=format&fit=crop',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0DZ77D5HL',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Display: '11-inch Liquid Retina, 2360 x 1640',
      Chip: 'Apple A16',
      Storage: '128 GB',
      Cameras: '12 MP front (landscape) and 12 MP rear',
      Security: 'Touch ID in top button',
      Port: 'USB-C',
      Wireless: 'Wi-Fi 6, Bluetooth 5.3'
    },
    highlights: ['Fast A16 chip', '128 GB base storage', 'Landscape front camera for calls', 'USB-C charging'],
    pros: ['Great for classes, notes, and streaming', 'Long software support from Apple', 'Works with Apple Pencil (USB-C) and Magic Keyboard Folio', 'All-day battery life'],
    cons: ['Display is not laminated and has no anti-reflective coating', 'No Apple Intelligence support', 'Accessories are sold separately'],
    bestFor: 'Students and families who want one reliable tablet for study, video calls, streaming, and everyday apps.',
    notFor: 'Buyers who need Apple Intelligence, a ProMotion display, or desktop-class multitasking.',
    keywords: ['ipad', 'tablet', 'a16', 'apple', 'student', '128gb', 'wifi', 'study'],
    offers: [
      { retailer: 'Amazon', priceUSD: 379, availability: 'in-stock', region: 'US', lastChecked: '2026-12-04', dataStatus: 'verified' }
    ]
  },
  {
    id: 'kasa-smart-plug-ep10',
    name: 'Kasa Smart Plug Mini EP10',
    brand: 'Kasa Smart',
    model: 'EP10',
    category: 'Smart Devices',
    type: 'Smart Plug',
    description:
      'A tiny Wi-Fi smart plug that puts a desk lamp, fan or holiday lights on a schedule, timer or voice control, with no hub needed. One of the cheapest ways to make a student desk or room feel smart.',
    priceUSD: 10,
    addedOrder: 14,
    image: 'images/kasa-smart-plug-ep10.webp',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B091699Z3W',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      'Max load': '15A / 1800W',
      WiFi: '2.4 GHz only',
      'Voice control': 'Alexa and Google Home',
      Hub: 'None required',
      Certification: 'UL certified'
    },
    highlights: ['Schedules and timers in the Kasa app', 'Voice control with Alexa or Google Home', 'Compact mini design', 'No hub required'],
    pros: ['Very cheap first smart-home step', 'Makes any lamp or fan schedulable', 'Simple app setup', 'Does not block the second outlet'],
    cons: ['2.4 GHz Wi-Fi only, will not join a 5 GHz network', 'No energy monitoring', 'No Matter or HomeKit support'],
    bestFor: 'Students and renters who want a desk lamp, fan or holiday lights on a schedule or voice control without buying smart bulbs.',
    notFor: 'Anyone who needs energy monitoring, Matter/HomeKit support, or only has a 5 GHz Wi-Fi network.',
    keywords: ['kasa', 'smart plug', 'ep10', 'wifi', 'alexa', 'google home', 'lamp', 'timer', 'smart home', 'budget'],
    offers: [
      { retailer: 'Amazon', priceUSD: 10, availability: 'in-stock', region: 'US', lastChecked: '2026-12-23', dataStatus: 'reference' }
    ]
  },
  {
    id: 'life360-tile-mate-2024',
    name: 'Life360 Tile Mate (2024)',
    brand: 'Life360',
    model: 'Tile Mate (2024)',
    category: 'Smart Devices',
    type: 'Bluetooth Tracker',
    description:
      'A small square Bluetooth tracker for keys, bags and luggage that works with both iPhone and Android through the Life360 app, rings loudly, and can ring your phone back. The Android-friendly alternative to an AirTag for students who lose keys.',
    priceUSD: 15,
    addedOrder: 15,
    image: 'images/life360-tile-mate-2024.webp',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0D63657GY',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Range: 'Up to 350 ft Bluetooth',
      Ring: '100 dB',
      Battery: 'Up to 3 years, sealed',
      Compatibility: 'iOS and Android (Life360 app)',
      Waterproof: 'IP68'
    },
    highlights: ['Works with iPhone and Android', 'Rings your phone even on silent', 'Keyring hole built in, no holder needed', 'No charging for up to 3 years'],
    pros: ['Cheap first tracker for keys and bags', 'Not locked to one phone brand', 'Loud ring is easy to hear in a room'],
    cons: ['Sealed battery — the whole unit is replaced after about 3 years', 'Bluetooth range only, no GPS or Precision Finding like AirTag', 'Some features need a Life360 plan'],
    bestFor: 'Students and Android users who lose keys, bags or remotes and want a cheap tracker that is not tied to Apple.',
    notFor: 'iPhone users who want Precision Finding directions, or anyone needing live GPS tracking.',
    keywords: ['tile', 'tile mate', 'life360', 'tracker', 'key finder', 'bluetooth tracker', 'android', 'airtag alternative', 'keys', 'bag', 'budget'],
    offers: [
      { retailer: 'Amazon', priceUSD: 15, availability: 'in-stock', region: 'US', lastChecked: '2026-12-24', dataStatus: 'reference' }
    ]
  },
  {
    id: 'anker-20w-usbc-charger',
    name: 'Anker 20W USB-C Charger Block with Cable',
    brand: 'Anker',
    model: 'A2637',
    category: 'Smart Devices',
    type: 'USB-C Wall Charger',
    description:
      'A compact 20W USB-C wall charger with PowerIQ 3.0 fast charging for phones and tablets, sold as one charger with one cable in the listed bundle. A cheap spare for a student desk, hostel or bag so your main charger can stay plugged in.',
    priceUSD: 17,
    addedOrder: 16,
    image: 'images/anker-20w-usbc-charger.webp',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0CDL3QHS5',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Output: '20W max (5V/3A, 9V/2.22A)',
      Ports: '1 x USB-C',
      Cable: '1 cable included in listed bundle',
      Size: '29.5 x 29.5 x 30 mm',
      Input: '100-240V'
    },
    highlights: ['Fast-charges phones over USB-C', 'Cable included in the listed bundle', 'Tiny cube for desk or bag', 'Works with iPhone, Galaxy, Pixel and iPad'],
    pros: ['Cheap everyday spare charger', 'Trusted charging brand', 'No separate cable purchase needed in this bundle'],
    cons: ['One port only — no spare port for earbuds', '20W will not fast-charge a laptop', 'Prongs do not fold flat'],
    bestFor: 'Students who want a cheap, reliable spare USB-C fast charger for a desk, hostel or travel bag.',
    notFor: 'Anyone needing to charge a laptop or two devices at once — look at a 65W GaN charger instead.',
    keywords: ['anker', 'charger', 'usb c charger', '20w', 'fast charger', 'wall charger', 'charging block', 'phone charger', 'budget', 'student'],
    offers: [
      { retailer: 'Amazon', priceUSD: 17, availability: 'in-stock', region: 'US', lastChecked: '2026-12-28', dataStatus: 'reference' }
    ]
  },
  {
    id: 'logitech-m240-silent-bluetooth-mouse',
    name: 'Logitech M240 Silent Bluetooth Mouse',
    brand: 'Logitech',
    model: 'M240 Silent (Off White, 910-007116)',
    category: 'Keyboards & Mice',
    type: 'Bluetooth Mouse',
    description:
      'A compact silent Bluetooth mouse for students and remote workers: quiet clicks for shared rooms and libraries, no USB receiver to lose, and battery life measured in months, not days. A cheap first upgrade from a laptop touchpad for a 2027 desk reset.',
    priceUSD: 15,
    addedOrder: 17,
    image: 'images/logitech-m240-silent-mouse.webp',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0BXNQK9CM',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Connection: 'Bluetooth Low Energy, 10 m range, single device',
      Clicks: 'SilentTouch, about 90% less click noise (Logitech)',
      Battery: '1 x AA included, up to 18 months',
      Buttons: '3',
      Compatibility: 'Windows, macOS, ChromeOS, Linux, iPadOS, Android'
    },
    highlights: ['Silent clicks for library and shared rooms', 'Bluetooth only — no receiver to lose, frees a USB port', 'Up to 18-month battery life', 'Compact ambidextrous shape for either hand'],
    pros: ['Cheap, quiet everyday mouse', 'Long battery life, no charging cable', 'Works across laptop, tablet and Chromebook'],
    cons: ['Compact size can cramp large hands', 'Single device only — no multi-device switching', 'Bluetooth only, no USB receiver in the box; scroll wheel has no free-spin mode'],
    bestFor: 'Students and remote workers who want a quiet, cheap Bluetooth mouse for study, classes and calls without giving up a USB port.',
    notFor: 'Large hands wanting a full-size ergonomic mouse, gamers, or anyone switching between two computers all day.',
    keywords: ['logitech', 'm240', 'silent mouse', 'bluetooth mouse', 'quiet mouse', 'student', 'budget', 'wireless mouse', 'library'],
    offers: [
      { retailer: 'Amazon', priceUSD: 15, availability: 'in-stock', region: 'US', lastChecked: '2026-12-30', dataStatus: 'reference' }
    ]
  },
  {
    id: 'amazon-echo-spot-2024',
    name: 'Amazon Echo Spot (2024)',
    brand: 'Amazon',
    model: 'Echo Spot 2024 release (Black)',
    category: 'Smart Devices',
    type: 'Smart Alarm Clock',
    description:
      'A compact smart alarm clock with a small colour touchscreen and Alexa built in: gentle wake-up routines, weather and timers at a glance, and voice control for compatible lights and plugs on a student or remote-work desk.',
    priceUSD: 45,
    addedOrder: 18,
    image: 'images/amazon-echo-spot-2024.webp',
    imageNote: 'Representative image — not the official product photo.',
    amazonAsin: 'B0BFC7WQ6R',
    amazonUrl: null,
    aliExpressUrl: null,
    specs: {
      Display: '2.83-inch touch screen, 240 x 320, customisable clock faces',
      Speaker: '1.73-inch front-firing full-range speaker',
      Assistant: 'Alexa built in, designed for Alexa+',
      Connectivity: 'Dual-band Wi-Fi, Bluetooth, Matter controller over Wi-Fi',
      Camera: 'None — no video calls or video streaming'
    },
    highlights: ['Smart alarm clock with colour display', 'Gentle wake-up routines with music and light', 'Voice control for compatible smart lights and plugs', 'Mic-off button, no camera for privacy'],
    pros: ['Clock, weather and timers visible without picking up your phone', 'Small footprint for a desk or nightstand', 'No camera, so it suits a bedroom or hostel room'],
    cons: ['No camera, so no video calls or video streaming', 'Small screen is for glances, not apps or browsing', 'Needs Wi-Fi and an Amazon account; best value on sale'],
    bestFor: 'Students and remote workers who want a desk or bedside clock that also handles alarms, timers and voice control.',
    notFor: 'Anyone wanting video calls, streaming video, or a full smart display.',
    keywords: ['echo', 'spot', 'alexa', 'smart alarm clock', 'desk clock', 'amazon', 'smart home', 'student', 'wake up'],
    offers: [
      { retailer: 'Amazon', priceUSD: 45, availability: 'in-stock', region: 'US', lastChecked: '2027-01-01', dataStatus: 'reference' }
    ]
  }
];

/* --------------------------------------------------------------------------
   3. AI tools directory
   -------------------------------------------------------------------------- */
const AI_TOOLS = [
  { id: 'chatgpt', name: 'ChatGPT', category: 'AI Chatbots', description: 'Conversational AI assistant for writing, brainstorming, coding help, and general Q&A.', website: 'https://chat.openai.com', pricing: 'Freemium', freePlan: true, features: ['Chat interface', 'File uploads', 'Custom GPTs'], affiliateStatus: 'none', affiliateUrl: null, icon: 'message-circle' },
  { id: 'claude', name: 'Claude', category: 'AI Chatbots', description: 'Conversational AI assistant focused on long-context reasoning, writing, and document analysis.', website: 'https://claude.ai', pricing: 'Freemium', freePlan: true, features: ['Long context', 'Document analysis', 'Projects'], affiliateStatus: 'none', affiliateUrl: null, icon: 'message-circle' },
  { id: 'gemini', name: 'Gemini', category: 'AI Chatbots', description: 'Google\u2019s multimodal AI assistant integrated across Google services and available standalone.', website: 'https://gemini.google.com', pricing: 'Freemium', freePlan: true, features: ['Multimodal input', 'Google integration', 'Long context'], affiliateStatus: 'none', affiliateUrl: null, icon: 'message-circle' },
  { id: 'copilot', name: 'GitHub Copilot', category: 'AI Coding', description: 'AI pair programmer that suggests code completions and chat-based answers inside your IDE.', website: 'https://github.com/features/copilot', pricing: 'Paid', freePlan: true, features: ['IDE completions', 'Copilot Chat', 'Multi-language support'], affiliateStatus: 'none', affiliateUrl: null, icon: 'code-2' },
  { id: 'cursor', name: 'Cursor', category: 'AI Coding', description: 'AI-first code editor with codebase awareness, inline edits, and chat built into the editor.', website: 'https://cursor.com', pricing: 'Freemium', freePlan: true, features: ['Codebase chat', 'Inline edits', 'Agent mode'], affiliateStatus: 'none', affiliateUrl: null, icon: 'code-2' },
  { id: 'midjourney', name: 'Midjourney', category: 'AI Image Generation', description: 'AI image generation service known for its distinctive visual style and Discord-based workflow.', website: 'https://www.midjourney.com', pricing: 'Paid', freePlan: false, features: ['Image generation', 'Style references', 'Upscaling'], affiliateStatus: 'none', affiliateUrl: null, icon: 'image' },
  { id: 'runway', name: 'Runway', category: 'AI Video Generation', description: 'AI video generation and editing platform for short clips, motion, and visual effects.', website: 'https://runwayml.com', pricing: 'Freemium', freePlan: true, features: ['Text-to-video', 'Image-to-video', 'Inpainting'], affiliateStatus: 'none', affiliateUrl: null, icon: 'video' },
  { id: 'grammarly', name: 'Grammarly', category: 'AI Writing', description: 'AI writing assistant for grammar, clarity, tone, and style across documents and apps.', website: 'https://www.grammarly.com', pricing: 'Freemium', freePlan: true, features: ['Grammar checking', 'Tone suggestions', 'Browser extension'], affiliateStatus: 'none', affiliateUrl: null, icon: 'pen-tool' },
  { id: 'perplexity', name: 'Perplexity', category: 'AI Research', description: 'AI research assistant that answers questions with citations and live web sources.', website: 'https://www.perplexity.ai', pricing: 'Freemium', freePlan: true, features: ['Cited answers', 'Web search', 'Follow-up questions'], affiliateStatus: 'none', affiliateUrl: null, icon: 'search' },
  { id: 'zapier', name: 'Zapier', category: 'AI Automation', description: 'No-code automation platform that connects thousands of apps with AI-assisted workflow steps.', website: 'https://zapier.com', pricing: 'Freemium', freePlan: true, features: ['Workflow automation', 'AI steps', 'App integrations'], affiliateStatus: 'none', affiliateUrl: null, icon: 'workflow' },
  { id: 'elevenlabs', name: 'ElevenLabs', category: 'AI Voice & Audio', description: 'AI voice platform for lifelike text-to-speech, voice cloning, dubbing, and audiobooks in 90+ languages.', website: 'https://elevenlabs.io', pricing: 'Freemium', freePlan: true, features: ['Text-to-speech', 'Voice cloning', 'AI dubbing'], affiliateStatus: 'verified', affiliateUrl: 'https://try.elevenlabs.io/mtzn3oldtgoq', icon: 'mic' }
];

/* --------------------------------------------------------------------------
   4. Guides
   -------------------------------------------------------------------------- */
const GUIDES = {
  'cs-laptop-specs': {
    title: 'Best Laptop Specifications for Computer Science Students',
    tag: 'Laptops', readTime: '7 min read',
    body: `
      <p>Computer science coursework mixes writing, IDEs, compilation, virtual machines, and increasingly AI tooling. The right laptop is not the one with the highest benchmark score — it is the one that fits the way you actually work.</p>
      <h3>CPU</h3>
      <p>A modern mid-to-high range CPU is enough for most coursework. Apple M-series, AMD Ryzen 5/7, and Intel Core i5/i7 chips from the last two generations handle compilers, containers, and IDEs comfortably.</p>
      <h3>RAM</h3>
      <p>16 GB is the practical minimum for CS work in 2024+. Choose 32 GB if you plan to run large local models, multiple VMs, or heavy data processing.</p>
      <h3>Storage</h3>
      <p>512 GB NVMe SSD is a reasonable floor. 1 TB is more comfortable if you will install multiple IDEs, datasets, and game engines.</p>
      <h3>Display</h3>
      <p>A 14-inch to 16-inch display with at least 1920×1200 resolution works well for coding.</p>
      <h3>Battery and portability</h3>
      <p>Aim for under 1.6 kg and at least 8–10 hours of mixed-use battery life.</p>
      <h3>What you can save on</h3>
      <ul><li>Dedicated GPU — not needed for most coursework.</li><li>High refresh rate — nice to have, not essential.</li><li>Premium build materials — prioritise reliability over materials.</li></ul>
    `
  },
  'how-much-ram': {
    title: 'How Much RAM Do You Actually Need?',
    tag: 'Components', readTime: '6 min read',
    body: `
      <p>RAM is one of the most commonly over-specified parts of a computer.</p>
      <h3>8 GB</h3><p>Enough for basic browsing, email, video calls, and light document work.</p>
      <h3>16 GB</h3><p>The practical sweet spot for most users.</p>
      <h3>32 GB</h3><p>Useful for programming with containers, virtual machines, video editing, and AI tools.</p>
      <h3>64 GB and above</h3><p>For large datasets, local LLMs, heavy video/3D work.</p>
      <h3>Practical advice</h3>
      <ul><li>If you are buying a laptop, choose 16 GB unless you know you need more.</li><li>If RAM is soldered, buy one tier above what you think you need.</li><li>If RAM is upgradeable, buy less now and upgrade later.</li></ul>
    `
  },
  'ssd-vs-hdd': {
    title: 'SSD vs HDD: What Should You Choose?',
    tag: 'Storage', readTime: '5 min read',
    body: `
      <p>SSDs and HDDs both store data, but they serve different roles.</p>
      <h3>Speed</h3><p>NVMe SSDs deliver several gigabytes per second. HDDs peak around 150–200 MB/s.</p>
      <h3>Durability and noise</h3><p>SSDs have no moving parts. HDDs have spinning platters and moving heads.</p>
      <h3>Cost per gigabyte</h3><p>HDDs remain cheaper per terabyte. For active work, SSDs are almost always worth the premium.</p>
      <h3>Practical recommendation</h3>
      <ul><li>Use an NVMe SSD for the operating system and applications.</li><li>Use a second SSD for active projects.</li><li>Use an HDD (internal or external) only for archival or large media files.</li></ul>
    `
  },
  'laptop-for-programming': {
    title: 'How to Choose a Laptop for Programming',
    tag: 'Laptops', readTime: '8 min read',
    body: `
      <p>Programming laptops are not defined by benchmarks alone.</p>
      <h3>Keyboard</h3><p>You will type on this laptop more than anything else. Look for decent key travel and a layout that matches your workflow.</p>
      <h3>Display</h3><p>14-inch to 16-inch, at least 1920×1200 resolution.</p>
      <h3>Thermals and fan noise</h3><p>Look at reviews that measure sustained performance, not just peak benchmarks.</p>
      <h3>Ports</h3><p>At least one USB-C, one USB-A, and a headphone jack.</p>
      <h3>Battery life</h3><p>Aim for at least 8 hours of mixed-use battery life.</p>
      <h3>Memory and storage</h3><p>16 GB RAM and a 512 GB NVMe SSD are a reasonable baseline.</p>
    `
  },
  'budget-desk-setup': {
    title: 'Best Budget Desk Setup for Students',
    tag: 'Desk Setup', readTime: '6 min read',
    body: `
      <p>A comfortable study desk does not require premium gear.</p>
      <h3>Priority order</h3>
      <ol><li>An adjustable chair with decent lumbar support.</li><li>A monitor at a comfortable height and distance.</li><li>A reliable keyboard and mouse.</li><li>Task lighting.</li><li>Desk organisation and cable management.</li></ol>
      <h3>Budget tips</h3>
      <ul><li>Buy a used or refurbished monitor with a height-adjustable stand.</li><li>Prefer a wired mechanical keyboard if you do not need wireless.</li><li>A desk lamp with warm and cool modes reduces eye strain at night.</li></ul>
    `
  },
  'monitor-for-productivity': {
    title: 'How to Choose a Monitor for Productivity',
    tag: 'Monitors', readTime: '7 min read',
    body: `
      <p>For productivity, monitor choice comes down to resolution, panel quality, ergonomics, and connectivity.</p>
      <h3>Resolution and size</h3><p>27-inch 1440p is the practical minimum. 27-inch 4K is sharper and better for coding.</p>
      <h3>Panel type</h3><p>IPS panels offer the best balance of colour accuracy and viewing angles.</p>
      <h3>Ergonomics</h3><p>A height-adjustable stand is worth paying for.</p>
      <h3>Connectivity</h3><p>USB-C with power delivery can replace your laptop charger.</p>
    `
  },
  'pc-components-beginner': {
    title: 'Beginner\u2019s Guide to PC Components',
    tag: 'PC Building', readTime: '9 min read',
    body: `
      <p>A desktop PC is built from a small number of core components.</p>
      <h3>CPU</h3><p>The processor handles general computation. Match it to your workload.</p>
      <h3>GPU</h3><p>The graphics card handles rendering and increasingly AI workloads.</p>
      <h3>Motherboard</h3><p>Determine the CPU socket, memory type, and expansion slots.</p>
      <h3>RAM</h3><p>16 GB is enough for most workloads; 32 GB for programming and creative work.</p>
      <h3>Storage</h3><p>NVMe SSD for the operating system and applications.</p>
      <h3>Power supply</h3><p>Choose a reliable 80+ Bronze or Gold unit from a reputable brand.</p>
      <h3>Cooling</h3><p>Air cooling is enough for most CPUs.</p>
      <h3>Case</h3><p>Choose based on airflow, noise, and space, not just appearance.</p>
    `
  },
  'choosing-ai-tools': {
    title: 'Choosing the Right AI Tools for Your Workflow',
    tag: 'AI Tools', readTime: '6 min read',
    body: `
      <p>AI tools vary widely in capability, pricing, and data handling.</p>
      <h3>Task fit</h3><p>Start with a specific task — writing, coding, image generation, summarisation.</p>
      <h3>Data handling</h3><p>Check the terms for training on your data, retention, and enterprise options.</p>
      <h3>Pricing model</h3><p>Free tiers are useful for evaluation but often limit context, speed, or features.</p>
      <h3>Lock-in</h3><p>Favour tools that let you export your data and use standard formats.</p>
      <h3>Practical evaluation checklist</h3>
      <ul><li>Does the tool clearly help with a specific task you perform weekly?</li><li>Can you leave the tool without losing critical data?</li><li>Is the pricing model predictable at your usage level?</li><li>Does the vendor publish clear data handling policies?</li></ul>
    `
  }
};

/* --------------------------------------------------------------------------
   5. Bundles
   -------------------------------------------------------------------------- */
const BUNDLES = [
  { id: 'cs-student-starter-kit', title: 'CS Student Starter Kit', tag: 'Student', description: 'Affordable essentials for a computer science student: a tablet for notes and reading, wired earbuds for lectures, and a tracker so your bag never gets lost.', targetUser: 'CS students', productIds: ['apple-ipad-a16', 'apple-earpods-usbc', 'apple-airtag-2'] },
  { id: 'remote-developer-desk-setup', title: 'Remote Developer Desk Setup', tag: 'Remote Work', description: 'A focused desk for remote development: a colour-accurate 4K monitor, a mechanical keyboard, and an ergonomic mouse for long coding sessions.', targetUser: 'Remote developers', productIds: ['dell-ultrasharp-u2723qe', 'keychron-k8-pro', 'logitech-mx-master-4'] },
  { id: 'student-essentials', title: 'Student Essentials Setup', tag: 'Student', description: 'A practical starting point for coursework and note-taking, built around a portable laptop and reliable input devices.', targetUser: 'University and college students', productIds: ['macbook-air-m5', 'keychron-k8-pro', 'logitech-mx-master-4'] },
  { id: 'beginner-programmer', title: 'Beginner Programmer Setup', tag: 'Programming', description: 'Comfortable gear for learning to code, with a quiet laptop, responsive keyboard, and a mouse that supports long sessions.', targetUser: 'Beginner developers and CS students', productIds: ['macbook-air-m5', 'keychron-k8-pro', 'logitech-mx-master-4'] },
  { id: 'ai-developer', title: 'AI Developer Setup', tag: 'AI', description: 'A performance-focused setup for local AI experiments, model training, and demanding developer workflows.', targetUser: 'AI engineers and ML practitioners', productIds: ['asus-rog-zephyrus-g14', 'dell-ultrasharp-u2723qe', 'keychron-k8-pro'] },
  { id: 'professional-workstation', title: 'Professional Workstation', tag: 'Professional', description: 'A sharp, colour-accurate display, a quiet laptop, and input gear suitable for professional work sessions.', targetUser: 'Professionals and office workers', productIds: ['dell-ultrasharp-u2723qe', 'macbook-air-m5', 'logitech-mx-master-4'] },
  { id: 'gaming-setup', title: 'Gaming Setup', tag: 'Gaming', description: 'A gaming laptop with a dedicated GPU and high-refresh OLED display, paired with a noise-cancelling headset for focused play.', targetUser: 'Gamers and creative gamers', productIds: ['asus-rog-zephyrus-g14', 'sony-wh1000xm5'] },
  { id: 'content-creator', title: 'Content Creator Setup', tag: 'Creator', description: 'A high-performance laptop, a colour-accurate 4K display, and comfortable audio gear for editing and streaming.', targetUser: 'Video editors, streamers, and creators', productIds: ['asus-rog-zephyrus-g14', 'dell-ultrasharp-u2723qe', 'sony-wh1000xm5'] },
  { id: 'minimal-desk', title: 'Minimal Desk Setup', tag: 'Minimal', description: 'A focused desk: one laptop, one quality display, one comfortable mouse, one pair of headphones. Fewer distractions, better work.', targetUser: 'Remote workers and students', productIds: ['macbook-air-m5', 'dell-ultrasharp-u2723qe', 'logitech-mx-master-4', 'sony-wh1000xm5'] },
  { id: 'budget-home-office', title: 'Budget Home Office Setup', tag: 'Budget', description: 'A small-footprint, lower-cost setup that still prioritises ergonomics and reliable performance.', targetUser: 'Remote workers on a budget', productIds: ['keychron-k8-pro', 'logitech-mx-master-4', 'sony-wh1000xm5'] }
];

/* --------------------------------------------------------------------------
   6. Application state
   -------------------------------------------------------------------------- */
const state = {
  currency: 'USD',
  wishlist: [],
  compare: [],
  filters: { category: 'all', brand: 'all', priceMin: '', priceMax: '', retailer: 'all', availability: 'all', type: 'all', search: '', sort: 'name' },
  aiFilters: { category: 'all', pricing: 'all' }
};

/* --------------------------------------------------------------------------
   7. Utilities
   -------------------------------------------------------------------------- */
function $(selector, root = document) { return root.querySelector(selector); }
function $$(selector, root = document) { return Array.from(root.querySelectorAll(selector)); }

function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function formatPrice(usdAmount, currency = state.currency) {
  if (usdAmount === null || usdAmount === undefined || isNaN(usdAmount)) return '—';
  const rate = CURRENCY_RATES[currency] || 1;
  const converted = usdAmount * rate;
  const symbol = CURRENCY_SYMBOLS[currency] || '$';
  if (currency === 'PKR') return symbol + Math.round(converted).toLocaleString('en-US');
  return symbol + converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function priceBadge(product) {
  const best = getBestOffer(product);
  if (!best) return { label: '', cls: '' };
  if (best.dataStatus === 'verified') {
    return { label: 'Price changes often', cls: 'data-badge--verified' };
  }
  return { label: 'Price changes often', cls: 'data-badge--sample' };
}

function getProductById(id) { return PRODUCTS.find((p) => p.id === id) || null; }

function getBestOffer(product) {
  if (!product.offers || product.offers.length === 0) return null;
  return product.offers.reduce((best, offer) => offer.priceUSD < best.priceUSD ? offer : best);
}

/* --------------------------------------------------------------------------
   7b. Affiliate validation and URL builders
   -------------------------------------------------------------------------- */
function isValidAsin(asin) {
  if (!asin || typeof asin !== 'string') return false;
  return /^[A-Z0-9]{9,10}$/.test(asin.trim()); 
}

function isValidAmazonUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const u = new URL(url);
    const host = u.hostname.toLowerCase();
    const validHost =
      host === 'amazon.com' || host.endsWith('.amazon.com') ||
      host === 'amazon.co.uk' || host.endsWith('.amazon.co.uk') ||
      host === 'amazon.ca' || host.endsWith('.amazon.ca') ||
      host === 'amazon.de' || host.endsWith('.amazon.de') ||
      host === 'amazon.fr' || host.endsWith('.amazon.fr') ||
      host === 'amazon.it' || host.endsWith('.amazon.it') ||
      host === 'amazon.es' || host.endsWith('.amazon.es') ||
      host === 'amazon.co.jp' || host.endsWith('.amazon.co.jp');
    if (!validHost) return false;
    if (!u.searchParams.get('tag')) return false;
    return true;
  } catch (err) { return false; }
}

function buildAmazonUrl(product) {
  if (!AFFILIATE_CONFIG.amazon.enabled) return null;
  const tag = AFFILIATE_CONFIG.amazon.tag;
  if (!tag || tag === 'YOUR_ASSOCIATE_TAG_HERE') return null;

  if (product.amazonUrl) {
    if (isValidAmazonUrl(product.amazonUrl) && product.amazonUrl.indexOf(tag) !== -1) {
      return product.amazonUrl;
    }
    return null;
  }

  if (product.amazonAsin && isValidAsin(product.amazonAsin)) {
    const region = AFFILIATE_CONFIG.amazon.region || 'www.amazon.com';
    return 'https://' + region + '/dp/' + encodeURIComponent(product.amazonAsin) + '?tag=' + encodeURIComponent(tag);
  }

  return null;
}

function buildAliExpressUrl(product) {
  if (!AFFILIATE_CONFIG.aliExpress.enabled) return null;
  const trackingId = AFFILIATE_CONFIG.aliExpress.trackingId;
  if (!trackingId || trackingId === 'YOUR_ALIEXPRESS_TRACKING_ID_HERE') return null;
  if (!product.aliExpressUrl || typeof product.aliExpressUrl !== 'string') return null;
  try {
    const u = new URL(product.aliExpressUrl);
    const host = u.hostname.toLowerCase();
    if (!host.endsWith('aliexpress.com') && !host.endsWith('aliexpress.us')) return null;
    return product.aliExpressUrl;
  } catch (err) { return null; }
}

function buildPurchaseButtonsHTML(product, includeComingSoon) {
  const amazonUrl = buildAmazonUrl(product);
  const aliUrl = buildAliExpressUrl(product);
  let html = '';

  if (amazonUrl) {
    html += '<a href="' + escapeHtml(amazonUrl) + '" class="btn btn-amazon btn-block" target="_blank" rel="sponsored noopener noreferrer" data-retailer="Amazon" data-item-name="' + escapeHtml(product.name) + '" data-product-id="' + escapeHtml(product.id) + '" aria-label="Buy ' + escapeHtml(product.name) + ' on Amazon (opens in new tab)">' +
      '<i data-lucide="shopping-cart" aria-hidden="true"></i> Check Latest Price on Amazon</a>';
  }

  if (aliUrl) {
    html += '<a href="' + escapeHtml(aliUrl) + '" class="btn btn-aliexpress btn-block" target="_blank" rel="sponsored noopener noreferrer" data-retailer="AliExpress" data-item-name="' + escapeHtml(product.name) + '" data-product-id="' + escapeHtml(product.id) + '" aria-label="Buy ' + escapeHtml(product.name) + ' on AliExpress (opens in new tab)">' +
      '<i data-lucide="shopping-cart" aria-hidden="true"></i> Check Latest Price on AliExpress</a>';
  }

  if (!html && includeComingSoon) {
    html = '<button type="button" class="btn btn-coming-soon btn-block" disabled aria-label="Retailer links coming soon for ' + escapeHtml(product.name) + '">' +
      '<i data-lucide="clock" aria-hidden="true"></i> Retailer links coming soon</button>';
  }

  return html;
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

let toastTimer = null;
function showToast(message, variant = 'default') {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = 'toast';
  if (variant === 'success') toast.classList.add('toast--success');
  else if (variant === 'error') toast.classList.add('toast--error');
  else if (variant === 'warning') toast.classList.add('toast--warning');
  void toast.offsetWidth;
  toast.classList.add('is-visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.classList.remove('is-visible'); }, 2600);
}

/* --------------------------------------------------------------------------
   8. localStorage helpers
   -------------------------------------------------------------------------- */
function loadState() {
  try {
    const wl = localStorage.getItem(STORAGE_KEYS.wishlist);
    if (wl) { const parsed = JSON.parse(wl); if (Array.isArray(parsed)) state.wishlist = parsed.filter((id) => getProductById(id) || getAliWishlistItem(id)); }
  } catch (err) { state.wishlist = []; }
  try {
    const cmp = localStorage.getItem(STORAGE_KEYS.compare);
    if (cmp) { const parsed = JSON.parse(cmp); if (Array.isArray(parsed)) state.compare = parsed.filter((id) => getProductById(id)).slice(0, MAX_COMPARE); }
  } catch (err) { state.compare = []; }
  try {
    const cur = localStorage.getItem(STORAGE_KEYS.currency);
    if (cur && CURRENCY_RATES[cur]) state.currency = cur;
  } catch (err) { state.currency = 'USD'; }
}

function saveWishlist() { try { localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist)); } catch (err) {} }
function saveCompare() { try { localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(state.compare)); } catch (err) {} }
function saveCurrency() { try { localStorage.setItem(STORAGE_KEYS.currency, state.currency); } catch (err) {} }

/* --------------------------------------------------------------------------
   9. Filtering and sorting
   -------------------------------------------------------------------------- */
/* Search matching: ignore case, spaces and punctuation so "air pods",
   "air-pods" and "airpods" all match "AirPods"; every query word must
   match (token matching), with common aliases for product types. */
const SEARCH_ALIASES = {
  airpods: ['airpods','earbuds'], airpod: ['airpods','earbuds'],
  earbuds: ['earbuds', 'airpods', 'earpods'], earbud: ['earbuds', 'airpods', 'earpods'],
  earpods: ['earpods', 'earbuds'], earpod: ['earpods', 'earbuds'],
  pendrive: ['pendrive', 'flashdrive', 'usbdrive'], pendrives: ['pendrive', 'flashdrive', 'usbdrive'],
  flashdrive: ['flashdrive', 'pendrive', 'usbdrive'],
  charger: ['charger', 'charging', 'poweradapter'], chargers: ['charger', 'charging'],
  headphones: ['headphones', 'headset'], headphone: ['headphones', 'headset'],
  mouse: ['mouse', 'mice'], mice: ['mice', 'mouse'],
  speaker: ['speaker', 'speakers'], speakers: ['speakers', 'speaker'],
  laptop: ['laptop', 'notebook', 'macbook'], notebook: ['notebook', 'laptop'],
  phone: ['phone', 'iphone', 'smartphone'], smartphone: ['smartphone', 'phone', 'iphone'],
  watch: ['watch', 'smartwatch'], smartwatch: ['smartwatch', 'watch'],
  tablet: ['tablet', 'ipad'], ipad: ['ipad', 'tablet'],
  tv: ['tv', 'television', 'streaming'], television: ['television', 'tv'],
  powerbank: ['powerbank'], powerbanks: ['powerbank'],
  keycaps: ['keycaps','keycap'], hub: ['hub'], stand: ['stand']
};
function normalizeSearchText(s) {
  return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '');
}
function searchMatches(query, haystackText) {
  const haystack = normalizeSearchText(haystackText);
  const whole = normalizeSearchText(query);
  if (!whole) return true;
  if (haystack.includes(whole)) return true;
  if ((SEARCH_ALIASES[whole] || []).some((a) => haystack.includes(a))) return true;
  const tokens = String(query || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  return tokens.every((token) => {
    if (haystack.includes(token)) return true;
    const singular = token.length > 3 && token.endsWith('s') ? token.slice(0, -1) : token;
    if (haystack.includes(singular)) return true;
    const aliases = SEARCH_ALIASES[token] || SEARCH_ALIASES[singular] || [];
    return aliases.some((alias) => haystack.includes(alias));
  });
}
function getFilteredProducts() {
  const f = state.filters;
  const search = f.search.trim().toLowerCase();
  const minUSD = f.priceMin !== '' ? Number(f.priceMin) / CURRENCY_RATES[state.currency] : 0;
  const maxUSD = f.priceMax !== '' ? Number(f.priceMax) / CURRENCY_RATES[state.currency] : Infinity;
  return PRODUCTS.filter((product) => {
    if (f.category !== 'all' && product.category !== f.category) return false;
    if (f.brand !== 'all' && product.brand !== f.brand) return false;
    if (f.type !== 'all' && product.type !== f.type) return false;
    if (minUSD > 0 && product.priceUSD < minUSD) return false;
    if (maxUSD !== Infinity && !isNaN(maxUSD) && product.priceUSD > maxUSD) return false;
    if (f.retailer !== 'all') { if (!product.offers.some((o) => o.retailer === f.retailer)) return false; }
    if (f.availability !== 'all') { if (!product.offers.some((o) => o.availability === f.availability)) return false; }
    if (search) {
      const haystack = [product.name, product.brand, product.category, product.type, product.description || '', ...(product.keywords || []), ...(product.highlights || [])].join(' ');
      if (!searchMatches(search, haystack)) return false;
    }
    return true;
  });
}

function sortProducts(list) {
  const sort = state.filters.sort;
  const copy = list.slice();
  if (sort === 'price-asc') copy.sort((a, b) => a.priceUSD - b.priceUSD);
  else if (sort === 'price-desc') copy.sort((a, b) => b.priceUSD - a.priceUSD);
  else if (sort === 'newest') copy.sort((a, b) => b.addedOrder - a.addedOrder);
  else copy.sort((a, b) => a.name.localeCompare(b.name));
  return copy;
}

/* --------------------------------------------------------------------------
   10. Product card rendering
   -------------------------------------------------------------------------- */

const PICK_BADGES={'macbook-air-m5':"Editor's Choice",'sony-wh1000xm5':'Top Seller','apple-ipad-a16':'Best for Students','apple-airpods-pro-3':'Top Seller','keychron-k8-pro':'Best for Students','logitech-mx-master-4':"Editor's Choice",'apple-earpods-usbc':'Best for Students','fire-tv-stick-hd-2026':'Top Seller'};
function pickBadgeHTML(p){const b=PICK_BADGES[p.id];return b?'<span class="pick-badge">\u2605 '+b+'</span>':'';}
function productCardHTML(product) {
  const best = getBestOffer(product);
  const inWishlist = state.wishlist.includes(product.id);
  const inCompare = state.compare.includes(product.id);
  const badge = priceBadge(product);

  const specsChips = Object.entries(product.specs).slice(0, 3)
    .map(([key, value]) => '<span class="spec-chip">' + escapeHtml(String(value).split(',')[0]) + '</span>')
    .join('');

  const priceHtml = best ? (
    '<div class="product-offer">' +
      '<div class="product-price">' +
        '<span class="price-main">Check latest price</span>' +
        '<span class="price-retailer">Final price on ' + escapeHtml(best.retailer) + '</span>' +
      '</div>' +
      '<span class="data-badge ' + badge.cls + '">' + escapeHtml(badge.label) + '</span>' +
    '</div>'
  ) : (
    '<div class="product-offer">' +
      '<div class="product-price"><span class="price-main">—</span><span class="price-retailer">No offers available</span></div>' +
      '<span class="data-badge data-badge--unavailable">Unavailable</span>' +
    '</div>'
  );

  const imageHtml = product.image
    ? '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(product.name) + ' — representative image" loading="lazy" onerror="this.parentElement.classList.add(\'product-media--placeholder\');this.replaceWith(Object.assign(document.createElement(\'span\'),{textContent:\'Image unavailable\'}))" />'
    : '<span>Image unavailable</span>';

  const purchaseHtml = buildPurchaseButtonsHTML(product, false);

  return (
    '<article class="product-card" data-product-id="' + escapeHtml(product.id) + '">' +
      '<div class="product-media">' +
        imageHtml +
        '<span class="product-cat-badge">' + escapeHtml(product.category) + '</span>' + pickBadgeHTML(product) +
        '<div class="product-actions-corner">' +
          '<button type="button" class="corner-btn ' + (inWishlist ? 'is-active' : '') + '" data-action="wishlist" data-product-id="' + escapeHtml(product.id) + '" aria-label="' + (inWishlist ? 'Remove from wishlist' : 'Add to wishlist') + '" title="' + (inWishlist ? 'Remove from wishlist' : 'Add to wishlist') + '">' +
            '<i data-lucide="heart" aria-hidden="true"></i>' +
          '</button>' +
          '<button type="button" class="corner-btn ' + (inCompare ? 'is-active' : '') + '" data-action="compare" data-product-id="' + escapeHtml(product.id) + '" aria-label="' + (inCompare ? 'Remove from compare' : 'Add to compare') + '" title="' + (inCompare ? 'Remove from compare' : 'Add to compare') + '">' +
            '<i data-lucide="git-compare" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="product-body">' +
        '<p class="product-brand">' + escapeHtml(product.brand) + '</p>' +
        '<h3 class="product-name">' + escapeHtml(product.name) + '</h3>' +
        '<p class="product-desc">' + escapeHtml(product.description) + '</p>' +
        '<div class="product-specs-mini">' + specsChips + '</div>' +
        priceHtml +
        (purchaseHtml ? '<div class="product-cta">' + purchaseHtml + '</div>' : '') +
        '<div class="product-footer">' +
          '<button type="button" class="btn btn-primary" data-action="view" data-product-id="' + escapeHtml(product.id) + '">View Details</button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

/* AliExpress picks are static cards; main search filters them too. */
function filterAliExpressPicks() {
  const section = document.getElementById('aliexpress-picks');
  if (!section) return 0;
  const query = (state.filters.search || '').trim();
  let shown = 0;
  section.querySelectorAll('.ali-card').forEach((card) => {
    const match = !query || searchMatches(query, card.textContent + ' AliExpress budget');
    card.hidden = !match;
    if (match) { card.style.display = ''; card.classList.add('lux-in'); }
    if (match) shown++;
  });
  section.hidden = Boolean(query) && shown === 0;
  return query ? shown : 0;
}
function renderProducts() {
  const grid = $('#productGrid');
  const resultsCount = $('#resultsCount');
  const emptyState = $('#productEmptyState');
  if (!grid) return;
  const filtered = sortProducts(getFilteredProducts());
  const aliShown = filterAliExpressPicks();
  const total = filtered.length + aliShown;
  if (filtered.length === 0) {
    grid.innerHTML = aliShown > 0
      ? '<p class="search-ali-note">Your match is a Budget Desk Pick — see it in the <a href="#aliexpress-picks">AliExpress section below</a>.</p>'
      : '';
    if (emptyState) emptyState.hidden = aliShown > 0;
  } else {
    grid.innerHTML = filtered.map(productCardHTML).join('');
    if (emptyState) emptyState.hidden = true;
  }
  if (resultsCount) {
    resultsCount.textContent = total === 1 ? '1 product found' : total + ' products found';
  }
  refreshIcons();
  updateCategoryCounts();
}

/* --------------------------------------------------------------------------
   10b. Trending now
   -------------------------------------------------------------------------- */
const TRENDING_PRODUCT_IDS = ['apple-airtag-2', 'apple-earpods-usbc', 'fire-tv-stick-hd-2026'];

function renderTrending() {
  const grid = $('#trendingGrid');
  if (!grid) return;
  const products = TRENDING_PRODUCT_IDS.map((id) => getProductById(id)).filter(Boolean);
  grid.innerHTML = products.map(productCardHTML).join('');
  refreshIcons();
}

function bindTrendingEvents() {
  const grid = $('#trendingGrid');
  if (!grid) return;
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const productId = btn.getAttribute('data-product-id');
    if (!productId) return;
    if (action === 'wishlist') toggleWishlist(productId);
    else if (action === 'compare') toggleCompare(productId);
    else if (action === 'view') openProductModal(productId);
    renderTrending();
  });
}

/* --------------------------------------------------------------------------
   11. Category counts
   -------------------------------------------------------------------------- */
function updateCategoryCounts() {
  $$('[data-category-count]').forEach((el) => {
    const cat = el.getAttribute('data-category-count');
    if (!cat) return;
    const count = PRODUCTS.filter((p) => p.category === cat).length;
    if (count === 0) { el.textContent = ''; return; }
    el.textContent = count === 1 ? '1 product' : count + ' products';
  });
}

/* --------------------------------------------------------------------------
   12. Filter dropdown population
   -------------------------------------------------------------------------- */
function populateFilterDropdowns() {
  const brandSelect = $('#filterBrand');
  if (brandSelect) {
    const brands = [...new Set(PRODUCTS.map((p) => p.brand))].sort();
    const current = brandSelect.value || 'all';
    brandSelect.innerHTML = '<option value="all">All brands</option>' + brands.map((b) => '<option value="' + escapeHtml(b) + '">' + escapeHtml(b) + '</option>').join('');
    brandSelect.value = brands.includes(current) ? current : 'all';
  }
  const retailerSelect = $('#filterRetailer');
  if (retailerSelect) {
    const retailers = [...new Set(PRODUCTS.flatMap((p) => p.offers.map((o) => o.retailer)))].sort();
    const current = retailerSelect.value || 'all';
    retailerSelect.innerHTML = '<option value="all">All retailers</option>' + retailers.map((r) => '<option value="' + escapeHtml(r) + '">' + escapeHtml(r) + '</option>').join('');
    retailerSelect.value = retailers.includes(current) ? current : 'all';
  }
  const compareSelect = $('#compareProductSelect');
  if (compareSelect) {
    const available = PRODUCTS.filter((p) => !state.compare.includes(p.id));
    compareSelect.innerHTML = '<option value="">Select a product…</option>' + available.map((p) => '<option value="' + escapeHtml(p.id) + '">' + escapeHtml(p.name) + ' — ' + escapeHtml(p.brand) + '</option>').join('');
  }
}

/* --------------------------------------------------------------------------
   13. Filter controls
   -------------------------------------------------------------------------- */
function bindFilterControls() {
  const filterSearch = $('#filterSearchInput');
  if (filterSearch) filterSearch.addEventListener('input', (e) => { state.filters.search = e.target.value; renderProducts(); });
  const sortSelect = $('#sortSelect');
  if (sortSelect) sortSelect.addEventListener('change', (e) => { state.filters.sort = e.target.value; renderProducts(); });
  const categorySelect = $('#filterCategory');
  if (categorySelect) categorySelect.addEventListener('change', (e) => { state.filters.category = e.target.value; renderProducts(); });
  const brandSelect = $('#filterBrand');
  if (brandSelect) brandSelect.addEventListener('change', (e) => { state.filters.brand = e.target.value; renderProducts(); });
  const priceMin = $('#filterPriceMin');
  if (priceMin) priceMin.addEventListener('input', (e) => { state.filters.priceMin = e.target.value; renderProducts(); });
  const priceMax = $('#filterPriceMax');
  if (priceMax) priceMax.addEventListener('input', (e) => { state.filters.priceMax = e.target.value; renderProducts(); });
  const retailerSelect = $('#filterRetailer');
  if (retailerSelect) retailerSelect.addEventListener('change', (e) => { state.filters.retailer = e.target.value; renderProducts(); });
  const availabilitySelect = $('#filterAvailability');
  if (availabilitySelect) availabilitySelect.addEventListener('change', (e) => { state.filters.availability = e.target.value; renderProducts(); });
  const typeSelect = $('#filterType');
  if (typeSelect) typeSelect.addEventListener('change', (e) => { state.filters.type = e.target.value; renderProducts(); });
  const resetBtn = $('#resetFiltersBtn');
  if (resetBtn) resetBtn.addEventListener('click', resetFilters);
  const emptyResetBtn = $('#emptyResetBtn');
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetFilters);
  const filtersToggle = $('#filtersToggle');
  const filtersPanel = $('#filtersPanel');
  if (filtersToggle && filtersPanel) {
    filtersToggle.addEventListener('click', () => {
      const isHidden = filtersPanel.hidden;
      filtersPanel.hidden = !isHidden;
      filtersToggle.setAttribute('aria-expanded', String(isHidden));
    });
  }
}

function resetFilters() {
  state.filters = { category: 'all', brand: 'all', priceMin: '', priceMax: '', retailer: 'all', availability: 'all', type: 'all', search: '', sort: 'name' };
  const mapping = { '#filterCategory': 'all', '#filterBrand': 'all', '#filterPriceMin': '', '#filterPriceMax': '', '#filterRetailer': 'all', '#filterAvailability': 'all', '#filterType': 'all', '#filterSearchInput': '', '#sortSelect': 'name' };
  Object.entries(mapping).forEach(([sel, val]) => { const el = $(sel); if (el) el.value = val; });
  renderProducts();
  showToast('Filters reset', 'success');
}

/* --------------------------------------------------------------------------
   14. Hero search
   -------------------------------------------------------------------------- */
function bindHeroSearch() {
  const form = $('#heroSearchForm');
  const input = $('#heroSearchInput');
  if (!form || !input) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const query = input.value.trim();
    state.filters.search = query;
    const filterSearch = $('#filterSearchInput');
    if (filterSearch) filterSearch.value = query;
    renderProducts();
    const productsSection = $('#products');
    if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(query ? 'Searching for "' + query + '"' : 'Showing all products', 'success');
  });
}

/* --------------------------------------------------------------------------
   15. Product card event delegation
   -------------------------------------------------------------------------- */
function bindProductGridEvents() {
  const grid = $('#productGrid');
  if (!grid) return;
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const productId = btn.getAttribute('data-product-id');
    if (!productId) return;
    if (action === 'wishlist') toggleWishlist(productId);
    else if (action === 'compare') toggleCompare(productId);
    else if (action === 'view') openProductModal(productId);
  });
}

/* --------------------------------------------------------------------------
   16. Wishlist
   -------------------------------------------------------------------------- */

/* AliExpress picks are static HTML cards (not in PRODUCTS), so wishlist
   support reads them from the DOM: stable id from the title slug. */
function aliWishlistItems() {
  const items = {};
  $$('#aliexpress-picks .ali-card').forEach((card) => {
    const titleEl = card.querySelector('.ali-title');
    const buyEl = card.querySelector('.ali-buy');
    if (!titleEl || !buyEl) return;
    const name = titleEl.textContent.trim();
    const id = 'ali-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const imgEl = card.querySelector('.ali-img');
    const priceEl = card.querySelector('.ali-price');
    const descEl = card.querySelector('.ali-desc');
    items[id] = {
      id: id, name: name, url: buyEl.getAttribute('href') || '',
      image: imgEl ? (imgEl.getAttribute('src') || '') : '',
      priceText: priceEl ? priceEl.textContent.trim() : '',
      description: descEl ? descEl.textContent.trim() : ''
    };
  });
  return items;
}
function getAliWishlistItem(id) { return aliWishlistItems()[id] || null; }

function syncAliWishlistButtons() {
  $$('.ali-wishlist-btn').forEach((btn) => {
    const saved = state.wishlist.includes(btn.getAttribute('data-product-id'));
    btn.classList.toggle('is-active', saved);
    btn.setAttribute('aria-pressed', String(saved));
    btn.setAttribute('aria-label', saved ? 'Remove from wishlist' : 'Add to wishlist');
    btn.title = saved ? 'Remove from wishlist' : 'Add to wishlist';
  });
}

function bindAliWishlistButtons() {
  const section = document.getElementById('aliexpress-picks');
  if (!section) return;
  const items = aliWishlistItems();
  $$('#aliexpress-picks .ali-card').forEach((card) => {
    if (card.querySelector('.ali-wishlist-btn')) return;
    const titleEl = card.querySelector('.ali-title');
    if (!titleEl) return;
    const id = 'ali-' + titleEl.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    if (!items[id]) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'corner-btn ali-wishlist-btn';
    btn.setAttribute('data-action', 'wishlist');
    btn.setAttribute('data-product-id', id);
    btn.innerHTML = '<i data-lucide="heart" aria-hidden="true"></i>';
    card.appendChild(btn);
  });
  if (!section.dataset.wishlistBound) {
    section.dataset.wishlistBound = '1';
    section.addEventListener('click', (e) => {
      const btn = e.target.closest('.ali-wishlist-btn');
      if (btn) toggleWishlist(btn.getAttribute('data-product-id'));
    });
  }
  syncAliWishlistButtons();
  refreshIcons();
}

function aliWishlistCardHTML(item) {
  return (
    '<article class="product-card" data-product-id="' + escapeHtml(item.id) + '">' +
      '<div class="product-media">' +
        (item.image ? '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" loading="lazy" referrerpolicy="no-referrer" />' : '<span>Image unavailable</span>') +
        '<span class="product-cat-badge">AliExpress</span>' +
        '<div class="product-actions-corner">' +
          '<button type="button" class="corner-btn is-active" data-action="wishlist" data-product-id="' + escapeHtml(item.id) + '" aria-label="Remove from wishlist" title="Remove from wishlist" aria-pressed="true">' +
            '<i data-lucide="heart" aria-hidden="true"></i>' +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="product-body">' +
        '<p class="product-brand">AliExpress</p>' +
        '<h3 class="product-name">' + escapeHtml(item.name) + '</h3>' +
        '<p class="product-desc">' + escapeHtml(item.description) + '</p>' +
        '<div class="product-offer"><div class="product-price">' +
          '<span class="price-main">' + escapeHtml(item.priceText) + '</span>' +
          '<span class="price-retailer">Price checked 1 Jan 2027, may change</span>' +
        '</div></div>' +
        '<div class="product-cta"><a class="btn btn-primary btn-block ali-buy" href="' + escapeHtml(item.url) + '" target="_blank" rel="sponsored noopener noreferrer" data-item-name="' + escapeHtml(item.name) + '" data-retailer="AliExpress">Check Latest Price on AliExpress</a></div>' +
      '</div>' +
    '</article>'
  );
}

function toggleWishlist(productId) {
  const product = getProductById(productId) || getAliWishlistItem(productId);
  if (!product) return;
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) { state.wishlist.splice(idx, 1); showToast('Removed ' + product.name + ' from wishlist', 'warning'); }
  else { state.wishlist.push(productId); showToast('Added ' + product.name + ' to wishlist', 'success'); }
  saveWishlist();
  updateWishlistCount();
  renderProducts();
  renderWishlist();
  renderTrending();
  syncAliWishlistButtons();
  refreshIcons();
}

function updateWishlistCount() {
  const countEl = $('#wishlistCount');
  if (!countEl) return;
  const count = state.wishlist.length;
  countEl.textContent = String(count);
  countEl.hidden = count === 0;
}

function renderWishlist() {
  const grid = $('#wishlistGrid');
  const emptyState = $('#wishlistEmptyState');
  if (!grid) return;
  if (state.wishlist.length === 0) {
    grid.innerHTML = '';
    if (emptyState) emptyState.hidden = false;
    return;
  }
  grid.innerHTML = state.wishlist.map((id) => { const product = getProductById(id); if (product) return productCardHTML(product); const ali = getAliWishlistItem(id); return ali ? aliWishlistCardHTML(ali) : ''; }).join('');
  if (emptyState) emptyState.hidden = true;
  refreshIcons();
}

function bindWishlistControls() {
  const clearBtn = $('#clearWishlistBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (state.wishlist.length === 0) { showToast('Wishlist is already empty'); return; }
      state.wishlist = [];
      saveWishlist();
      updateWishlistCount();
      renderWishlist();
      renderProducts();
      renderTrending();
      syncAliWishlistButtons();
      refreshIcons();
      showToast('Wishlist cleared', 'success');
    });
  }
  const navWishlistBtn = $('#navWishlistBtn');
  if (navWishlistBtn) {
    navWishlistBtn.addEventListener('click', () => {
      setActiveNav('wishlist');
      try { history.replaceState(null, '', '#wishlist'); } catch (err) {}
      const wishlistSection = $('#wishlist');
      if (wishlistSection) wishlistSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  const grid = $('#wishlistGrid');
  if (grid) {
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const action = btn.getAttribute('data-action');
      const productId = btn.getAttribute('data-product-id');
      if (!productId) return;
      if (action === 'wishlist') toggleWishlist(productId);
      else if (action === 'compare') toggleCompare(productId);
      else if (action === 'view') openProductModal(productId);
    });
  }
}

/* --------------------------------------------------------------------------
   17. Comparison
   -------------------------------------------------------------------------- */
function toggleCompare(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const idx = state.compare.indexOf(productId);
  if (idx >= 0) { state.compare.splice(idx, 1); showToast('Removed ' + product.name + ' from comparison', 'warning'); }
  else {
    if (state.compare.length >= MAX_COMPARE) { showToast('You can compare up to ' + MAX_COMPARE + ' products. Remove one first.', 'error'); return; }
    state.compare.push(productId);
    showToast('Added ' + product.name + ' to comparison', 'success');
  }
  saveCompare();
  renderCompare();
  renderProducts();
  renderTrending();
  populateFilterDropdowns();
  refreshIcons();
}

function addToCompareFromSelect() {
  const select = $('#compareProductSelect');
  if (!select) return;
  const productId = select.value;
  if (!productId) { showToast('Select a product to add', 'error'); return; }
  toggleCompare(productId);
}

function removeFromCompare(productId) {
  const idx = state.compare.indexOf(productId);
  if (idx >= 0) {
    state.compare.splice(idx, 1);
    saveCompare();
    renderCompare();
    renderProducts();
    populateFilterDropdowns();
    showToast('Removed from comparison', 'warning');
  }
}

function renderCompare() {
  const wrap = $('#compareTableWrap');
  const emptyState = $('#compareEmptyState');
  if (!wrap || !emptyState) return;
  if (state.compare.length < 2) {
    wrap.hidden = true;
    wrap.innerHTML = '';
    emptyState.hidden = false;
    emptyState.querySelector('.empty-title').textContent = state.compare.length === 1 ? 'Add at least one more product' : 'Nothing to compare yet';
    emptyState.querySelector('.empty-text').textContent = state.compare.length === 1 ? 'Add one more product to see a side-by-side comparison.' : 'Add two to four products using the selector above, or use the "Compare" button on any product card.';
    return;
  }
  const products = state.compare.map((id) => getProductById(id)).filter(Boolean);
  if (products.length < 2) { wrap.hidden = true; emptyState.hidden = false; return; }

  const specKeys = new Set();
  products.forEach((p) => Object.keys(p.specs).forEach((k) => specKeys.add(k)));

  const headerCells = products.map((p) =>
    '<th scope="col"><div class="compare-col-head">' +
      '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" onerror="this.style.display=\'none\'" />' +
      '<span class="compare-col-brand">' + escapeHtml(p.brand) + '</span>' +
      '<span class="compare-col-name">' + escapeHtml(p.name) + '</span>' +
      '<button type="button" class="compare-remove" data-remove-compare="' + escapeHtml(p.id) + '" aria-label="Remove ' + escapeHtml(p.name) + ' from comparison">' +
        '<i data-lucide="x" aria-hidden="true"></i> Remove</button>' +
    '</div></th>'
  ).join('');

  const priceRow = '<tr><th scope="row">Reference price</th>' + products.map((p) => {
    const best = getBestOffer(p);
    return '<td>' + (best ? 'Check latest price' : '—') + '</td>';
  }).join('') + '</tr>';

  const specRows = Array.from(specKeys).map((key) => {
    const cells = products.map((p) => {
      const val = p.specs[key];
      return '<td>' + escapeHtml(val !== undefined ? val : '—') + '</td>';
    }).join('');
    return '<tr><th scope="row">' + escapeHtml(key) + '</th>' + cells + '</tr>';
  }).join('');

  const actionsRow = '<tr><th scope="row">Actions</th>' + products.map((p) =>
    '<td><div class="compare-actions"><button type="button" class="btn btn-primary btn-sm" data-view-product="' + escapeHtml(p.id) + '">View Details</button></div></td>'
  ).join('') + '</tr>';

  wrap.innerHTML = '<p class="compare-saved-note">Your saved comparison — stored in this browser. Use “Clear comparison” above to start fresh with different products.</p><table class="compare-table"><caption class="sr-only">Product comparison</caption><thead><tr><th scope="col" aria-label="Specification"></th>' + headerCells + '</tr></thead><tbody>' + priceRow + specRows + actionsRow + '</tbody></table>';
  wrap.hidden = false;
  emptyState.hidden = true;
  refreshIcons();
}

function bindCompareControls() {
  const addBtn = $('#compareAddBtn');
  if (addBtn) addBtn.addEventListener('click', addToCompareFromSelect);
  const clearBtn = $('#compareClearBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (state.compare.length === 0) { showToast('Nothing to clear'); return; }
      state.compare = [];
      saveCompare();
      renderCompare();
      renderProducts();
      populateFilterDropdowns();
      showToast('Comparison cleared', 'success');
    });
  }
  const wrap = $('#compareTableWrap');
  if (wrap) {
    wrap.addEventListener('click', (e) => {
      const removeBtn = e.target.closest('[data-remove-compare]');
      if (removeBtn) { removeFromCompare(removeBtn.getAttribute('data-remove-compare')); return; }
      const viewBtn = e.target.closest('[data-view-product]');
      if (viewBtn) openProductModal(viewBtn.getAttribute('data-view-product'));
    });
  }
}

/* --------------------------------------------------------------------------
   18. Product details modal
   -------------------------------------------------------------------------- */
let lastFocusedEl = null;

function openProductModal(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const modal = $('#productModal');
  if (!modal) return;

  lastFocusedEl = document.activeElement;

  $('#modalTitle').textContent = product.name;
  $('#modalBrand').textContent = product.brand;
  $('#modalCategory').textContent = product.category;
  $('#modalModel').textContent = product.model;
  $('#modalDescription').textContent = product.description;

  const best = getBestOffer(product);
  $('#modalPrice').textContent = best ? 'Check latest price on ' + best.retailer : 'No offers available';

  const flag = $('#modalPriceFlag');
  const badge = priceBadge(product);
  flag.textContent = badge.label;
  flag.className = 'data-flag';

  const img = $('#modalImage');
  if (img) { img.src = product.image; img.alt = product.name + ' — representative image'; img.onerror = function () { this.style.display = 'none'; }; }
  const imgNote = $('#modalImageNote');
  if (imgNote) imgNote.textContent = product.imageNote || '';

  const inWishlist = state.wishlist.includes(product.id);
  const wishlistLabel = $('#modalWishlistLabel');
  if (wishlistLabel) wishlistLabel.textContent = inWishlist ? 'Remove from wishlist' : 'Add to wishlist';
  const inCompare = state.compare.includes(product.id);
  const compareLabel = $('#modalCompareLabel');
  if (compareLabel) compareLabel.textContent = inCompare ? 'Remove from compare' : 'Add to compare';

  const purchaseActions = $('#modalPurchaseActions');
  if (purchaseActions) {
    const html = buildPurchaseButtonsHTML(product, true);
    purchaseActions.innerHTML = html;
    purchaseActions.hidden = !html;
  }

  const specsBody = $('#modalSpecs');
  if (specsBody) {
    specsBody.innerHTML = Object.entries(product.specs).map(([key, value]) =>
      '<tr><th scope="row">' + escapeHtml(key) + '</th><td>' + escapeHtml(value) + '</td></tr>'
    ).join('');
  }
  const highlights = $('#modalHighlights');
  if (highlights) highlights.innerHTML = (product.highlights || []).map((h) => '<li>' + escapeHtml(h) + '</li>').join('');
  const pros = $('#modalPros');
  if (pros) pros.innerHTML = (product.pros || []).map((h) => '<li>' + escapeHtml(h) + '</li>').join('');
  const cons = $('#modalCons');
  if (cons) cons.innerHTML = (product.cons || []).map((h) => '<li>' + escapeHtml(h) + '</li>').join('');
  $('#modalBestFor').textContent = product.bestFor || '—';
  $('#modalNotFor').textContent = product.notFor || '—';

  const offersBody = $('#modalOffers');
  if (offersBody) {
    offersBody.innerHTML = product.offers.map((offer) => {
      const statusClass = offer.dataStatus === 'verified' ? 'data-badge--verified' : 'data-badge--sample';
      const statusLabel = offer.dataStatus === 'verified' ? 'Verified' : 'Indicative — check retailer for live price';
      const lastChecked = offer.dataStatus === 'verified' && offer.lastChecked ? escapeHtml(offer.lastChecked) : 'Not available';
      return `<tr><td>${escapeHtml(offer.retailer)}</td><td class="offer-price">Check latest price</td><td>${escapeHtml(offer.availability)}</td><td>${escapeHtml(offer.region)}</td><td>${lastChecked}</td><td><span class="data-badge ${statusClass}">${statusLabel}</span></td></tr>`;
    }).join('');
  }

  const relatedGrid = $('#modalRelated');
  if (relatedGrid) {
    const related = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category)
      .concat(PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category))
      .slice(0, 4);
    relatedGrid.innerHTML = related.map((r) => {
      const rBest = getBestOffer(r);
      return '<button type="button" class="related-card" data-view-product="' + escapeHtml(r.id) + '">' +
        '<img src="' + escapeHtml(r.image) + '" alt="' + escapeHtml(r.name) + '" loading="lazy" onerror="this.style.display=\'none\'" />' +
        '<span class="related-name">' + escapeHtml(r.name) + '</span>' +
        '<span class="related-price">' + (rBest ? 'Check latest price' : '—') + '</span>' +
      '</button>';
    }).join('');
  }

  const wishlistBtn = $('#modalWishlistBtn');
  if (wishlistBtn) {
    wishlistBtn.onclick = () => {
      toggleWishlist(product.id);
      const isIn = state.wishlist.includes(product.id);
      if (wishlistLabel) wishlistLabel.textContent = isIn ? 'Remove from wishlist' : 'Add to wishlist';
    };
  }
  const compareBtn = $('#modalCompareBtn');
  if (compareBtn) {
    compareBtn.onclick = () => {
      toggleCompare(product.id);
      const isIn = state.compare.includes(product.id);
      if (compareLabel) compareLabel.textContent = isIn ? 'Remove from compare' : 'Add to compare';
    };
  }

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = $('#productModalClose');
  if (closeBtn) closeBtn.focus();
  refreshIcons();
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.hidden = true;
  if (!$('#productModal')?.hidden || !$('#guideModal')?.hidden || !$('#infoModal')?.hidden) {
    // another modal still open
  } else {
    document.body.style.overflow = '';
  }
  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') lastFocusedEl.focus();
}

function bindModalCloseHandlers() {
  ['productModal', 'guideModal', 'infoModal'].forEach((id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => closeModal(id));
    });
  });
  ['productModalClose', 'guideModalClose', 'infoModalClose'].forEach((btnId) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal');
      if (modal) closeModal(modal.id);
    });
  });
  const relatedGrid = $('#modalRelated');
  if (relatedGrid) {
    relatedGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-view-product]');
      if (btn) openProductModal(btn.getAttribute('data-view-product'));
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    ['productModal', 'guideModal', 'infoModal'].forEach((id) => {
      const modal = document.getElementById(id);
      if (modal && !modal.hidden) closeModal(id);
    });
  });
}

/* --------------------------------------------------------------------------
   19. Setup finder — recommendation engine
   Picks genuinely vary by purpose, budget, setup type and experience level.
   Pool: Amazon catalogue (PRODUCTS) + AliExpress budget picks (below, prices
   checked 1 Jan 2027, may change) + AI tools for software setups.
   -------------------------------------------------------------------------- */
const FINDER_LABELS = {
  purpose: { study: 'University / Study', programming: 'Programming', ai: 'AI / Machine Learning', gaming: 'Gaming', video: 'Video Editing', content: 'Content Creation', office: 'Office / Business', general: 'General Use' },
  type: { laptop: 'Laptop', desktop: 'Desktop PC', desk: 'Complete Desk Setup', accessories: 'Accessories', software: 'Software / AI Tools' },
  budget: { 'under-500': 'Under $500', '500-1000': '$500 – $1,000', '1000-2000': '$1,000 – $2,000', '2000-3500': '$2,000 – $3,500', '3500-plus': '$3,500 and above' },
  level: { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', professional: 'Professional' }
};
const FINDER_BUDGET_MIN = { 'under-500': 0, '500-1000': 500, '1000-2000': 1000, '2000-3500': 2000, '3500-plus': 3500 };

/* role + purpose fit (0-10) + tier (1 budget, 2 mid, 3 premium) per item */
const FINDER_META = {
  'macbook-air-m5':        { role: 'laptop',   tier: 3, fit: { study: 9, programming: 10, ai: 5, gaming: 2, video: 6, content: 8, office: 9, general: 8 } },
  'asus-rog-zephyrus-g14': { role: 'laptop',   tier: 3, fit: { study: 4, programming: 8, ai: 9, gaming: 10, video: 9, content: 9, office: 5, general: 5 } },
  'apple-ipad-a16':        { role: 'tablet',   tier: 2, fit: { study: 10, programming: 3, ai: 3, gaming: 5, video: 5, content: 8, office: 6, general: 8 } },
  'dell-ultrasharp-u2723qe': { role: 'monitor', tier: 2, fit: { study: 6, programming: 9, ai: 7, gaming: 6, video: 9, content: 8, office: 9, general: 7 } },
  'keychron-k8-pro':       { role: 'keyboard', tier: 2, fit: { study: 7, programming: 9, ai: 7, gaming: 6, video: 6, content: 7, office: 8, general: 7 } },
  'logitech-mx-master-4':  { role: 'mouse',    tier: 2, fit: { study: 6, programming: 8, ai: 7, gaming: 3, video: 8, content: 8, office: 9, general: 7 } },
  'sony-wh1000xm5':        { role: 'audio',    tier: 3, fit: { study: 8, programming: 7, ai: 6, gaming: 6, video: 8, content: 9, office: 8, general: 8 } },
  'apple-airpods-pro-3':   { role: 'earbuds',  tier: 2, fit: { study: 8, programming: 6, ai: 5, gaming: 5, video: 6, content: 7, office: 8, general: 9 } },
  'beats-solo-4':          { role: 'audio',    tier: 2, fit: { study: 7, programming: 5, ai: 4, gaming: 6, video: 6, content: 7, office: 6, general: 8 } },
  'apple-earpods-usbc':    { role: 'earbuds',  tier: 1, fit: { study: 8, programming: 5, ai: 4, gaming: 4, video: 5, content: 5, office: 7, general: 8 } },
  'amazon-echo-dot-5':     { role: 'smart',    tier: 1, fit: { study: 6, programming: 4, ai: 5, gaming: 4, video: 4, content: 5, office: 6, general: 8 } },
  'fire-tv-stick-hd-2026': { role: 'tv',       tier: 1, fit: { study: 3, programming: 2, ai: 2, gaming: 5, video: 5, content: 6, office: 2, general: 9 } },
  'apple-airtag-2':        { role: 'tracker',  tier: 1, fit: { study: 6, programming: 3, ai: 2, gaming: 2, video: 3, content: 4, office: 5, general: 7 } },
  'anker-20w-usbc-charger': { role: 'charger', tier: 1, fit: { study: 8, programming: 6, ai: 5, gaming: 5, video: 6, content: 6, office: 8, general: 9 } }
};

/* AliExpress budget picks — same items/links as the Budget Desk Picks section.
   Prices in PKR as checked 1 Jan 2027; USD is approximate (PKR / 278). */
const FINDER_ALI = [
  { id: 'ali-laptop-stand', name: 'Folding Adjustable Aluminum Laptop Stand', pricePKR: 3605, url: 'https://s.click.aliexpress.com/e/_c3Uq9viZ', image: 'https://ae01.alicdn.com/kf/H8d8d960f5dab4a5aa71bbff83300831bp/Aluminum-Alloy-Laptop-Holder-Stand-Adjustable-Foldable-Portable-for-Notebook-Computer-Bracket-Lifting-Cooling-Holder-Non.jpg', role: 'stand', tier: 1, fit: { study: 8, programming: 9, ai: 7, gaming: 5, video: 7, content: 7, office: 8, general: 6 } },
  { id: 'ali-usbc-hub', name: 'USB-C Hub 7-in-1 with 4K HDMI', pricePKR: 1141, url: 'https://s.click.aliexpress.com/e/_c3YGJcTn', image: 'https://ae-pic-a1.aliexpress-media.com/kf/S08f2141d5b07423fabec5516ecc9e044e.jpg', role: 'hub', tier: 1, fit: { study: 7, programming: 9, ai: 7, gaming: 5, video: 8, content: 8, office: 8, general: 6 } },
  { id: 'ali-keycaps', name: 'Gradient Side-Print PBT Keycaps Full Set', pricePKR: 4253, url: 'https://s.click.aliexpress.com/e/_c2yVji6H', image: 'https://ae-pic-a1.aliexpress-media.com/kf/S0ca3175be59a4007adead263bc6bc094n.jpg', role: 'keycaps', tier: 1, fit: { study: 5, programming: 7, ai: 5, gaming: 8, video: 4, content: 6, office: 5, general: 5 } },
  { id: 'ali-monitor-light', name: '50cm Monitor Light Bar', pricePKR: 6783, url: 'https://s.click.aliexpress.com/e/_c3xz3qPf', image: 'https://ae-pic-a1.aliexpress-media.com/kf/S4e9b96bce06d4eddb0d0a6a24b67f036n.jpg', role: 'light', tier: 1, fit: { study: 9, programming: 8, ai: 7, gaming: 6, video: 6, content: 7, office: 8, general: 6 } },
  { id: 'ali-cable-organizer', name: 'USB Cable Storage Organizer Box', pricePKR: 1803, url: 'https://s.click.aliexpress.com/e/_c3DJitOt', image: 'https://ae04.alicdn.com/kf/Hd8d837a4de9e4804a094cd5285db46c38.jpg', role: 'organizer', tier: 1, fit: { study: 6, programming: 6, ai: 5, gaming: 5, video: 5, content: 6, office: 7, general: 6 } },
  { id: 'ali-wireless-mouse', name: 'Wireless Bluetooth Mouse with Display', pricePKR: 4508, url: 'https://s.click.aliexpress.com/e/_c3JdUU7J', image: 'https://ae01.alicdn.com/kf/Sef21d6601eed4f7d997122f272f11c79L.jpg', role: 'mouse', tier: 1, fit: { study: 8, programming: 7, ai: 6, gaming: 4, video: 6, content: 6, office: 8, general: 8 } },
  { id: 'ali-charger', name: 'UGREEN 65W GaN Fast Charger', pricePKR: 8342, url: 'https://s.click.aliexpress.com/e/_c4dJEgV7', image: 'https://ae-pic-a1.aliexpress-media.com/kf/S2d83bd65792d42f5a7eb5f4bf325093ez.jpg', role: 'charger', tier: 1, fit: { study: 8, programming: 8, ai: 7, gaming: 6, video: 7, content: 8, office: 8, general: 8 } },
  { id: 'ali-flash-drive', name: 'JASTER 2-in-1 USB Flash Drive 128GB', pricePKR: 4042, url: 'https://s.click.aliexpress.com/e/_c31QU2hL', image: 'https://ae01.alicdn.com/kf/Se92795ea8de24760bdbe8985f475aa5bA.jpg', role: 'storage', tier: 1, fit: { study: 9, programming: 7, ai: 6, gaming: 5, video: 8, content: 8, office: 7, general: 7 } },
  { id: 'ali-speaker', name: 'Waterproof Bluetooth Speaker', pricePKR: 1503, url: 'https://s.click.aliexpress.com/e/_c32NSZAt', image: 'https://ae01.alicdn.com/kf/S0ee58ed7bf764ca986d1ac8fd8a310f9Q.jpg', role: 'speaker', tier: 1, fit: { study: 5, programming: 3, ai: 3, gaming: 6, video: 5, content: 6, office: 4, general: 8 } },
  { id: 'ali-gaming-mouse', name: 'NexusClick Wireless Gaming Mouse', pricePKR: 4729, url: 'https://s.click.aliexpress.com/e/_c3JIoxe1', image: 'https://ae-pic-a1.aliexpress-media.com/kf/Saba936fbd8da4b2db41dc923b65beab0V.jpeg', role: 'mouse', tier: 1, fit: { study: 4, programming: 5, ai: 4, gaming: 10, video: 4, content: 5, office: 4, general: 5 } },
  { id: 'ali-earbuds', name: 'Lenovo LP75 Wireless Earbuds', pricePKR: 5327, url: 'https://s.click.aliexpress.com/e/_c3iJ9GwN', image: 'https://ae-pic-a1.aliexpress-media.com/kf/S69314da165114ce2b8c11234aeb02395C.png', role: 'earbuds', tier: 1, fit: { study: 8, programming: 5, ai: 4, gaming: 6, video: 5, content: 6, office: 7, general: 8 } },
  { id: 'ali-power-bank', name: 'Baseus 45W Mini Power Bank 10000mAh', pricePKR: 10921, url: 'https://s.click.aliexpress.com/e/_c3gz2RzR', image: 'https://ae-pic-a1.aliexpress-media.com/kf/S3f2f7fdbbb044527a7a69ad9d1ee73abv.jpg', role: 'powerbank', tier: 1, fit: { study: 8, programming: 6, ai: 5, gaming: 6, video: 7, content: 8, office: 7, general: 8 } }
];

/* AI tools by purpose, best first (ids from AI_TOOLS) */
const FINDER_TOOLS = {
  study: ['perplexity', 'chatgpt', 'grammarly', 'gemini'],
  programming: ['cursor', 'copilot', 'claude', 'chatgpt'],
  ai: ['chatgpt', 'claude', 'gemini', 'perplexity'],
  gaming: ['chatgpt', 'gemini', 'elevenlabs', 'runway'],
  video: ['runway', 'elevenlabs', 'chatgpt', 'midjourney'],
  content: ['chatgpt', 'elevenlabs', 'midjourney', 'grammarly'],
  office: ['chatgpt', 'zapier', 'grammarly', 'claude'],
  general: ['chatgpt', 'gemini', 'grammarly', 'perplexity']
};
const FINDER_TOOL_REASONS = {
  chatgpt: 'Everyday assistant for questions, writing and problem-solving.',
  claude: 'Strong at long documents, reasoning and careful writing.',
  gemini: 'Multimodal help that fits Google-based study and work.',
  copilot: 'Code completions and chat inside your editor while you program.',
  cursor: 'AI-first editor that understands your whole codebase.',
  midjourney: 'High-quality AI images for thumbnails, posts and designs.',
  runway: 'AI video generation and editing for clips and content.',
  grammarly: 'Fixes grammar and tone in assignments, emails and posts.',
  perplexity: 'Research answers with citations — ideal for study topics.',
  zapier: 'Automates repetitive office tasks between your apps.',
  elevenlabs: 'Natural AI voice-overs for videos and content.'
};

/* What each setup type is built from, in priority order */
const FINDER_PLANS = {
  laptop: [['laptop', 'tablet'], ['mouse', 'keyboard'], ['audio', 'earbuds'], ['stand', 'hub', 'charger']],
  desktop: [['monitor'], ['keyboard', 'keycaps'], ['mouse'], ['audio', 'light', 'speaker']],
  desk: [['monitor'], ['keyboard'], ['mouse'], ['audio', 'light', 'stand', 'organizer']],
  accessories: null /* purpose-driven, see below */
};
const FINDER_ACCESSORY_ROLES = {
  study: ['light', 'earbuds', 'storage', 'stand', 'powerbank', 'charger'],
  programming: ['keyboard', 'mouse', 'hub', 'stand', 'light', 'keycaps'],
  ai: ['hub', 'storage', 'keyboard', 'mouse', 'charger', 'stand'],
  gaming: ['mouse', 'keycaps', 'audio', 'earbuds', 'speaker', 'light'],
  video: ['storage', 'audio', 'hub', 'monitor', 'charger', 'powerbank'],
  content: ['audio', 'earbuds', 'storage', 'powerbank', 'charger', 'speaker'],
  office: ['mouse', 'keyboard', 'hub', 'organizer', 'earbuds', 'light'],
  general: ['earbuds', 'speaker', 'smart', 'tv', 'tracker', 'powerbank']
};

const FINDER_ROLE_REASONS = {
  laptop: { programming: 'Your main machine for coding — fast, quiet and portable.', gaming: 'Dedicated GPU power for smooth, high-refresh gaming.', ai: 'GPU performance for local AI experiments and training.', video: 'Powerful enough for smooth timeline editing and exports.', content: 'Handles editing, design and publishing in one machine.', study: 'Light, long battery life — built for classes and coursework.', office: 'Reliable all-day performance for work and meetings.', general: 'A balanced everyday laptop for work and entertainment.' },
  tablet: { study: 'Notes, reading and classes in a light, affordable device.', general: 'Great for reading, video and everyday tasks.', content: 'Sketching, notes and content planning on the go.' },
  monitor: { programming: 'A second 4K screen means code and docs side by side.', video: 'Colour-accurate 4K for editing timelines and previews.', office: 'More screen space for documents, sheets and calls.', gaming: 'A bigger, sharper display for immersive play.' },
  keyboard: { programming: 'Comfortable mechanical keys for long coding sessions.', office: 'Comfortable typing for documents and email all day.', gaming: 'Responsive keys that keep up with fast play.' },
  mouse: { gaming: 'Lightweight, low-latency control made for gaming.', office: 'Ergonomic precision for documents and spreadsheets.', programming: 'Precise, comfortable control through long sessions.', video: 'Fine control for timeline scrubbing and edits.' },
  audio: { content: 'Noise cancelling and clear sound for creating and reviewing content.', study: 'Noise cancelling helps you focus in busy places.', office: 'Clear calls and focus in a noisy room.', gaming: 'Immersive sound so you hear every detail.' },
  earbuds: { study: 'Lectures, calls and focus without bulky headphones.', general: 'Everyday music and calls, anywhere.', office: 'Quick calls and focus between meetings.' },
  stand: { programming: 'Raises your laptop to eye level — better posture while coding.', study: 'Better posture for long study sessions at your desk.' },
  hub: { programming: 'Extra ports and HDMI for monitors and devices.', video: 'Connect drives, cards and a display with one cable.', content: 'One cable for your display, drives and accessories.' },
  light: { study: 'Eye-friendly desk light for late-night study.', programming: 'Reduces eye strain during long screen sessions.' },
  keycaps: { gaming: 'A fresh gaming look and feel for your keyboard.', programming: 'Side-printed keys that look great on a coding desk.' },
  organizer: { office: 'Keeps chargers and cables tidy on your desk.' },
  charger: { study: 'One fast charger for laptop, tablet and phone.', general: 'Fast charging for all your devices in one brick.' },
  storage: { study: 'Carry assignments and files between home and university.', video: 'Move large video files quickly between devices.', content: 'Backup and transfer your content files easily.' },
  speaker: { general: 'Room-filling sound for music and movies.', gaming: 'Loud, fun sound for casual gaming sessions.' },
  powerbank: { study: 'Backup power for long days on campus.', content: 'Keep cameras and phones charged while creating.' },
  smart: { general: 'Voice control, music and smart-home help at home.' },
  tv: { general: 'Turn any TV into a smart streaming TV.' },
  tracker: { study: 'Keep track of your bag, keys and luggage.', general: 'Find your keys, bag or luggage in seconds.' }
};

function finderPool() {
  const amazon = PRODUCTS.filter((p) => FINDER_META[p.id]).map((p) => {
    const meta = FINDER_META[p.id];
    return { id: p.id, name: p.name, image: p.image, priceUSD: p.priceUSD, pricePKR: null, retailer: 'Amazon', role: meta.role, tier: meta.tier, fit: meta.fit, product: p };
  });
  const ali = FINDER_ALI.map((a) => ({
    id: a.id, name: a.name, image: a.image, priceUSD: a.pricePKR / 278, pricePKR: a.pricePKR,
    retailer: 'AliExpress', role: a.role, tier: a.tier, fit: a.fit, url: a.url
  }));
  return amazon.concat(ali);
}

function finderScore(item, values, remaining) {
  const fit = (item.fit && item.fit[values.purpose]) || 3;
  let score = fit * 3;
  const targetTier = { beginner: 1, intermediate: 2, advanced: 3, professional: 3 }[values.level] || 2;
  score -= Math.abs(item.tier - targetTier) * 2;
  /* Budget awareness: prefer items that leave room for the rest of the setup */
  if (isFinite(remaining) && remaining > 0) {
    const share = item.priceUSD / remaining;
    if (share > 1) score -= 25;            /* does not fit what is left */
    else if (share > 0.85) score -= 4;     /* eats almost everything */
    else if (share >= 0.25) score += 2;    /* meaningful part of the budget */
  }
  /* Low budgets and accessory setups lean on AliExpress value picks */
  if (item.retailer === 'AliExpress' && (values.budget === 'under-500' || values.type === 'accessories')) score += 3;
  return score;
}

function finderReason(item, values) {
  const byRole = FINDER_ROLE_REASONS[item.role] || {};
  let reason = byRole[values.purpose] || byRole.general || 'A practical pick for your setup.';
  if (item.retailer === 'AliExpress') reason += ' Budget-friendly AliExpress pick.';
  else if (item.tier === 3 && (values.level === 'advanced' || values.level === 'professional')) reason += ' Premium tier, matched to your experience level.';
  else if (item.tier === 1 && values.level === 'beginner') reason += ' Simple and affordable for getting started.';
  return reason;
}

function runFinder(values) {
  const budgetMax = BUDGET_BANDS[values.budget] ?? Infinity;
  const budgetMin = FINDER_BUDGET_MIN[values.budget] || 0;

  if (values.type === 'software') {
    const ids = FINDER_TOOLS[values.purpose] || FINDER_TOOLS.general;
    let tools = ids.map((id) => AI_TOOLS.find((t) => t.id === id)).filter(Boolean);
    /* Tight budget: free-plan tools first; bigger budget can include paid */
    if (values.budget === 'under-500') tools = tools.filter((t) => t.freePlan).concat(tools.filter((t) => !t.freePlan));
    tools = tools.slice(0, 4);
    return {
      kind: 'software', budgetMax, budgetMin, total: null,
      items: tools.map((t) => ({ tool: t, reason: FINDER_TOOL_REASONS[t.id] || t.description })),
      note: values.budget === 'under-500'
        ? 'These tools have free plans, so you can start without spending. Paid plans are optional upgrades later.'
        : 'Start with the free plans where available; upgrade only the tool you use every day.'
    };
  }

  const pool = finderPool();
  let plan = values.type === 'accessories'
    ? (FINDER_ACCESSORY_ROLES[values.purpose] || FINDER_ACCESSORY_ROLES.general).map((r) => [r])
    : (FINDER_PLANS[values.type] || FINDER_PLANS.desk).map((roles) => roles.slice());
  /* A tablet is only an honest laptop alternative for study/general/content/office */
  if (values.type === 'laptop' && !['study', 'general', 'content', 'office'].includes(values.purpose)) {
    plan[0] = ['laptop'];
  }

  const picked = [];
  const usedRoles = new Set();
  let total = 0;
  let accessoryTotal = 0; /* spend excluding an over-budget core item */
  let coreOverBudget = false;
  let note = null;

  const bestForRoles = (roles, remaining, allowOver) => {
    const candidates = pool.filter((i) => roles.includes(i.role) && !picked.some((p) => p.id === i.id) && !usedRoles.has(i.role));
    if (!candidates.length) return null;
    const scored = candidates.map((i) => ({ item: i, score: finderScore(i, values, remaining) }))
      .sort((a, b) => b.score - a.score || a.item.priceUSD - b.item.priceUSD);
    const fitting = scored.find((s) => total + s.item.priceUSD <= budgetMax || (coreOverBudget && accessoryTotal + s.item.priceUSD <= budgetMax));
    if (fitting) return fitting.item;
    return allowOver ? scored[0].item : null;
  };

  plan.forEach((roles, idx) => {
    if (picked.length >= 4) return;
    const isCore = idx === 0;
    const remaining = isFinite(budgetMax) ? budgetMax - total : Infinity;
    let item = bestForRoles(roles, remaining, false);
    if (!item && isCore) {
      /* Core item does not fit the budget: be honest, show closest match
         only for laptop/desktop/desk, and fill the rest within budget. */
      item = bestForRoles(roles, remaining, true);
      if (item && total + item.priceUSD > budgetMax) coreOverBudget = true;
      if (item && values.type === 'laptop' && item.role === 'laptop') {
        note = 'Honest note: no laptop in our catalogue fits ' + FINDER_LABELS.budget[values.budget] + ' yet, so the laptop below is the closest match and goes over budget. The accessories with it are budget picks you can buy first.';
      }
    }
    if (item) {
      picked.push(item); usedRoles.add(item.role); total += item.priceUSD;
      if (!isCore || !coreOverBudget) accessoryTotal += item.priceUSD;
      if (isCore && item.role === 'tablet' && !note) {
        note = 'Within ' + FINDER_LABELS.budget[values.budget] + ' the best main device we list is this tablet — a full laptop in our catalogue starts higher. The accessories below complete the setup.';
      }
    }
  });

  /* Fill leftover budget with one or two useful extras (different roles) */
  if (isFinite(budgetMax)) {
    const extras = pool
      .filter((i) => !usedRoles.has(i.role) && i.role !== 'laptop' && total + i.priceUSD <= budgetMax)
      .map((i) => ({ item: i, score: finderScore(i, values, budgetMax - total) }))
      .filter((s) => s.score >= 18)
      .sort((a, b) => b.score - a.score);
    for (const { item } of extras) {
      if (picked.length >= 4) break;
      if (total + item.priceUSD > budgetMax) continue;
      picked.push(item); usedRoles.add(item.role); total += item.priceUSD;
    }
  }

  if (values.type === 'desktop' && !note) {
    note = 'We do not list a full desktop PC yet, so this is the desk gear around your PC — monitor, keyboard, mouse and audio.';
  }

  return {
    kind: 'hardware', budgetMax, budgetMin, total: picked.length ? total : null,
    overBy: isFinite(budgetMax) && total > budgetMax ? total - budgetMax : 0,
    items: picked.map((i) => ({ item: i, reason: finderReason(i, values) })),
    note
  };
}

function renderFinderResults(result, values) {
  const container = $('#finderResults');
  if (!container) return;
  const answers = FINDER_LABELS.purpose[values.purpose] + ' · ' + FINDER_LABELS.type[values.type] + ' · ' + FINDER_LABELS.budget[values.budget] + ' · ' + FINDER_LABELS.level[values.level];
  if (!result.items.length) {
    container.innerHTML = '<div class="finder-results-head"><h3 class="finder-results-title">No setup matched that combination</h3><p class="finder-results-sub">Try a wider budget band or a different setup type.</p></div>';
    return;
  }
  const items = result.items.map(({ item, tool, reason }) => {
    if (tool) {
      const href = tool.affiliateStatus === 'verified' && tool.affiliateUrl ? tool.affiliateUrl : tool.website;
      const rel = tool.affiliateStatus === 'verified' && tool.affiliateUrl ? 'sponsored noopener noreferrer' : 'noopener noreferrer';
      return '<div class="finder-item">' +
        '<div class="finder-item-icon" aria-hidden="true"><i data-lucide="' + escapeHtml(tool.icon || 'sparkles') + '"></i></div>' +
        '<div class="finder-item-info"><p class="finder-item-name">' + escapeHtml(tool.name) +
        ' <span class="finder-tag">' + escapeHtml(tool.pricing) + (tool.freePlan ? ' · Free plan' : '') + '</span></p>' +
        '<p class="finder-item-reason">' + escapeHtml(reason) + '</p></div>' +
        '<a href="' + escapeHtml(href) + '" class="btn btn-ghost btn-sm" target="_blank" rel="' + rel + '" data-item-name="' + escapeHtml(tool.name) + '" data-retailer="' + escapeHtml(tool.name) + '">Visit</a></div>';
    }
    const price = item.pricePKR
      ? 'Rs. ' + item.pricePKR.toLocaleString('en-US') + ' <span class="finder-price-approx">(≈ ' + escapeHtml(formatPrice(item.priceUSD)) + ')</span>'
      : 'Check latest price on Amazon';
    const action = item.retailer === 'AliExpress'
      ? '<a href="' + escapeHtml(item.url) + '" class="btn btn-ghost btn-sm" target="_blank" rel="sponsored noopener noreferrer" data-item-name="' + escapeHtml(item.name) + '" data-retailer="AliExpress">Check Latest Price on AliExpress</a>'
      : '<button type="button" class="btn btn-ghost btn-sm" data-view-product="' + escapeHtml(item.id) + '">View</button>';
    return '<div class="finder-item">' +
      '<img class="finder-item-img" src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name) + '" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display=\'none\'" />' +
      '<div class="finder-item-info"><p class="finder-item-name">' + escapeHtml(item.name) +
      ' <span class="finder-tag">' + escapeHtml(item.retailer) + '</span></p>' +
      '<p class="finder-item-price">' + price + '</p>' +
      '<p class="finder-item-reason">' + escapeHtml(reason) + '</p></div>' + action + '</div>';
  }).join('');

  let totalHtml = '';
  if (result.kind === 'hardware' && result.total !== null) {
    const pill = result.overBy > 0
      ? '<span class="finder-pill finder-pill--over">Closest match — ' + escapeHtml(formatPrice(result.overBy)) + ' over your budget</span>'
      : '<span class="finder-pill finder-pill--ok">Within your ' + escapeHtml(FINDER_LABELS.budget[values.budget]) + ' budget</span>';
    totalHtml = '<div class="finder-total"><span>Estimated total ' + pill + '</span><strong>' + escapeHtml(formatPrice(result.total)) + '</strong></div>' +
      '<p class="finder-total-note">Approximate total. Amazon prices are reference prices and AliExpress prices were checked 1 Jan 2027 (shipping may be extra) — the final price is confirmed on the retailer\'s website.</p>';
  }
  const noteHtml = result.note ? '<p class="finder-note">' + escapeHtml(result.note) + '</p>' : '';
  container.innerHTML = '<div class="finder-results-head"><h3 class="finder-results-title">Your recommended setup</h3>' +
    '<p class="finder-results-sub">Built from your answers: ' + escapeHtml(answers) + '. Change any answer and press “Update my setup” to see a different setup.</p></div>' +
    noteHtml + '<div class="finder-product-list">' + items + '</div>' + totalHtml;
  container.querySelectorAll('[data-view-product]').forEach((btn) => {
    btn.addEventListener('click', () => openProductModal(btn.getAttribute('data-view-product')));
  });
  refreshIcons();
}

function bindFinder() {
  const form = $('#finderForm');
  const submitBtn = $('#finderSubmitBtn');
  const restartBtn = $('#finderRestartBtn');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const values = {
      purpose: String(data.get('finderPurpose') || 'general'),
      budget: String(data.get('finderBudget') || '500-1000'),
      type: String(data.get('finderType') || 'laptop'),
      level: String(data.get('finderLevel') || 'beginner')
    };
    const result = runFinder(values);
    renderFinderResults(result, values);
    if (restartBtn) restartBtn.hidden = false;
    if (submitBtn) submitBtn.textContent = 'Update my setup';
    refreshIcons();
  });
  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      const container = $('#finderResults');
      if (container) container.innerHTML = '';
      if (restartBtn) restartBtn.hidden = true;
      if (submitBtn) {
        submitBtn.innerHTML = '<i data-lucide="sparkles" aria-hidden="true"></i> Show my setup';
        refreshIcons();
      }
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

/* --------------------------------------------------------------------------
   20. AI tools directory
   -------------------------------------------------------------------------- */
function renderAITools() {
  const grid = $('#aiToolsGrid');
  const emptyState = $('#aiToolsEmptyState');
  if (!grid) return;
  const filtered = AI_TOOLS.filter((tool) => {
    if (state.aiFilters.category !== 'all' && tool.category !== state.aiFilters.category) return false;
    if (state.aiFilters.pricing !== 'all') {
      const matchesPricing = tool.pricing === state.aiFilters.pricing || (state.aiFilters.pricing === 'Free trial' && tool.pricing === 'Freemium');
      if (!matchesPricing) return false;
    }
    return true;
  });
  if (filtered.length === 0) { grid.innerHTML = ''; if (emptyState) emptyState.hidden = false; return; }
  grid.innerHTML = filtered.map((tool) =>
    '<article class="ai-tool-card">' +
      '<div class="ai-tool-head">' +
        '<div class="ai-tool-logo" aria-hidden="true"><i data-lucide="' + escapeHtml(tool.icon || 'sparkles') + '"></i></div>' +
        '<div><p class="ai-tool-name">' + escapeHtml(tool.name) + '</p><p class="ai-tool-cat">' + escapeHtml(tool.category) + '</p></div>' +
      '</div>' +
      '<p class="ai-tool-desc">' + escapeHtml(tool.description) + '</p>' +
      '<div class="ai-tool-meta"><span class="ai-tool-tag">' + escapeHtml(tool.pricing) + '</span>' + (tool.freePlan ? '<span class="ai-tool-tag ai-tool-tag--free">Free plan</span>' : '') + (tool.affiliateStatus === 'verified' ? '<span class="ai-tool-tag ai-tool-tag--affiliate">Affiliate</span>' : '') + '</div>' +
      '<div class="ai-tool-footer"><a href="' + escapeHtml(tool.affiliateStatus === 'verified' && tool.affiliateUrl ? tool.affiliateUrl : tool.website) + '" class="btn btn-outline" data-item-name="' + escapeHtml(tool.name) + '" data-retailer="' + escapeHtml(tool.name) + '" target="_blank" rel="' + (tool.affiliateStatus === 'verified' && tool.affiliateUrl ? 'sponsored noopener noreferrer' : 'noopener noreferrer') + '">Visit website <i data-lucide="external-link" aria-hidden="true"></i></a></div>' +
    '</article>'
  ).join('');
  if (emptyState) emptyState.hidden = true;
  refreshIcons();
}

function bindAITools() {
  const categoryFilter = $('#aiCategoryFilter');
  if (categoryFilter) categoryFilter.addEventListener('change', (e) => { state.aiFilters.category = e.target.value; renderAITools(); });
  const pricingFilter = $('#aiPricingFilter');
  if (pricingFilter) pricingFilter.addEventListener('change', (e) => { state.aiFilters.pricing = e.target.value; renderAITools(); });
  const resetBtn = $('#aiToolsResetBtn');
  const emptyResetBtn = $('#aiToolsEmptyResetBtn');
  const reset = () => {
    state.aiFilters = { category: 'all', pricing: 'all' };
    if (categoryFilter) categoryFilter.value = 'all';
    if (pricingFilter) pricingFilter.value = 'all';
    renderAITools();
  };
  if (resetBtn) resetBtn.addEventListener('click', reset);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', reset);
}

/* --------------------------------------------------------------------------
   21. Bundles
   -------------------------------------------------------------------------- */
function renderBundles() {
  const grid = $('#bundlesGrid');
  const emptyState = $('#bundlesEmptyState');
  if (!grid) return;
  try {
    const html = BUNDLES.map((bundle) => {
      const products = bundle.productIds.map((id) => getProductById(id)).filter(Boolean);
      if (products.length === 0) return '';
      const productRows = products.map((p) => {
        const best = getBestOffer(p);
        const buyUrl = buildAmazonUrl(p);
        const buyLink = buyUrl ? ' <a class="bundle-buy-link" href="' + escapeHtml(buyUrl) + '" target="_blank" rel="sponsored noopener noreferrer" aria-label="Buy ' + escapeHtml(p.name) + ' on Amazon (opens in new tab)">Check Latest Price on Amazon</a>' : '';
        return '<div class="bundle-product"><span class="bundle-product-name">' + escapeHtml(p.name) + buyLink + '</span><span class="bundle-product-price">' + (best ? 'Check latest price' : '—') + '</span></div>';
      }).join('');
      const allHavePrices = products.every((p) => getBestOffer(p));
      const totalUSD = allHavePrices ? products.reduce((sum, p) => sum + getBestOffer(p).priceUSD, 0) : null;
      const totalHtml = totalUSD !== null
        ? '<div class="bundle-total"><span>Estimated total</span><strong>' + escapeHtml(formatPrice(totalUSD)) + '</strong></div><p class="bundle-note">Estimated total from reference prices checked 4 Dec 2026; confirm the final price on the retailer\'s site.</p>'
        : '<div class="bundle-total"><span>Total unavailable</span><strong>—</strong></div><p class="bundle-note">A reliable price for every product is required.</p>';
      return '<article class="bundle-card"><span class="bundle-tag">' + escapeHtml(bundle.tag) + '</span><h3 class="bundle-title">' + escapeHtml(bundle.title) + '</h3><p class="bundle-desc">' + escapeHtml(bundle.description) + '</p><div class="bundle-products">' + productRows + '</div>' + totalHtml + '</article>';
    }).filter(Boolean).join('');
    grid.innerHTML = html;
    if (emptyState) emptyState.hidden = true;
    const sec=document.getElementById('bundles'); if(sec) sec.hidden = !html;
  } catch (err) { grid.innerHTML = ''; const sec=document.getElementById('bundles'); if(sec) sec.hidden = true; }
}

/* --------------------------------------------------------------------------
   22. Guides
   -------------------------------------------------------------------------- */
function openGuideModal(guideId) {
  const guide = GUIDES[guideId];
  if (!guide) return;
  const modal = $('#guideModal');
  if (!modal) return;
  lastFocusedEl = document.activeElement;
  $('#guideModalTitle').textContent = guide.title;
  $('#guideModalMeta').textContent = guide.tag + ' · ' + guide.readTime;
  $('#guideModalBody').innerHTML = guide.body;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = $('#guideModalClose');
  if (closeBtn) closeBtn.focus();
}

function bindGuides() {
  $$('[data-guide-id]').forEach((btn) => {
    btn.addEventListener('click', () => openGuideModal(btn.getAttribute('data-guide-id')));
  });
}

/* --------------------------------------------------------------------------
   23. Info modal
   -------------------------------------------------------------------------- */
const INFO_CONTENT = {
  selection: { title: 'How We Select Products', body: '<p>Product selection at TechVault AI considers technical specifications, practical requirements, and the needs of our target audiences: students, developers, AI enthusiasts, gamers, creators, and everyday technology buyers.</p><p>We do not accept payment to influence product rankings. Where affiliate relationships exist, they are disclosed clearly and do not affect product selection or ranking.</p><p>We do not claim independent lab testing unless it has genuinely been performed. Information about specifications and offers is drawn from public sources and clearly labelled.</p>' },
  affiliate: { title: 'Affiliate Disclosure', body: '<p>TechVault AI participates in the Amazon Associates affiliate program. When you purchase through a qualifying link on this site, we may earn a commission — this does not increase the price you pay.</p><p>Affiliate buttons are only displayed for products where a valid, approved affiliate URL has been configured. Products without an approved link show a neutral "Retailer links coming soon" notice instead.</p><p>Affiliate relationships do not determine our product rankings. Product selection is based on specifications, practical fit, and the needs of our target audiences.</p>' },
  editorial: { title: 'Editorial Policy', body: '<p>Our editorial content focuses on practical buying guidance and technical explanation. We avoid unsupported performance claims and clearly label sample or estimated data.</p><p>We do not fabricate authors, testing credentials, or research claims. Where information is uncertain, we say so explicitly.</p><p>Corrections and reader feedback are welcomed through the contact page.</p>' },
  privacy: { title: 'Privacy Policy', body: '<p>This site stores wishlist, comparison, and currency preferences in your browser\'s localStorage only.</p><p>If you subscribe to the newsletter, your email address is sent to our form provider so your subscription can be processed. Questions you type into the AI assistant are sent to a cloud service, which generates the reply.</p><p>Fonts and icons are loaded from third-party content delivery networks. This site uses Google Analytics to count visits and outbound affiliate clicks; it does not load advertising trackers.</p><p>Outbound affiliate links (Amazon) use standard affiliate tracking parameters so the destination retailer can credit purchases. These links open in a new tab and are marked <code>rel="sponsored noopener noreferrer"</code>.</p>' },
  terms: { title: 'Terms & Conditions', body: '<p>Prices, offers, and availability shown on this site are checked against retailer listings, and each offer shows the date it was last checked where available. Prices can change at any time; the price shown on the retailer\'s website at checkout is the final price.</p><p>Product specifications are provided for reference. Always verify details with the manufacturer or retailer before purchasing.</p><p>Affiliate buttons open the retailer\'s product page in a new tab. TechVault AI does not process transactions or handle payments.</p>' },
  contact: { title: 'Contact', body: '<p>The fastest way to reach the TechVault AI team is through our social channels — Instagram, Facebook, and Pinterest. The links are in the footer of every page.</p><p>Send us a direct message there with questions, corrections, or product suggestions.</p>' }
};

function openInfoModal(key) {
  const content = INFO_CONTENT[key];
  if (!content) return;
  const modal = $('#infoModal');
  if (!modal) return;
  lastFocusedEl = document.activeElement;
  $('#infoModalTitle').textContent = content.title;
  $('#infoModalBody').innerHTML = content.body;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const closeBtn = $('#infoModalClose');
  if (closeBtn) closeBtn.focus();
}

function bindPolicyLinks() {
  $$('[data-policy]').forEach((btn) => {
    btn.addEventListener('click', () => openInfoModal(btn.getAttribute('data-policy')));
  });
  $$('[data-placeholder-url]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const network = link.getAttribute('data-placeholder-url');
      showToast(network + ' profile is a placeholder. Replace it with the official URL before launch.', 'warning');
    });
  });
}

/* --------------------------------------------------------------------------
   24. Currency
   -------------------------------------------------------------------------- */
function applyCurrency() {
  const select = $('#currencySelect');
  if (select) select.value = state.currency;
  const priceHint = $('#priceHint');
  if (priceHint) priceHint.textContent = 'Prices shown in ' + state.currency + '.';
  const priceMin = $('#filterPriceMin');
  const priceMax = $('#filterPriceMax');
  if (priceMin) { priceMin.value = ''; priceMin.placeholder = 'Min (' + CURRENCY_SYMBOLS[state.currency] + ')'; }
  if (priceMax) { priceMax.value = ''; priceMax.placeholder = 'Max (' + CURRENCY_SYMBOLS[state.currency] + ')'; }
  state.filters.priceMin = '';
  state.filters.priceMax = '';
  renderProducts();
  renderTrending();
  renderWishlist();
  renderCompare();
  renderBundles();
  renderAITools();
  refreshIcons();
}

function bindCurrency() {
  const select = $('#currencySelect');
  if (!select) return;
  select.value = state.currency;
  select.addEventListener('change', (e) => {
    state.currency = e.target.value;
    saveCurrency();
    applyCurrency();
    showToast('Display currency set to ' + state.currency, 'success');
  });
}

/* --------------------------------------------------------------------------
   25. Newsletter
   -------------------------------------------------------------------------- */
function bindNewsletter() {
  const form = $('#newsletterForm');
  const status = $('#newsletterStatus');
  const submitBtn = $('#newsletterSubmitBtn');
  const emailInput = $('#newsletterEmail');
  
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = (emailInput?.value || '').trim();
    status.className = 'newsletter-status';

    // Validation
    if (!email) {
      status.textContent = 'Please enter your email address.';
      status.classList.add('is-error');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.classList.add('is-error');
      return;
    }

    // UI Loading state
    if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Subscribing...'; }

    // Sending data to your Formspree URL
    fetch('https://formspree.io/f/xyeeaorb', {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email })
    })
    .then(response => {
      if (response.ok) {
        status.textContent = 'Success! You are now subscribed to TechVault AI.';
        status.classList.add('is-success');
        form.reset();
      } else {
        status.textContent = 'Oops! There was a problem. Please try again.';
        status.classList.add('is-error');
      }
    })
    .catch(error => {
      status.textContent = 'Network error. Please try again later.';
      status.classList.add('is-error');
    })
    .finally(() => {
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Subscribe'; }
    });
  });
}

/* --------------------------------------------------------------------------
   26. Navigation
   -------------------------------------------------------------------------- */
function bindNavigation() {
  const toggle = $('#mobileMenuToggle');
  const mobileNav = $('#mobileNav');
  if (!toggle || !mobileNav) return;
  toggle.addEventListener('click', () => {
    const isHidden = mobileNav.hidden;
    mobileNav.hidden = !isHidden;
    toggle.setAttribute('aria-expanded', String(isHidden));
    toggle.innerHTML = '<i data-lucide="' + (isHidden ? 'x' : 'menu') + '" aria-hidden="true"></i>';
    refreshIcons();
  });
  $$('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML = '<i data-lucide="menu" aria-hidden="true"></i>';
      refreshIcons();
    });
  });
  const navSearchBtn = $('#navSearchBtn');
  if (navSearchBtn) {
    navSearchBtn.addEventListener('click', () => {
      const products = $('#products');
      if (products) products.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => { const input = $('#filterSearchInput'); if (input) input.focus(); }, 400);
    });
  }
  const goToCategory = (cat) => {
    if (cat === 'AI Software & Tools') {
      const ai = $('#ai-tools');
      if (ai) ai.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const select = $('#filterCategory');
    if (select && cat) { select.value = cat; state.filters.category = cat; renderProducts(); }
    const products = $('#products');
    if (products) products.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  $$('[data-category-link]').forEach((link) => {
    link.addEventListener('click', (e) => { e.preventDefault(); goToCategory(link.getAttribute('data-category-link')); });
  });
  $$('.category-card[data-category]').forEach((card) => {
    card.addEventListener('click', (e) => { e.preventDefault(); goToCategory(card.getAttribute('data-category')); });
  });
}

/* --------------------------------------------------------------------------
   27. Scroll spy
   -------------------------------------------------------------------------- */
function setActiveNav(id) {
  $$('.nav-link, .mobile-nav-link').forEach((link) =>
    link.classList.toggle('is-active', link.getAttribute('href') === '#' + id));
  const heartBtn = $('#navWishlistBtn');
  if (heartBtn) {
    heartBtn.classList.toggle('is-active', id === 'wishlist');
    if (id === 'wishlist') heartBtn.setAttribute('aria-current', 'true');
    else heartBtn.removeAttribute('aria-current');
  }
}

function bindScrollSpy() {
  const sections = ['home', 'categories', 'trending', 'products', 'finder', 'compare', 'wishlist', 'bundles', 'aliexpress-picks', 'ai-tools', 'guides'];
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      setActiveNav(entry.target.id);
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
  sections.forEach((id) => { const el = document.getElementById(id); if (el) observer.observe(el); });
  if (window.location.hash === '#wishlist') setActiveNav('wishlist');
}

/* --------------------------------------------------------------------------
   28. Footer year
   -------------------------------------------------------------------------- */
function setFooterYear() {
  const el = $('#footerYear');
  if (el) el.textContent = String(new Date().getFullYear());
}

/* --------------------------------------------------------------------------
   29. Phase 4: Live Price Fetching
   -------------------------------------------------------------------------- */
async function fetchLivePrices() {
  const API_URL = 'https://techsania.saniasarwar0007.workers.dev/'; 
  
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error('Network response was not ok');
    
    const livePrices = await response.json();
    
    PRODUCTS.forEach(product => {
      if (livePrices[product.amazonAsin]) {
        const newPrice = livePrices[product.amazonAsin];
        product.priceUSD = newPrice; 
        
        const amazonOffer = product.offers.find(o => o.retailer === 'Amazon');
        if (amazonOffer) amazonOffer.priceUSD = newPrice;
      }
    });

    renderProducts();
    renderTrending();
    renderBundles();
    console.log('Live prices updated successfully!');
    
  } catch (error) {
    console.error('Failed to fetch live prices. Using static data.', error);
  }
}

/* --------------------------------------------------------------------------
   30. Phase 5: AI Product Discovery
   -------------------------------------------------------------------------- */
/* Site brain: a catalogue assistant that lives in this file, so the chat
   always answers from the site's real data — every product, price and AI
   tool — even when the AI worker is slow or unavailable. It understands
   greetings, cheapest/most-expensive questions, budgets, categories,
   product details, comparisons and AI-tool questions. */
function brainMoney(n) {
  return '$' + (Number.isInteger(n) ? String(n) : n.toFixed(2));
}
function brainTokens(s) {
  return String(s || '').toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2);
}
/* Distinctive name tokens per product (tokens that appear in only one
   product's name/brand), so "airtag" or "macbook" identifies one product.
   Matching is word-based, never raw substring — otherwise "air" inside
   "airtag" would wrongly match the MacBook Air. */
const BRAIN_STOP = ['apple', 'amazon', 'with', 'wireless', 'smart', 'inch', 'the', 'and', 'for'];
function brainWordSet(s) {
  return new Set(brainTokens(s));
}
function brainTokenHit(set, t) {
  return set.has(t) || set.has(t + 's') || (t.length > 3 && t.endsWith('s') && set.has(t.slice(0, -1)));
}
function brainProductKeys(p, all) {
  const toks = [...new Set(brainTokens(p.name + ' ' + p.brand).filter((t) => !BRAIN_STOP.includes(t)))];
  const rare = toks.filter((t) => all.filter((q) => brainTokens(q.name + ' ' + q.brand).includes(t)).length === 1);
  return { toks, rare };
}
function brainFindProducts(text) {
  const set = brainWordSet(text);
  const found = [];
  PRODUCTS.forEach((p) => {
    const keys = brainProductKeys(p, PRODUCTS);
    const hits = keys.toks.filter((t) => brainTokenHit(set, t)).length;
    const rareHit = keys.rare.some((t) => brainTokenHit(set, t));
    if (hits >= 2 || rareHit) found.push(p);
  });
  return found;
}
const BRAIN_CATEGORIES = [
  { words: ['laptop', 'notebook', 'macbook', 'ultrabook'], test: (p) => /laptop/i.test(p.category + ' ' + p.type) },
  { words: ['headphone', 'headphones', 'over-ear', 'over ear'], test: (p) => /headphone/i.test(p.type) || (p.keywords || []).includes('headphones') },
  { words: ['earbud', 'earbuds', 'earpods', 'airpods', 'in-ear', 'in ear'], test: (p) => /earbud|earpod|airpod/i.test(p.name) || (p.keywords || []).includes('earbuds') },
  { words: ['speaker', 'echo', 'smart speaker', 'alexa'], test: (p) => /speaker|echo/i.test(p.type + ' ' + p.name) },
  { words: ['tablet', 'ipad'], test: (p) => /tablet|ipad/i.test(p.type + ' ' + p.name) },
  { words: ['tracker', 'airtag', 'tracking', 'find my', 'lost'], test: (p) => /track/i.test(p.type + ' ' + p.name) || (p.keywords || []).includes('tracker') },
  { words: ['streaming', 'fire tv', 'tv stick', 'firestick'], test: (p) => /stream/i.test(p.category + ' ' + p.type + ' ' + p.name) },
  { words: ['phone', 'iphone', 'smartphone'], test: (p) => /phone/i.test(p.type + ' ' + p.name) },
  { words: ['watch', 'smartwatch'], test: (p) => /watch/i.test(p.type + ' ' + p.name) },
  { words: ['gaming', 'console', 'playstation', 'xbox'], test: (p) => /gaming|console/i.test(p.category + ' ' + p.type) },
  { words: ['camera'], test: (p) => /camera/i.test(p.type + ' ' + p.name) }
];
function brainCategory(text) {
  const set = brainWordSet(text);
  for (const c of BRAIN_CATEGORIES) {
    const hit = c.words.some((w) => (w.includes(' ') || w.includes('-')) ? text.includes(w) : brainTokenHit(set, w));
    if (hit) return PRODUCTS.filter(c.test);
  }
  return null;
}
const BRAIN_TOOL_NEEDS = [
  { words: ['video'], cat: 'AI Video Generation' },
  { words: ['voice', 'audio', 'text to speech', 'narration'], cat: 'AI Voice & Audio' },
  { words: ['writing', 'write', 'essay', 'grammar'], cat: 'AI Writing' },
  { words: ['coding', 'code', 'programming', 'developer'], cat: 'AI Coding' },
  { words: ['image', 'photo', 'art', 'picture', 'drawing'], cat: 'AI Image Generation' },
  { words: ['design', 'logo', 'ui'], cat: 'AI Design' },
  { words: ['research', 'search', 'answers'], cat: 'AI Research' },
  { words: ['automation', 'automate', 'workflow', 'zapier'], cat: 'AI Automation' },
  { words: ['notes', 'productivity', 'organize'], cat: 'AI Productivity' },
  { words: ['chatbot', 'chat', 'assistant', 'conversation'], cat: 'AI Chatbots' }
];
function brainTools(text, wantsFree) {
  const set = brainWordSet(text);
  let list = null;
  for (const n of BRAIN_TOOL_NEEDS) {
    const hit = n.words.some((w) => w.includes(' ') ? text.includes(w) : brainTokenHit(set, w));
    if (hit) { list = AI_TOOLS.filter((t) => t.category === n.cat); break; }
  }
  if (!list && /ai tool|ai app|ai software|artificial intelligence/.test(text)) list = AI_TOOLS.slice();
  if (!list) return null;
  if (wantsFree) {
    const free = list.filter((t) => t.freePlan);
    if (free.length) list = free.concat(list.filter((t) => !t.freePlan));
  }
  return list.slice(0, 4);
}
function brainProductLine(p) {
  return '**' + p.name + '** — ' + brainMoney(p.priceUSD) + '\n' + p.bestFor;
}
function brainProductDetail(p) {
  const specs = Object.entries(p.specs || {}).slice(0, 3).map(([k, v]) => k + ': ' + v).join(' · ');
  const pros = (p.pros || []).slice(0, 3).map((x) => '• ' + x).join('\n');
  return '**' + p.name + '** — ' + brainMoney(p.priceUSD) + '\n' + p.description + '\n\n**Best for:** ' + p.bestFor + '\n\n**Why people like it:**\n' + pros + (specs ? '\n\n**Key specs:** ' + specs : '') + '\n\nTap "View" on the card below for full specs, pros and cons — or "Amazon" to see the final price and buy.';
}
/* Voice / text-to-speech questions are answered straight from the site
   catalogue, before the AI worker is consulted, so the directory's voice
   tool is never missed. Product questions (laptops, headphones, cheapest
   product, etc.) do not match and keep the existing path. */
function voiceToolAnswer(message) {
  const text = ' ' + String(message || '').toLowerCase().replace(/\s+/g, ' ') + ' ';
  const named = /\b(elevenlabs|eleven labs)\b/.test(text);
  const hardware = /\b(laptop|notebook|macbook|headphones?|earbuds?|earpods?|airpods?|speaker|tablet|ipad|phone|iphone|smartphone|watch|smartwatch|camera|console)\b/.test(text)
    || /\b(cheapest|best|top)\s+product\b/.test(text);
  if (hardware && !named) return null;
  const voiceIntent = named
    || /\b(text[-\s]to[-\s]speech|tts|speech synthesis|voice cloning|clone (my |a )?voice|voice clone)\b/.test(text)
    || /\b(ai voice|voice ai|ai speech|speech ai|ai narration|ai dubbing|voice ?over)\b/.test(text)
    || /\b(voice|speech|narration|dubbing)\s+(tool|app|software|platform|service|generator|generation)\b/.test(text)
    || /\b(tool|app|software|platform|service)s?\b[^.?!]{0,40}\b(voice|speech|narration|dubbing)\b/.test(text);
  if (!voiceIntent) return null;
  const tool = AI_TOOLS.find((t) => t.id === 'elevenlabs');
  if (!tool) return null;
  const url = tool.affiliateStatus === 'verified' && tool.affiliateUrl ? tool.affiliateUrl : tool.website;
  let answerText = 'For AI voice and text-to-speech, the tool in our directory is **' + tool.name + '** (' + tool.category + ', ' + tool.pricing + ') — ' + tool.description
    + '\n\nKey features: ' + tool.features.join(', ') + '.'
    + (tool.freePlan ? ' It has a free plan, so you can try it before paying.' : '')
    + '\n\nTap "Visit" below to open ' + tool.name + ': ' + url;
  if (tool.affiliateStatus === 'verified' && tool.affiliateUrl) {
    answerText += '\n\nFull honesty: that is our affiliate link, so if you sign up or buy through it we may earn a small commission — it never changes the price you pay.';
  }
  return { text: answerText, products: [], tools: [tool] };
}
function siteBrain(message) {
  const raw = String(message || '');
  const text = ' ' + raw.toLowerCase().replace(/\s+/g, ' ') + ' ';
  const byPriceAsc = PRODUCTS.slice().sort((a, b) => a.priceUSD - b.priceUSD);
  const priceNote = '\n\n(Prices are from our catalogue — the final price is always shown on Amazon.)';

  if (/\b(hi|hello|hey|salam|assalam|aoa)\b/.test(text) || text.includes('how are you') || text.includes('how r u')) {
    return { text: 'Hello! I\'m the TechVault AI assistant — I know every product and AI tool on this site, with real prices.\n\nYou can ask me things like:\n• "What is the cheapest product?"\n• "Show me earbuds under $50"\n• "Compare AirPods Pro 3 vs Beats Solo 4"\n• "Which AI tool is best for video editing?"\n\nWhat are you looking for today?', products: [], tools: [] };
  }
  if (/\b(thank|thanks|shukriya)\b/.test(text)) {
    return { text: 'You\'re welcome! If you need anything else — a price, a comparison, or a recommendation — just ask.', products: [], tools: [] };
  }
  if (/\b(bye|goodbye|allah hafiz)\b/.test(text)) {
    return { text: 'Goodbye, and happy shopping! Come back any time — I\'ll be here to help you compare products and prices.', products: [], tools: [] };
  }

  const voiceAnswer = voiceToolAnswer(raw);
  if (voiceAnswer) return voiceAnswer;

  let budget = null;
  const m1 = text.match(/\$\s?(\d[\d,]*)/);
  const m2 = text.match(/(?:under|below|less than|max(?:imum)?|up to|within|budget(?: of)?|around|about)\s?\$?\s?(\d[\d,]*)/);
  if (m1) budget = parseInt(m1[1].replace(/,/g, ''), 10);
  else if (m2) budget = parseInt(m2[1].replace(/,/g, ''), 10);

  const named = brainFindProducts(text);
  const inCategory = brainCategory(text);
  const wantsCheap = /(cheap|cheapest|sasta|lowest|least expensive|most affordable)/.test(text);
  const wantsPremium = /(most expensive|premium|flagship|high.?end|best quality)/.test(text);

  if (named.length >= 2 || text.includes(' vs ') || text.includes('compare')) {
    if (named.length >= 2) {
      const a = named[0], b = named[1];
      const diff = Math.abs(a.priceUSD - b.priceUSD);
      const cheaper = a.priceUSD <= b.priceUSD ? a : b;
      const cmp = '**' + a.name + '** (' + brainMoney(a.priceUSD) + ') vs **' + b.name + '** (' + brainMoney(b.priceUSD) + ')\n\n' +
        '**' + a.name + '** is best for: ' + a.bestFor + '\nTop points: ' + (a.pros || []).slice(0, 2).join('; ') + '\n\n' +
        '**' + b.name + '** is best for: ' + b.bestFor + '\nTop points: ' + (b.pros || []).slice(0, 2).join('; ') + '\n\n' +
        '**' + cheaper.name + '** is ' + brainMoney(diff) + ' cheaper.' + priceNote;
      return { text: cmp, products: [a, b], tools: [] };
    }
  }

  if (wantsCheap) {
    const pool = (inCategory && inCategory.length ? inCategory : byPriceAsc).slice().sort((a, b) => a.priceUSD - b.priceUSD);
    const picks = pool.slice(0, 3);
    return { text: 'Here are the most affordable picks' + (inCategory && inCategory.length ? ' in that category' : ' on our whole site') + ':\n\n' + picks.map(brainProductLine).join('\n\n') + priceNote, products: picks, tools: [] };
  }
  if (wantsPremium) {
    const pool = (inCategory && inCategory.length ? inCategory : PRODUCTS).slice().sort((a, b) => b.priceUSD - a.priceUSD);
    const picks = pool.slice(0, 3);
    return { text: 'Here are the premium picks:\n\n' + picks.map(brainProductLine).join('\n\n') + priceNote, products: picks, tools: [] };
  }

  if (named.length === 1) {
    const p = named[0];
    let detail = brainProductDetail(p);
    if (budget !== null && p.priceUSD > budget) {
      detail += '\n\nNote: this one is above the ' + brainMoney(budget) + ' budget you mentioned — its current catalogue price is ' + brainMoney(p.priceUSD) + '.';
    }
    return { text: detail, products: [p], tools: [] };
  }

  if (inCategory && inCategory.length) {
    let pool = inCategory.slice().sort((a, b) => a.priceUSD - b.priceUSD);
    if (budget !== null) pool = pool.filter((p) => p.priceUSD <= budget);
    if (pool.length === 0) {
      const closest = inCategory.slice().sort((a, b) => a.priceUSD - b.priceUSD)[0];
      return { text: 'Nothing in that category is under ' + brainMoney(budget) + ' right now. The closest option is:\n\n' + brainProductLine(closest) + priceNote, products: [closest], tools: [] };
    }
    const picks = pool.slice(0, 4);
    const intro = budget !== null ? 'Here is what we have in that category under ' + brainMoney(budget) + ':' : 'Here is what we have in that category:';
    return { text: intro + '\n\n' + picks.map(brainProductLine).join('\n\n') + priceNote, products: picks, tools: [] };
  }

  const tools = brainTools(text, /\bfree\b/.test(text));
  if (tools && tools.length) {
    const lines = tools.map((t) => '**' + t.name + '** (' + t.category + ', ' + t.pricing + ') — ' + t.description);
    return { text: 'From the AI tools directory on this site:\n\n' + lines.join('\n\n') + '\n\nTap "Visit" under a tool to open it.', products: [], tools };
  }

  if (/(how to buy|how can i buy|how do i buy|order|shipping|delivery|deliver|payment|pay for)/.test(text)) {
    return { text: 'Buying is simple:\n\n1. Pick a product and tap **View Details** to see full specs, pros and cons.\n2. Tap the **Amazon** button — you\'ll go to that product\'s Amazon page with the final price.\n3. Complete your purchase on Amazon as usual.\n\nFull honesty: TechVault AI is an Amazon Associate, so if you buy through our links we may earn a small commission — it never changes the price you pay.', products: [], tools: [] };
  }
  if (/(what is techvault|about (this|your) (site|website)|who are you|what do you (do|sell))/.test(text)) {
    return { text: 'TechVault AI is a curated tech store: **' + PRODUCTS.length + ' hand-picked products** (laptops, headphones, earbuds, tablets, smart home and more) plus a directory of **' + AI_TOOLS.length + ' AI tools**. Every product page has full specs, honest pros and cons, and an Amazon offer. Ask me for the cheapest product, a budget pick, or a comparison — I\'ll put the best options right here.', products: byPriceAsc.slice(0, 3), tools: [] };
  }

  if (budget !== null) {
    const pool = byPriceAsc.filter((p) => p.priceUSD <= budget);
    if (pool.length === 0) {
      const cheapest = byPriceAsc[0];
      return { text: 'Nothing on the site is under ' + brainMoney(budget) + ' right now. Our cheapest product is:\n\n' + brainProductLine(cheapest) + priceNote, products: [cheapest], tools: [] };
    }
    const picks = pool.slice(0, 4);
    return { text: 'Here are our products under ' + brainMoney(budget) + ':\n\n' + picks.map(brainProductLine).join('\n\n') + priceNote, products: picks, tools: [] };
  }

  const words = brainTokens(raw);
  const scored = PRODUCTS.map((p) => {
    const hay = (p.name + ' ' + p.brand + ' ' + p.category + ' ' + p.type + ' ' + (p.keywords || []).join(' ')).toLowerCase();
    let score = 0;
    words.forEach((w) => { if (hay.includes(w)) score += 1; });
    return { p, score };
  }).filter((x) => x.score > 0).sort((a, b) => b.score - a.score || a.p.priceUSD - b.p.priceUSD);
  if (scored.length) {
    const picks = scored.slice(0, 3).map((x) => x.p);
    return { text: 'Here are the best matches from our catalogue:\n\n' + picks.map(brainProductLine).join('\n\n') + priceNote, products: picks, tools: [] };
  }

  return { text: 'I couldn\'t find an exact match for that in our catalogue yet — but I can help with prices, comparisons and recommendations. Here are our most affordable products to get you started, or ask me about laptops, headphones, earbuds, tablets, smart home, or AI tools.', products: byPriceAsc.slice(0, 3), tools: [] };
}
function localAIReply(message) {
  return siteBrain(message).text;
}
function chatProductCard(p) {
  const amazon = buildAmazonUrl(p);
  return '<div style="display:flex;gap:10px;align-items:center;background:var(--color-bg);border:1px solid var(--color-border);border-radius:10px;padding:8px;">' +
    '<img src="' + escapeHtml(p.image) + '" alt="" style="width:56px;height:56px;object-fit:cover;border-radius:8px;flex:none;">' +
    '<div style="flex:1;min-width:0;"><div style="font-weight:600;line-height:1.3;">' + escapeHtml(p.name) + '</div>' +
    '<div style="color:var(--color-accent);font-weight:700;">' + brainMoney(p.priceUSD) + '</div></div>' +
    '<div style="display:flex;flex-direction:column;gap:6px;flex:none;">' +
    '<button type="button" class="btn btn-primary" style="padding:6px 12px;font-size:0.85rem;" onclick="openProductModal(\'' + escapeHtml(p.id) + '\')">View</button>' +
    (amazon ? '<a href="' + escapeHtml(amazon) + '" target="_blank" rel="sponsored noopener noreferrer" class="btn btn-amazon" style="padding:6px 12px;font-size:0.85rem;text-align:center;">Amazon</a>' : '') +
    '</div></div>';
}
function chatToolLine(t) {
  const url = t.affiliateStatus === 'verified' && t.affiliateUrl ? t.affiliateUrl : t.website;
  const rel = t.affiliateStatus === 'verified' ? 'sponsored noopener noreferrer' : 'noopener noreferrer';
  return '<div style="display:flex;gap:10px;align-items:center;background:var(--color-bg);border:1px solid var(--color-border);border-radius:10px;padding:8px 10px;">' +
    '<div style="flex:1;min-width:0;"><span style="font-weight:600;">' + escapeHtml(t.name) + '</span> <span style="opacity:0.75;font-size:0.85rem;">' + escapeHtml(t.category) + ' · ' + escapeHtml(t.pricing) + '</span></div>' +
    '<a href="' + escapeHtml(url) + '" target="_blank" rel="' + rel + '" class="btn btn-primary" style="padding:6px 12px;font-size:0.85rem;flex:none;">Visit</a></div>';
}
function appendBotAnswer(chatHistory, answer) {
  const textHtml = escapeHtml(answer.text).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  let inner = '<div>' + textHtml + '</div>';
  if (answer.products && answer.products.length) {
    inner += '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">' + answer.products.map(chatProductCard).join('') + '</div>';
  }
  if (answer.tools && answer.tools.length) {
    inner += '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">' + answer.tools.map(chatToolLine).join('') + '</div>';
  }
  chatHistory.innerHTML += '<div style="align-self: flex-start; background: var(--color-bg); border: 1px solid var(--color-accent); padding: 10px 15px; border-radius: 10px; max-width: 85%; line-height: 1.5;">' + inner + '</div>';
}

let aiWorkerDown = false;
function bindAIDiscovery() {
  const form = $('#aiSearchForm');
  const input = $('#aiInput');
  const submitBtn = $('#aiSubmitBtn');
  const chatHistory = $('#aiChatHistory');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const message = input.value.trim();
    if (!message) return;

    chatHistory.innerHTML += `<div style="align-self: flex-end; background: var(--color-accent); color: white; padding: 10px 15px; border-radius: 10px; max-width: 80%;">${escapeHtml(message)}</div>`;
    input.value = '';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Thinking...';

    const loadingId = 'loading-' + Date.now();
    chatHistory.innerHTML += `<div id="${loadingId}" style="align-self: flex-start; background: var(--color-bg); border: 1px solid var(--color-border); padding: 10px 15px; border-radius: 10px; max-width: 80%;">AI is finding the best products...</div>`;

    /* Try the AI worker first, with a 9-second limit. If it is slow or
       down, the built-in site brain answers instead — and for the rest of
       this visit the brain answers instantly, so the chat never hangs. */
    let answer = voiceToolAnswer(message);
    if (!answer && !aiWorkerDown) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 9000);
        const response = await fetch('https://techsania.saniasarwar0007.workers.dev/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: ctrl.signal,
          body: JSON.stringify({
            message: message,
            products: PRODUCTS.map(p => ({ name: p.name, price: p.priceUSD, category: p.category, bestFor: p.bestFor })),
            tools: AI_TOOLS.map(t => ({ name: t.name, category: t.category, pricing: t.pricing }))
          })
        });
        clearTimeout(timer);
        const data = await response.json();
        if (data && data.reply) {
          answer = { text: data.reply, products: brainFindProducts(String(data.reply).toLowerCase()).slice(0, 3), tools: [] };
        } else {
          aiWorkerDown = true;
        }
      } catch (error) {
        aiWorkerDown = true;
      }
    }
    if (!answer) answer = siteBrain(message);
    const loadingEl = document.getElementById(loadingId);
    if (loadingEl) loadingEl.remove();
    appendBotAnswer(chatHistory, answer);

    submitBtn.disabled = false;
    submitBtn.textContent = 'Ask AI';
    chatHistory.scrollTop = chatHistory.scrollHeight;
  });
}

/* --------------------------------------------------------------------------
   31. Init (Must be the last block)
   -------------------------------------------------------------------------- */

function fillEmptyStates(){
  const set=(id,icon,title,text,btn)=>{const el=document.getElementById(id);if(el&&!el.children.length){el.innerHTML='<span class="empty-icon" aria-hidden="true"><i data-lucide="'+icon+'"></i></span><h3 class="empty-title">'+title+'</h3><p class="empty-text">'+text+'</p>'+btn;}};
  set('productEmptyState','search-x','No products match your filters','Try removing a filter, widening the price range, or searching with a different keyword.','<button type="button" class="btn btn-primary" id="emptyResetBtn">Reset all filters</button>');
  set('bundlesEmptyState','package-open','Bundles are unavailable right now','Please browse the full product catalogue in the meantime.','<a href="#products" class="btn btn-primary">Browse products</a>');
  set('aiToolsEmptyState','search-x','No AI tools match your filters','Reset the filters to browse the full directory.','<button type="button" class="btn btn-primary" id="aiToolsEmptyResetBtn">Reset filters</button>');
  const ml=document.getElementById('mobileNavList');
  if(ml&&!ml.children.length){const links=[['#home','Home'],['#products','Products'],['#categories','Categories'],['#compare','Compare'],['#ai-tools','AI Tools'],['#guides','Buying Guides'],['#wishlist','Wishlist'],['#finder','Setup Finder'],['#bundles','Setup Bundles']];ml.innerHTML=links.map(l=>'<li><a class="mobile-nav-link" href="'+l[0]+'">'+l[1]+'</a></li>').join('');}
}
function init() {
  fillEmptyStates();
  loadState();
  populateFilterDropdowns();
  updateWishlistCount();
  renderProducts();
  renderTrending();
  renderWishlist();
  renderCompare();
  renderBundles();
  renderAITools();
  setFooterYear();

  bindNavigation();
  bindHeroSearch();
  bindFilterControls();
  bindProductGridEvents();
  bindTrendingEvents();
  bindWishlistControls();
  bindAliWishlistButtons();
  bindCompareControls();
  bindFinder();
  bindAITools();
  bindGuides();
  bindPolicyLinks();
  bindCurrency();
  bindNewsletter();
  bindModalCloseHandlers();
  bindScrollSpy();

  // Phase 4 & 5 Calls
  bindAIDiscovery(); 
  fetchLivePrices(); 

  const categorySelect = $('#filterCategory');
  if (categorySelect) categorySelect.value = state.filters.category;

  refreshIcons();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
/* GA4 affiliate click tracking */
document.addEventListener('click', function (e) {
  var a = e.target.closest ? e.target.closest('a[href]') : null;
  if (!a || typeof window.gtag !== 'function') return;
  var url;
  try { url = new URL(a.href); } catch (err) { return; }
  var host = url.hostname.toLowerCase();
  var retailer = a.getAttribute('data-retailer') || '';
  var isAffiliate = false;
  if (host.indexOf('amazon.') !== -1) { retailer = 'Amazon'; isAffiliate = true; }
  else if (host.indexOf('aliexpress.') !== -1) { retailer = 'AliExpress'; isAffiliate = true; }
  else if (host === 'try.elevenlabs.io') { retailer = 'ElevenLabs'; isAffiliate = true; }
  else if (a.closest('.ai-tool-card') || a.classList.contains('bundle-buy-link')) { isAffiliate = true; }
  if (!isAffiliate) return;
  var item = a.getAttribute('data-item-name') || '';
  if (!item) {
    var card = a.closest('.ai-tool-card, .product-card, .bundle-product, article, li, div');
    var nameEl = card ? card.querySelector('.ai-tool-name, .product-name, .bundle-product-name, h3') : null;
    item = nameEl ? nameEl.textContent.replace(/Check Latest Price on Amazon|Buy on Amazon/g, '').trim() : (a.getAttribute('aria-label') || a.textContent.trim());
  }
  if (!retailer) retailer = host;
  window.gtag('event', 'affiliate_click', {
    item_name: item,
    retailer: retailer,
    link_url: a.href
  });
}, true);
