export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'tshirts' | 'hoodies' | 'crewnecks' | 'hats';
  price: number;
  originalPrice?: number;
  description: string;
  details: string[];
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  badge?: string;
  rating: number;
  reviewCount: number;
  featured: boolean;
  bestSeller: boolean;
  inStock: boolean;
  donationNote?: string;
}

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
  cartKey: string;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface OrderSummary {
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
}

export type CategorySlug = 'all' | 'tshirts' | 'hoodies' | 'crewnecks' | 'hats';

export interface FilterState {
  category: CategorySlug;
  size: string;
  maxPrice: number;
  sort: 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'best-selling';
}
