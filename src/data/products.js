// Local storefront catalog and static brand content for TAP OUT ACCESSORIES.
// Replace placeholder URLs with real product photography in /public/images/ when ready.

export const products = [
  // ==========================================
  // CHAINS
  // ==========================================
  {
    id: 'prod-1',
    slug: 'cuban-link-chain-silver',
    name: 'Cuban Link Chain – Silver',
    category: 'chains',
    price: 2499,
    comparePrice: 3299,
    material: '316L Stainless Steel',
    color: 'Silver',
    badge: 'Best Seller',
    rating: 4.8,
    reviewCount: 126,
    inStock: true,
    isNew: false,
    options: {
      label: 'Length',
      values: ['18 in', '20 in', '22 in', '24 in'],
    },
    images: [
      '/images/products/cuban-silver-1.jpg',
      '/images/products/cuban-silver-2.jpg',
      '/images/products/cuban-silver-3.jpg',
    ],
    description:
      'Forged from solid 316L surgical-grade steel, our signature 10mm Miami Cuban Link sits heavy on the collarbone with zero flex or hollow links. Hand-polished to a cold mirror sheen and locked down by a custom double-safety box clasp.',
    features: [
      '10mm heavyweight solid 316L stainless steel links',
      'Custom-machined box clasp with dual figure-eight safety locks',
      '100% sweatproof, waterproof, and non-tarnishing finish',
      'Hypoallergenic — zero nickel or green skin irritation',
    ],
  },
  {
    id: 'prod-2',
    slug: 'rope-chain-silver',
    name: 'Rope Chain – Silver',
    category: 'chains',
    price: 1799,
    comparePrice: 2399,
    material: '316L Stainless Steel',
    color: 'Silver',
    badge: null,
    rating: 4.6,
    reviewCount: 84,
    inStock: true,
    isNew: true,
    options: {
      label: 'Length',
      values: ['18 in', '20 in', '22 in', '24 in'],
    },
    images: [
      '/images/products/rope-silver-1.jpg',
      '/images/products/rope-silver-2.jpg',
      '/images/products/rope-silver-3.jpg',
    ],
    description:
      'Diamond-cut braided links catch low-light reflections from every angle without looking flashy. Built at an everyday 5mm gauge that wears razor-sharp solo over a black tee or stacked alongside a heavier Cuban.',
    features: [
      '5mm precision diamond-cut braided rope profile',
      'Reinforced lobster claw clasp engineered against snagging',
      'Marine-grade 316L steel resists shower steam and chlorine',
      'Smooth articulated drape that never kinks or twists',
    ],
  },
  {
    id: 'prod-3',
    slug: 'figaro-chain-gold-plated',
    name: 'Figaro Chain – Gold Plated',
    category: 'chains',
    price: 2199,
    comparePrice: 2999,
    material: 'Stainless Steel, 18K Gold Plating',
    color: 'Gold',
    badge: 'Sale',
    rating: 4.7,
    reviewCount: 95,
    inStock: true,
    isNew: false,
    options: {
      label: 'Length',
      values: ['18 in', '20 in', '22 in', '24 in'],
    },
    images: [
      '/images/products/figaro-gold-1.jpg',
      '/images/products/figaro-gold-2.jpg',
      '/images/products/figaro-gold-3.jpg',
    ],
    description:
      'Classic Italian three-short-one-long link rhythm armored in thick 5x PVD 18K gold bonding over stainless steel. Delivers warm championship gold tone without the fragile softness of hollow karat jewelry.',
    features: [
      '6.5mm flat-beveled Figaro pattern for crisp collar contact',
      '5-times vacuum PVD 18K gold plating — 10x tougher than electroplate',
      'Engraved TAP OUT ACCESSORIES clasp tag',
      'Water-resistant finish built for daily streetwear rotation',
    ],
  },
  {
    id: 'prod-4',
    slug: 'matte-black-curb-chain',
    name: 'Matte Black Curb Chain',
    category: 'chains',
    price: 1999,
    comparePrice: null,
    material: 'Stainless Steel, Matte Black PVD',
    color: 'Black',
    badge: 'New',
    rating: 4.5,
    reviewCount: 41,
    inStock: true,
    isNew: true,
    options: {
      label: 'Length',
      values: ['18 in', '20 in', '22 in', '24 in'],
    },
    images: [
      '/images/products/curb-black-1.jpg',
      '/images/products/curb-black-2.jpg',
      '/images/products/curb-black-3.jpg',
    ],
    description:
      'Stealth industrial armor. Beveled 7mm flat curb links coated in tactical matte-black titanium PVD for a zero-glare obsidian presence that commands attention without shouting.',
    features: [
      '7mm diamond-beveled curb profile with satin obsidian finish',
      'Industrial PVD vapor coating resists chipping and scratches',
      'Low-profile tactical clasp matched in matte black steel',
      'Balanced mid-weight feel for 24/7 wear',
    ],
  },

  // ==========================================
  // LOCKETS
  // ==========================================
  {
    id: 'prod-5',
    slug: 'gothic-t-photo-locket',
    name: 'Gothic "T" Photo Locket',
    category: 'lockets',
    price: 1699,
    comparePrice: 2199,
    material: 'Stainless Steel',
    color: 'Silver',
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 152,
    inStock: true,
    isNew: false,
    options: {
      label: 'Chain Length',
      values: ['20 in', '22 in', '24 in'],
    },
    images: [
      '/images/products/gothic-locket-1.jpg',
      '/images/products/gothic-locket-2.jpg',
      '/images/products/gothic-locket-3.jpg',
    ],
    description:
      'Keep what drives you close to the chest. Deep-relief oxidized black backgrounds make the raised Gothic "T" crest pop off the brushed steel case, opening on a precision micro-hinge to hold two custom photos.',
    features: [
      'Precision snap-lock locket chamber holds two die-cut photos',
      'Deep-embossed crest with hand-antiqued recess contrast',
      'Includes matching 3mm wheat chain in your selected length',
      'Solid stainless steel hinge engineered for thousands of opens',
    ],
  },
  {
    id: 'prod-6',
    slug: 'military-dog-tag-pendant-with-ball-chain',
    name: 'Military Dog Tag Pendant with Ball Chain',
    category: 'lockets',
    price: 1299,
    comparePrice: null,
    material: 'Stainless Steel',
    color: 'Silver',
    badge: null,
    rating: 4.6,
    reviewCount: 73,
    inStock: false, // Out of stock demo #1
    isNew: false,
    options: {
      label: 'Chain Length',
      values: ['20 in', '22 in', '24 in'],
    },
    images: [
      '/images/products/dog-tag-1.jpg',
      '/images/products/dog-tag-2.jpg',
      '/images/products/dog-tag-3.jpg',
    ],
    description:
      'Utilitarian heritage stripped down to pure cold steel. Cut from a thick 2.8mm brushed steel billet with chamfered chrome borders and paired with a heavy-gauge military bead chain.',
    features: [
      '2.8mm thick solid steel plate — never bends like stamped tin',
      'Brushed satin face framed by mirror-chamfered edges',
      'Heavy-duty 3.2mm military ball chain with barrel lock',
      'Blank reverse face ready for custom local laser engraving',
    ],
  },
  {
    id: 'prod-7',
    slug: 'cross-pendant-with-rope-chain',
    name: 'Cross Pendant with Rope Chain',
    category: 'lockets',
    price: 1899,
    comparePrice: 2499,
    material: 'Stainless Steel',
    color: 'Silver',
    badge: 'Sale',
    rating: 4.7,
    reviewCount: 68,
    inStock: true,
    isNew: true,
    options: {
      label: 'Chain Length',
      values: ['20 in', '22 in', '24 in'],
    },
    images: [
      '/images/products/cross-pendant-1.jpg',
      '/images/products/cross-pendant-2.jpg',
      '/images/products/cross-pendant-3.jpg',
    ],
    description:
      'Architectural multi-layered cross machined with sharp stepped facets that throw industrial chrome highlights. Suspended from an oversized stamped bail on a matching 3.5mm braided rope chain.',
    features: [
      '42mm architectural double-bevel cross pendant',
      'Oversized tapered bail fits chains up to 6mm wide',
      'Bundled with matching 3.5mm stainless steel rope chain',
      'Tarnish-free high-polish silver finish',
    ],
  },
  {
    id: 'prod-8',
    slug: 'shield-emblem-locket-black',
    name: 'Shield Emblem Locket – Black',
    category: 'lockets',
    price: 1799,
    comparePrice: null,
    material: 'Stainless Steel, Black PVD',
    color: 'Black',
    badge: 'New',
    rating: 4.5,
    reviewCount: 29,
    inStock: true,
    isNew: true,
    options: {
      label: 'Chain Length',
      values: ['20 in', '22 in', '24 in'],
    },
    images: [
      '/images/products/shield-black-1.jpg',
      '/images/products/shield-black-2.jpg',
      '/images/products/shield-black-3.jpg',
    ],
    description:
      'Heraldic grit recast for modern nocturnal fits. An angular gunmetal-black PVD shield housing a concealed keepsake compartment and laser-etched TAP OUT ACCESSORIES coordinates on the spine.',
    features: [
      'Concealed magnetic-assist hinged keepsake chamber',
      'Scratch-resistant matte black PVD armor over 316L steel',
      'Includes black box-link chain in 20", 22", or 24"',
      'Sweat-proof and UV-fade resistant finish',
    ],
  },

  // ==========================================
  // RINGS
  // ==========================================
  {
    id: 'prod-9',
    slug: 'signet-ring-with-t-emblem-silver',
    name: 'Signet Ring with "T" Emblem – Silver',
    category: 'rings',
    price: 1499,
    comparePrice: 1999,
    material: '316L Stainless Steel',
    color: 'Silver',
    badge: 'Best Seller',
    rating: 4.8,
    reviewCount: 110,
    inStock: true,
    isNew: false,
    options: {
      label: 'Size',
      values: ['7', '8', '9', '10', '11', '12'],
    },
    images: [
      '/images/products/signet-silver-1.jpg',
      '/images/products/signet-silver-2.jpg',
      '/images/products/signet-silver-3.jpg',
    ],
    description:
      'Our flagship heavyweight Cushion Signet stamped with the TAP OUT ACCESSORIES "T" monogram across a satin-brushed table. Solid inner band with a comfort-curved interior glides effortlessly over the knuckle.',
    features: [
      'Solid-cast 14g weight — zero hollow scoop underneath',
      'Crisp laser-milled monogram with blackened recessed field',
      'Comfort-fit rounded inner bore for all-day wear',
      '316L surgical steel never turns fingers green',
    ],
  },
  {
    id: 'prod-10',
    slug: 'black-onyx-band-ring',
    name: 'Black Onyx Band Ring',
    category: 'rings',
    price: 1199,
    comparePrice: null,
    material: 'Stainless Steel, Black Onyx',
    color: 'Black',
    badge: null,
    rating: 4.6,
    reviewCount: 57,
    inStock: false, // Out of stock demo #2
    isNew: false,
    options: {
      label: 'Size',
      values: ['7', '8', '9', '10', '11', '12'],
    },
    images: [
      '/images/products/onyx-band-1.jpg',
      '/images/products/onyx-band-2.jpg',
      '/images/products/onyx-band-3.jpg',
    ],
    description:
      'Flush-set genuine black onyx channel-locked inside polished steel rails. Clean architectural lines bring sharp monochrome contrast to cuffed sleeves or leather outerwear.',
    features: [
      'Genuine flat-cut black onyx inlay set in raised steel guards',
      '8mm bold band width with smooth stepped edges',
      'Water-sealed stone setting withstands handwashing',
      'Internal laser hallmark engraving',
    ],
  },
  {
    id: 'prod-11',
    slug: 'spinner-ring-chrome',
    name: 'Spinner Ring – Chrome',
    category: 'rings',
    price: 999,
    comparePrice: 1399,
    material: 'Stainless Steel',
    color: 'Silver',
    badge: 'Sale',
    rating: 4.4,
    reviewCount: 36,
    inStock: true,
    isNew: true,
    options: {
      label: 'Size',
      values: ['7', '8', '9', '10', '11', '12'],
    },
    images: [
      '/images/products/spinner-chrome-1.jpg',
      '/images/products/spinner-chrome-2.jpg',
      '/images/products/spinner-chrome-3.jpg',
    ],
    description:
      'Precision-knurled outer kinetic band spins silently on a mirror-chrome chassis. Built for restless focus with industrial machining inspired by billet hardware.',
    features: [
      'Free-spinning diamond-knurled center track with zero rattle',
      '8mm wide dual-finish chrome and raw steel contrast',
      'Corrosion-proof 316L stainless steel bearings',
      'Ergonomic beveled inner edges prevent pinching',
    ],
  },
  {
    id: 'prod-12',
    slug: 'gold-plated-wide-band',
    name: 'Gold Plated Wide Band',
    category: 'rings',
    price: 1599,
    comparePrice: null,
    material: 'Stainless Steel, 18K Gold Plating',
    color: 'Gold',
    badge: 'New',
    rating: 4.5,
    reviewCount: 22,
    inStock: true,
    isNew: true,
    options: {
      label: 'Size',
      values: ['7', '8', '9', '10', '11', '12'],
    },
    images: [
      '/images/products/gold-wide-band-1.jpg',
      '/images/products/gold-wide-band-2.jpg',
      '/images/products/gold-wide-band-3.jpg',
    ],
    description:
      'Unapologetic 9mm cigar-band silhouette finished in satin-brushed 18K gold PVD with razor-polished bevel rims. Commands presence on an index or thumb.',
    features: [
      '9mm wide architectural slab band profile',
      'Brushed satin center resists visible fingerprints',
      'Heavy 18K PVD gold armor bonded to surgical steel core',
      'True-to-size comfort-fit interior contour',
    ],
  },
];

