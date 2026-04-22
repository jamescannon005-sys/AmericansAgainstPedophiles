import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms of Service' };

const LAST_UPDATED = 'April 22, 2026';

export default function TermsPage() {
  return (
    <div className="bg-brand-black min-h-screen">
      <div className="border-b border-brand-gray-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-5xl sm:text-6xl text-white tracking-widest">TERMS OF SERVICE</h1>
          <p className="text-brand-gray-500 text-sm font-body mt-3">Last updated: {LAST_UPDATED}</p>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        {[
          {
            title: '1. Acceptance of Terms',
            body: 'By accessing sentinelbrand.com or placing an order, you agree to these Terms. If you do not agree, do not use the site.',
          },
          {
            title: '2. Products & Orders',
            body: 'All products are subject to availability. We reserve the right to refuse or cancel any order. Prices are listed in USD and may change without notice. Sale prices apply only during the sale period.',
          },
          {
            title: '3. Payment',
            body: 'We accept all major credit cards, Apple Pay, and Google Pay via Stripe. By providing payment information, you represent that you are authorized to use the payment method. You authorize us to charge the full order amount including applicable shipping and taxes.',
          },
          {
            title: '4. Shipping & Delivery',
            body: 'Delivery times are estimates, not guarantees. SENTINEL is not responsible for delays caused by carriers, customs, weather, or events beyond our control. Risk of loss passes to you upon carrier pickup.',
          },
          {
            title: '5. Returns & Refunds',
            body: 'We accept returns within 30 days of delivery for unworn, unwashed items in original condition with tags attached. Sale items are final sale. Refunds are issued to the original payment method within 5–10 business days of receiving the return.',
          },
          {
            title: '6. Intellectual Property',
            body: 'All content on this site — including graphics, brand marks, copy, and product designs — is the exclusive property of SENTINEL Brand and may not be reproduced without written permission.',
          },
          {
            title: '7. Limitation of Liability',
            body: 'SENTINEL\'s total liability for any claim arising from use of this site or purchase of products shall not exceed the amount you paid for the order in question. We are not liable for indirect, incidental, or consequential damages.',
          },
          {
            title: '8. Governing Law',
            body: 'These Terms are governed by the laws of the United States. Any disputes shall be resolved in the courts of the applicable jurisdiction.',
          },
          {
            title: '9. Changes to Terms',
            body: 'We may update these Terms at any time. The updated Terms will be posted on this page with a new Last Updated date. Continued use of the site after changes constitutes acceptance.',
          },
          {
            title: '10. Contact',
            body: 'Questions: legal@sentinelbrand.com',
          },
        ].map((section) => (
          <div key={section.title}>
            <h2 className="font-display text-2xl text-white tracking-widest mb-4">{section.title.toUpperCase()}</h2>
            <p className="text-brand-gray-400 text-sm font-body leading-relaxed">{section.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
