'use client';

import type { Metadata } from 'next';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const faqs = [
  {
    category: 'Orders & Shipping',
    items: [
      {
        q: 'How long does shipping take?',
        a: 'Standard shipping takes 3–7 business days within the US. Expedited shipping (1–3 business days) is available at checkout. International orders typically arrive in 7–14 business days.',
      },
      {
        q: 'Do you offer free shipping?',
        a: 'Yes — all US orders over $75 ship free. Orders under $75 ship for a flat rate of $7.99. Use code PROTECT for free shipping on your first order.',
      },
      {
        q: 'Can I track my order?',
        a: 'Absolutely. Once your order ships, you\'ll receive a confirmation email with tracking information. Most orders can be tracked via USPS, UPS, or FedEx depending on your location.',
      },
      {
        q: 'Do you ship internationally?',
        a: 'We currently ship to the US, Canada, UK, and Australia. International orders may be subject to customs duties and taxes, which are the responsibility of the recipient. We\'re working to expand to more countries.',
      },
    ],
  },
  {
    category: 'Products & Sizing',
    items: [
      {
        q: 'How do your items fit?',
        a: 'Our tees and hoodies are designed with a slightly oversized, streetwear-inspired fit. If you prefer a more fitted look, size down. Full size charts are available on each product page. When in doubt, we recommend sizing up.',
      },
      {
        q: 'What materials do you use?',
        a: 'We use 100% ring-spun and combed cotton for most pieces, with GSM weights ranging from 240–450 depending on the product. Hoodies and crewnecks use a cotton-polyester blend for structure and warmth. All materials are pre-shrunk.',
      },
      {
        q: 'How should I care for my SENTINEL gear?',
        a: 'Wash cold, inside out. Tumble dry low or hang dry. Do not bleach. Iron on low, avoiding the print. Following these instructions keeps graphics crisp and fabric solid for years.',
      },
      {
        q: 'Are the products ethically made?',
        a: 'Yes. All SENTINEL products are manufactured in facilities that comply with Fair Trade standards and are audited for labor practices. We source from ethical partners only.',
      },
    ],
  },
  {
    category: 'Returns & Exchanges',
    items: [
      {
        q: 'What is your return policy?',
        a: 'We accept returns within 30 days of delivery for unworn, unwashed items with original tags attached. Sale items are final sale. Visit the Shipping & Returns page for the full process.',
      },
      {
        q: 'How do I exchange for a different size?',
        a: 'To exchange, initiate a return through our contact form and place a new order for the size you need. We\'ll process your refund when we receive the original item.',
      },
      {
        q: 'My item arrived damaged — what do I do?',
        a: 'We\'re sorry — this shouldn\'t happen. Contact us at support@sentinelbrand.com within 7 days of receiving your order with a photo, and we\'ll send a replacement immediately at no cost.',
      },
    ],
  },
  {
    category: 'Mission & Donations',
    items: [
      {
        q: 'How does the donation actually work?',
        a: 'Ten percent of every purchase (net of returns) is pooled monthly and disbursed to our partner organizations. We publish an annual impact report detailing total donations and recipients.',
      },
      {
        q: 'Which organizations receive the donations?',
        a: 'Current beneficiaries include the National Center for Missing & Exploited Children, International Justice Mission, Polaris Project, and Darkness to Light. See the Mission page for full details.',
      },
      {
        q: 'Can I donate directly without buying a product?',
        a: 'Absolutely. You can donate directly to any of our partner organizations through their websites. Links are provided on our Mission page. SENTINEL\'s contribution comes through product purchases.',
      },
      {
        q: 'Is SENTINEL a nonprofit?',
        a: 'No — SENTINEL is a for-profit brand that donates a portion of revenue. We believe a profitable, premium brand model is more sustainable for the cause than a nonprofit model in this space.',
      },
    ],
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-brand-gray-800">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <span className={cn('text-sm font-body font-medium transition-colors', open ? 'text-white' : 'text-brand-gray-300')}>
          {q}
        </span>
        <ChevronDown
          size={16}
          className={cn('text-brand-gray-500 shrink-0 transition-transform duration-200', open && 'rotate-180')}
        />
      </button>
      {open && (
        <p className="text-brand-gray-400 text-sm font-body leading-relaxed pb-5 animate-fade-in">
          {a}
        </p>
      )}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="bg-brand-black min-h-screen">
      <div className="border-b border-brand-gray-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-3">Help</p>
          <h1 className="font-display text-5xl sm:text-6xl text-white tracking-widest">FAQ</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">
        {faqs.map((section) => (
          <div key={section.category}>
            <h2 className="font-display text-2xl text-brand-red tracking-widest mb-2">
              {section.category.toUpperCase()}
            </h2>
            <div>
              {section.items.map((item) => (
                <FAQItem key={item.q} q={item.q} a={item.a} />
              ))}
            </div>
          </div>
        ))}

        <div className="bg-brand-gray-900 border border-brand-gray-800 p-8 text-center">
          <p className="text-white font-body font-medium text-sm mb-2">Still have a question?</p>
          <p className="text-brand-gray-400 text-sm font-body mb-6">
            We reply to all messages within 24 hours.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase px-7 py-3 hover:bg-brand-gray-200 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
}
