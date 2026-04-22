// ─── Stripe Client Setup ────────────────────────────────────────────────────
// Install: npm install @stripe/stripe-js @stripe/react-stripe-js stripe
//
// 1. Copy .env.local.example → .env.local
// 2. Fill in your Stripe keys from https://dashboard.stripe.com/apikeys
// 3. Uncomment the lines below

import { loadStripe, Stripe } from '@stripe/stripe-js';

let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    const key = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!key) {
      console.warn('[Stripe] NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not set. Payments disabled.');
      return Promise.resolve(null);
    }
    stripePromise = loadStripe(key);
  }
  return stripePromise;
};

// ─── Server-side Stripe (API routes only) ───────────────────────────────────
// import Stripe from 'stripe';
//
// export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
//   apiVersion: '2024-04-10',
// });
