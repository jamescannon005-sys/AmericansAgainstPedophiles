import { Product } from '@/types';

// Replace image URLs with your actual product photography
// Recommended: 800×1000px, white or black background, consistent lighting
const IMG = (path: string) => `https://placehold.co/800x1000/0a0a0a/f8f8f8?text=${encodeURIComponent(path)}`;
const IMG_W = (path: string) => `https://placehold.co/800x1000/f8f8f8/0a0a0a?text=${encodeURIComponent(path)}`;

export const products: Product[] = [
  // ─── T-Shirts ───────────────────────────────────────────────────────────────
  {
    id: 'guardian-graphic-tee',
    slug: 'guardian-graphic-tee',
    name: 'GUARDIAN Graphic Tee',
    category: 'tshirts',
    price: 34.99,
    description:
      'Our flagship tee. Bold GUARDIAN lettering across the chest with our signature shield mark on the back. Cut from heavyweight ring-spun cotton for a premium, structured silhouette. Slightly oversized — size down for a fitted look.',
    details: [
      '100% heavyweight ring-spun cotton (280 GSM)',
      'Slightly oversized unisex fit',
      'Reinforced ribbed crew neckline',
      'Pre-shrunk — wash cold, tumble dry low',
      'Screen-printed graphics — durable, crack-resistant ink',
      'Sourced from ethically certified factories',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'White', hex: '#f8f8f8' },
    ],
    images: [IMG('GUARDIAN TEE'), IMG('GUARDIAN TEE BACK'), IMG_W('GUARDIAN TEE WHITE')],
    badge: 'Best Seller',
    rating: 4.9,
    reviewCount: 312,
    featured: true,
    bestSeller: true,
    inStock: true,
    donationNote: '10% of proceeds donated to child protection organizations.',
  },
  {
    id: 'no-tolerance-tee',
    slug: 'no-tolerance-tee',
    name: 'No Tolerance Statement Tee',
    category: 'tshirts',
    price: 38.99,
    description:
      'Three words. Unambiguous message. "NO TOLERANCE" printed in oversized block type across the chest on our premium heavyweight blank. The back carries our full mission statement in clean, understated type.',
    details: [
      '100% heavyweight cotton (300 GSM)',
      'Boxy oversized fit — true to size',
      'Double-needle stitched hem and sleeves',
      'Water-based discharge print — ultra-soft hand feel',
      'Available in Black and Off-White',
      'Ethically manufactured',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Off White', hex: '#f0ece3' },
    ],
    images: [IMG('NO TOLERANCE TEE'), IMG('NO TOLERANCE BACK'), IMG_W('NO TOLERANCE WHITE')],
    badge: 'New Drop',
    rating: 4.8,
    reviewCount: 189,
    featured: true,
    bestSeller: false,
    inStock: true,
    donationNote: '10% of proceeds donated to child protection organizations.',
  },
  {
    id: 'stand-watch-tee',
    slug: 'stand-watch-tee',
    name: 'Stand Watch Logo Tee',
    category: 'tshirts',
    price: 34.99,
    description:
      'Clean and direct. A minimal left-chest logo tee featuring our SENTINEL shield mark in crisp screen print. The quiet version of the mission — for those who carry it with them every day without saying a word.',
    details: [
      '100% combed and ring-spun cotton (240 GSM)',
      'Regular unisex fit',
      'Side-seamed construction for a cleaner silhouette',
      'Left-chest shield logo print',
      'Available in Black, White, and Charcoal',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'White', hex: '#f8f8f8' },
      { name: 'Charcoal', hex: '#3d3d3d' },
    ],
    images: [IMG('STAND WATCH TEE'), IMG('STAND WATCH BACK'), IMG_W('STAND WATCH WHITE')],
    rating: 4.7,
    reviewCount: 98,
    featured: false,
    bestSeller: false,
    inStock: true,
  },
  {
    id: 'protect-all-kids-tee',
    slug: 'protect-all-kids-tee',
    name: 'Protect All Kids Tee',
    category: 'tshirts',
    price: 36.99,
    description:
      'The mission in four words. This graphic tee features bold stacked typography on the front and a subtle SENTINEL wordmark on the sleeve. A clean, wearable statement for anyone who stands for the innocent.',
    details: [
      '100% ring-spun cotton (260 GSM)',
      'Relaxed fit — size up for oversized',
      'Sleeve hit: small SENTINEL wordmark',
      'Screen-printed with water-resistant ink',
      'Machine washable — colors stay true',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Red', hex: '#b91c1c' },
    ],
    images: [IMG('PROTECT ALL KIDS TEE'), IMG('PROTECT ALL KIDS BACK')],
    badge: 'New',
    rating: 4.8,
    reviewCount: 74,
    featured: false,
    bestSeller: false,
    inStock: true,
    donationNote: '10% of proceeds donated to child protection organizations.',
  },

  // ─── Hoodies ─────────────────────────────────────────────────────────────────
  {
    id: 'sentinel-core-hoodie',
    slug: 'sentinel-core-hoodie',
    name: 'SENTINEL Core Hoodie',
    category: 'hoodies',
    price: 84.99,
    description:
      'The core piece. A heavyweight pullover hoodie with our SENTINEL wordmark embroidered across the chest. Brushed fleece interior for a premium feel. Relaxed fit with a structured, lived-in silhouette that gets better with every wash.',
    details: [
      '80% cotton / 20% polyester (420 GSM)',
      'Brushed fleece interior — warm and soft',
      'Embroidered chest wordmark',
      'Ribbed cuffs and hem',
      'Double-lined hood with flat drawcords',
      'Front kangaroo pocket',
      'Unisex relaxed fit',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'White', hex: '#f8f8f8' },
      { name: 'Charcoal', hex: '#3d3d3d' },
    ],
    images: [IMG('SENTINEL HOODIE'), IMG('SENTINEL HOODIE BACK'), IMG_W('SENTINEL HOODIE WHITE')],
    badge: 'Best Seller',
    rating: 5.0,
    reviewCount: 428,
    featured: true,
    bestSeller: true,
    inStock: true,
    donationNote: '10% of proceeds donated to child protection organizations.',
  },
  {
    id: 'no-tolerance-hoodie',
    slug: 'no-tolerance-hoodie',
    name: '"No Tolerance" Pullover Hoodie',
    category: 'hoodies',
    price: 89.99,
    originalPrice: 109.99,
    description:
      'Heavyweight and intentional. Our "No Tolerance" hoodie features large-format block type across the back panel and a minimal shield mark on the chest. Built for impact, on and off the street.',
    details: [
      '100% heavyweight cotton fleece (450 GSM)',
      'Garment-dyed for a premium, broken-in look',
      'Large back graphic — screen printed',
      'Front chest: small embroidered shield mark',
      'Oversized fit — size down if unsure',
      'Double-stitched for durability',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Dark Grey', hex: '#2a2a2a' },
    ],
    images: [IMG('NO TOLERANCE HOODIE'), IMG('NO TOLERANCE HOODIE BACK')],
    badge: 'Sale',
    rating: 4.9,
    reviewCount: 203,
    featured: true,
    bestSeller: true,
    inStock: true,
    donationNote: '10% of proceeds donated to child protection organizations.',
  },

  // ─── Crewnecks ───────────────────────────────────────────────────────────────
  {
    id: 'sentinel-classic-crewneck',
    slug: 'sentinel-classic-crewneck',
    name: 'SENTINEL Classic Crewneck',
    category: 'crewnecks',
    price: 69.99,
    description:
      'Clean. Structured. Timeless. Our classic crewneck sweatshirt with embroidered SENTINEL branding on the left chest. A wardrobe staple that carries the mission in understated form.',
    details: [
      '80% cotton / 20% polyester (380 GSM)',
      'Fleece-lined interior',
      'Embroidered logo — left chest',
      'Ribbed collar, cuffs, and hem',
      'Regular unisex fit',
      'Preshrunk fabric — wash cold',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Charcoal', hex: '#3d3d3d' },
      { name: 'White', hex: '#f8f8f8' },
    ],
    images: [IMG('SENTINEL CREWNECK'), IMG('SENTINEL CREWNECK BACK'), IMG_W('SENTINEL CREWNECK WHITE')],
    badge: 'Best Seller',
    rating: 4.8,
    reviewCount: 156,
    featured: false,
    bestSeller: true,
    inStock: true,
  },
  {
    id: 'awareness-embroidered-crewneck',
    slug: 'awareness-embroidered-crewneck',
    name: 'Awareness Embroidered Crewneck',
    category: 'crewnecks',
    price: 74.99,
    description:
      'Built for those who want to carry the message in refined form. Full chest embroidery reads "AWARENESS. ACTION. PROTECTION." in stacked type. Our most detail-forward piece.',
    details: [
      '100% French terry cotton (400 GSM)',
      'Full-chest puff embroidery',
      'Boxy relaxed fit',
      'Reinforced collar and cuff ribbing',
      'No hood — clean profile',
      'Available in Black and Off-White',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Off White', hex: '#f0ece3' },
    ],
    images: [IMG('AWARENESS CREWNECK'), IMG('AWARENESS CREWNECK BACK'), IMG_W('AWARENESS CREWNECK WHITE')],
    badge: 'New Drop',
    rating: 4.9,
    reviewCount: 88,
    featured: true,
    bestSeller: false,
    inStock: true,
    donationNote: '10% of proceeds donated to child protection organizations.',
  },

  // ─── Hats ────────────────────────────────────────────────────────────────────
  {
    id: 'sentinel-snapback',
    slug: 'sentinel-snapback',
    name: 'SENTINEL Snapback',
    category: 'hats',
    price: 34.99,
    description:
      'Six-panel structured snapback in premium wool-blend twill. Embroidered SENTINEL shield logo on the front crown, wordmark on the back strap. One size fits most with adjustable snap closure.',
    details: [
      'Wool-blend twill construction',
      'Six-panel structured crown',
      'Flat brim — customize curve to preference',
      'Embroidered shield logo — front',
      'SENTINEL wordmark — back strap',
      'Adjustable plastic snap closure',
      'One size fits most',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Black / White', hex: '#0a0a0a' },
      { name: 'All Black', hex: '#0a0a0a' },
    ],
    images: [IMG('SENTINEL SNAPBACK'), IMG('SENTINEL SNAPBACK SIDE')],
    badge: 'Best Seller',
    rating: 4.8,
    reviewCount: 204,
    featured: true,
    bestSeller: true,
    inStock: true,
  },
  {
    id: 'guardian-dad-hat',
    slug: 'guardian-dad-hat',
    name: 'GUARDIAN Dad Hat',
    category: 'hats',
    price: 29.99,
    description:
      'Unstructured six-panel cotton twill dad hat. Worn-in feel from day one. Low-profile GUARDIAN embroidery on the front. Adjustable brass buckle closure. Understated, always appropriate.',
    details: [
      '100% washed cotton twill',
      'Unstructured low-profile crown',
      'Embroidered GUARDIAN text — front',
      'Adjustable brass buckle closure',
      'One size fits most',
    ],
    sizes: ['One Size'],
    colors: [
      { name: 'Black', hex: '#0a0a0a' },
      { name: 'Natural / Black', hex: '#d4c9b0' },
    ],
    images: [IMG('GUARDIAN DAD HAT'), IMG('GUARDIAN DAD HAT SIDE')],
    rating: 4.7,
    reviewCount: 117,
    featured: false,
    bestSeller: false,
    inStock: true,
  },
];

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((p) => p.slug === slug);

export const getProductsByCategory = (category: string): Product[] =>
  category === 'all' ? products : products.filter((p) => p.category === category);

export const getFeaturedProducts = (): Product[] =>
  products.filter((p) => p.featured);

export const getBestSellers = (): Product[] =>
  products.filter((p) => p.bestSeller);

export const getRelatedProducts = (currentSlug: string, category: string): Product[] =>
  products.filter((p) => p.slug !== currentSlug && p.category === category).slice(0, 4);

export const categoryLabels: Record<string, string> = {
  tshirts: 'T-Shirts',
  hoodies: 'Hoodies',
  crewnecks: 'Crewnecks',
  hats: 'Hats',
};
