import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Shipping & Returns' };

export default function ShippingPage() {
  return (
    <div className="bg-brand-black min-h-screen">
      <div className="border-b border-brand-gray-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-5xl sm:text-6xl text-white tracking-widest">SHIPPING &amp; RETURNS</h1>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-12">

        {/* Shipping */}
        <div>
          <h2 className="font-display text-3xl text-white tracking-widest mb-6">SHIPPING</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm font-body border-collapse">
              <thead>
                <tr className="border-b border-brand-gray-800">
                  {['Method', 'Delivery Time', 'Cost'].map((h) => (
                    <th key={h} className="text-left text-brand-gray-400 text-xs font-semibold tracking-widest uppercase py-3 pr-6">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Standard (US)', '3–7 business days', '$7.99 (Free over $75)'],
                  ['Expedited (US)', '1–3 business days', '$14.99'],
                  ['International', '7–14 business days', 'Calculated at checkout'],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-brand-gray-800">
                    {row.map((cell, i) => (
                      <td key={i} className="text-brand-gray-300 py-4 pr-6">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 space-y-3 text-brand-gray-400 text-sm font-body">
            <p>Orders are processed within 1–2 business days. You will receive a shipping confirmation email with tracking once your order ships.</p>
            <p>International orders may be subject to customs duties and import taxes, which are the sole responsibility of the recipient.</p>
          </div>
        </div>

        {/* Returns */}
        <div>
          <h2 className="font-display text-3xl text-white tracking-widest mb-6">RETURNS</h2>
          <div className="space-y-4 text-brand-gray-400 text-sm font-body leading-relaxed">
            <p>We accept returns within <strong className="text-white">30 days of delivery</strong> for items that are unworn, unwashed, and have original tags attached.</p>
            <p>Sale items and gift cards are <strong className="text-white">final sale</strong> and cannot be returned or exchanged.</p>

            <div className="bg-brand-gray-900 border border-brand-gray-800 p-5 space-y-3 mt-4">
              <p className="text-white text-sm font-body font-semibold">How to Return:</p>
              {[
                'Email returns@sentinelbrand.com with your order number and reason for return.',
                'We\'ll send you a prepaid return label within 24 hours.',
                'Pack the item securely and drop it off at the carrier.',
                'Refunds are processed within 5–10 business days of receiving your return.',
              ].map((step, i) => (
                <div key={i} className="flex gap-3">
                  <span className="font-display text-2xl text-brand-red/50 leading-none shrink-0">{String(i + 1).padStart(2, '0')}</span>
                  <p className="text-brand-gray-400 text-sm font-body">{step}</p>
                </div>
              ))}
            </div>

            <p>Refunds are issued to the original payment method. Original shipping charges are non-refundable unless the item arrived damaged or incorrect.</p>
          </div>
        </div>

        {/* Damaged items */}
        <div>
          <h2 className="font-display text-3xl text-white tracking-widest mb-6">DAMAGED OR WRONG ITEMS</h2>
          <p className="text-brand-gray-400 text-sm font-body leading-relaxed">
            If your order arrives damaged or incorrect, contact us at{' '}
            <a href="mailto:support@sentinelbrand.com" className="text-white underline">support@sentinelbrand.com</a>{' '}
            within <strong className="text-white">7 days of delivery</strong> with a photo of the item. We will send a replacement or issue a full refund immediately at no cost to you.
          </p>
        </div>

        {/* Contact */}
        <div className="bg-brand-gray-900 border border-brand-gray-800 p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="text-white font-body font-semibold text-sm mb-1">Questions about your order?</p>
            <p className="text-brand-gray-400 text-sm font-body">We respond within 24 hours.</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase px-7 py-3 hover:bg-brand-gray-200 transition-colors shrink-0"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
