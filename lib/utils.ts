import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { OrderSummary } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(cents: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents);
}

export function calculateOrderSummary(subtotal: number): OrderSummary {
  const TAX_RATE = 0.08; // 8% — replace with real tax calculation per state
  const FREE_SHIPPING_THRESHOLD = 75;
  const STANDARD_SHIPPING = 7.99;
  const EXPEDITED_SHIPPING = 14.99;

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING;
  const tax = parseFloat((subtotal * TAX_RATE).toFixed(2));
  const total = parseFloat((subtotal + shipping + tax).toFixed(2));

  return { subtotal, shipping, tax, total };
}

export const SHIPPING_THRESHOLD = 75;
export const STANDARD_SHIPPING_COST = 7.99;

export function getCartItemKey(productId: string, size: string, color: string): string {
  return `${productId}-${size}-${color}`;
}

export const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
];