export const categoryTiles = [
  {
    slug: 'chains',
    title: 'Chains',
    subtitle: 'Heavyweight Cuban, Rope & Curb Links',
    countLabel: '4 Styles',
    image: '/images/categories/chains.jpg',
  },
  {
    slug: 'lockets',
    title: 'Lockets',
    subtitle: 'Emblem Keepsakes & Tactical Pendants',
    countLabel: '4 Styles',
    image: '/images/categories/lockets.jpg',
  },
  {
    slug: 'rings',
    title: 'Rings',
    subtitle: 'Solid Signets, Spinners & Statement Bands',
    countLabel: '4 Styles',
    image: '/images/categories/rings.jpg',
  },
];

export const testimonials = [
  {
    id: 'rev-1',
    name: 'Arjun Malhotra',
    city: 'Mumbai',
    product: 'Cuban Link Chain – Silver (20 in)',
    rating: 5,
    quote:
      'The weight hits you the moment you pull it out of the box. Worn it through humid commutes and gym sessions for three months — still shines like cold chrome.',
  },
  {
    id: 'rev-2',
    name: 'Rohan Deshmukh',
    city: 'Pune',
    product: 'Signet Ring with "T" Emblem – Silver',
    rating: 5,
    quote:
      'Most rings under ₹2k feel hollow inside and dig into your finger. This one is solid steel all the way through and looks insane with an oversized black shirt.',
  },
  {
    id: 'rev-3',
    name: 'Kabir Gill',
    city: 'New Delhi',
    product: 'Gothic "T" Photo Locket',
    rating: 5,
    quote:
      'Cleanest locket in my rotation. The hinge snaps shut tight, zero cheap rattle, and I get asked where I copped it almost every weekend.',
  },
];

