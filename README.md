# SENTINEL Brand — Ecommerce Site

Premium streetwear advocacy brand focused on child safety and anti-exploitation awareness.

**Stack:** Next.js 14 · TypeScript · Tailwind CSS · Stripe · React Context

---

## Quick Start

```bash
cd C:\Users\james\sentinel-brand

# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
# Fill in your Stripe keys (see Configuration below)

# Run dev server
npm run dev
# → http://localhost:3000
```

---

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — hero, featured products, categories, mission banner, best sellers, testimonials, newsletter |
| `/shop` | Collection with category/size/price filters + sort |
| `/shop/[slug]` | Individual product — gallery, size/color picker, add to cart, related products |
| `/about` | Brand story and values |
| `/mission` | Mission, stats, supported organizations |
| `/faq` | Accordion FAQ — shipping, products, returns, mission |
| `/contact` | Contact form |
| `/cart` | Cart page with order summary |
| `/checkout` | 3-step checkout: shipping → payment → review |
| `/order-confirmation` | Post-purchase confirmation |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `/shipping` | Shipping & Returns |

---

## Configuration

### 1. Stripe (Payments)

```bash
# Get keys from https://dashboard.stripe.com/apikeys
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

Then in `app/checkout/page.tsx`:
- Wrap the component with `<Elements stripe={getStripe()}>` from `@stripe/react-stripe-js`
- Replace the mock card fields with `<CardElement>` from Stripe
- Uncomment the `fetch('/api/checkout')` call and `stripe.confirmCardPayment()` logic

In `app/api/checkout/route.ts`:
- Uncomment the Stripe import and `stripe.paymentIntents.create()` call

### 2. Apple Pay / Google Pay

These are enabled automatically by Stripe's `automatic_payment_methods: { enabled: true }` option. On the client, use Stripe's Payment Request Button:

```tsx
import { PaymentRequestButtonElement, useStripe } from '@stripe/react-stripe-js';
```

Replace the placeholder buttons in `checkout/page.tsx`.

### 3. Newsletter

In `app/api/newsletter/route.ts`, uncomment your preferred provider (Resend or Mailchimp).

Add the relevant API keys to `.env.local`.

### 4. Product Images

Replace the `placehold.co` URLs in `lib/products.ts` with your actual product photography. Recommended: 800×1000px, consistent lighting, white or black background.

Images can be hosted on:
- `public/images/` (local, included in build)
- Cloudinary / Imgix (recommended for production)
- Vercel Blob

### 5. Contact Form

In `app/contact/page.tsx`, replace the mock `setTimeout` with a real API call. Options:
- **Resend** — email delivery
- **Formspree** — form handling service
- **Custom API route** — `app/api/contact/route.ts`

---

## Deployment (Vercel)

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/sentinel-brand.git
git push -u origin main

# Deploy via Vercel CLI
npm install -g vercel
vercel --prod
```

Or connect your GitHub repo at https://vercel.com/new and Vercel will auto-deploy.

**Add environment variables** in Vercel project settings under Settings → Environment Variables.

---

## Adding Real Products

Edit `lib/products.ts`:
1. Add new entries to the `products` array
2. Replace image URLs with real product photos
3. Update prices, descriptions, sizes, colors
4. Set `featured: true` for homepage placement
5. Set `bestSeller: true` for the Best Sellers carousel

---

## Structure

```
sentinel-brand/
├── app/                    # Next.js App Router pages & API
│   ├── layout.tsx          # Root layout (fonts, cart provider, navbar, footer)
│   ├── page.tsx            # Homepage
│   ├── shop/               # Collection + product detail pages
│   ├── checkout/           # 3-step checkout
│   ├── api/                # checkout + newsletter API routes
│   └── [privacy|terms|shipping|about|mission|faq|contact|cart|order-confirmation]/
├── components/             # Shared React components
├── context/CartContext.tsx # Cart state (localStorage-persisted)
├── lib/                    # products data, utils, stripe setup
├── types/index.ts          # TypeScript interfaces
└── public/                 # Static assets
```

---

## Donation Integration

Currently the 10% donation note is copy only. To automate it:

1. After each successful Stripe payment, in the webhook handler (`app/api/webhooks/stripe/route.ts`), record the donation amount to your database
2. Monthly, transfer the pooled amount to your partner organizations via ACH or check
3. Optionally use a dedicated platform like **Pledge** (pledge.to) or **Percent** (percent.org) for automated donation routing