export const instagramGallery = [
  {
    id: 'ig-1',
    handle: '@arjun.fits',
    caption: 'Stacked 20" Rope + 22" Cuban Link on brushed steel blocks',
    image: '/images/instagram/ig-1.jpg',
  },
  {
    id: 'ig-2',
    handle: '@tapoutaccessories',
    caption: 'T-Signet close-up in solid 316L brushed steel',
    image: '/images/instagram/ig-2.jpg',
  },
  {
    id: 'ig-3',
    handle: '@vikram.noir',
    caption: 'Matte Black Curb Chain after dark',
    image: '/images/instagram/ig-3.jpg',
  },
  {
    id: 'ig-4',
    handle: '@tapoutaccessories',
    caption: '316L Hardware Bench & Caliper Check',
    image: '/images/instagram/ig-4.jpg',
  },
  {
    id: 'ig-5',
    handle: '@dev.streetwear',
    caption: 'Gothic "T" Locket in deep-relief oxidized steel',
    image: '/images/instagram/ig-5.jpg',
  },
  {
    id: 'ig-6',
    handle: '@karan.archive',
    caption: 'Heavyweight Cuban, Cross & Signet vault lineup',
    image: '/images/instagram/ig-6.jpg',
  },
];

export const productReviews = [
  {
    id: 'pr-1',
    author: 'Siddharth R.',
    verified: true,
    date: '2 weeks ago',
    rating: 5,
    title: 'Zero tarnish, serious heft',
    body: 'Ordered expecting decent steel and got luxury-tier weight. Clasp clicks shut with zero play and the packaging feels built like a vault.',
  },
  {
    id: 'pr-2',
    author: 'Nikhil V.',
    verified: true,
    date: '1 month ago',
    rating: 5,
    title: 'Wears through workouts without an issue',
    body: 'Never take mine off before showering or hitting weights. Still looks identical to day one. Worth every rupee.',
  },
  {
    id: 'pr-3',
    author: 'Aditya K.',
    verified: true,
    date: '2 months ago',
    rating: 4,
    title: 'Sharp finish and fast delivery',
    body: 'Arrived in Bangalore in 3 days. Sizing guide was spot on and the brushed contrast gives it a cold industrial vibe.',
  },
];
