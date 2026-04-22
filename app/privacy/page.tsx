import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacy Policy' };

const LAST_UPDATED = 'April 22, 2026';

export default function PrivacyPage() {
  return (
    <div className="bg-brand-black min-h-screen">
      <div className="border-b border-brand-gray-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-5xl sm:text-6xl text-white tracking-widest">PRIVACY POLICY</h1>
          <p className="text-brand-gray-500 text-sm font-body mt-3">Last updated: {LAST_UPDATED}</p>
        </div>
      </div>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
        {[
          {
            title: '1. Information We Collect',
            body: `We collect information you provide directly: name, email address, shipping address, phone number, and payment information when you place an order. We also collect data automatically via cookies, including pages visited, browser type, IP address, and referring URLs. Payment data is processed by Stripe and is never stored on our servers.`,
          },
          {
            title: '2. How We Use Your Information',
            body: `We use your information to: process and fulfill your orders; send order confirmations and shipping updates; respond to customer service inquiries; send marketing emails (if you opt in); improve our website and products; prevent fraud and maintain security.`,
          },
          {
            title: '3. Sharing Your Information',
            body: `We do not sell your personal information. We share data with: Stripe (payment processing); shipping carriers (to deliver your order); email service providers (for transactional and marketing emails); analytics tools (aggregated, anonymized data only). All third-party partners are contractually bound to protect your data.`,
          },
          {
            title: '4. Cookies',
            body: `We use essential cookies to operate our site (cart persistence, session management) and optional analytics cookies to understand traffic. You can disable cookies in your browser settings, though some site functionality may be affected.`,
          },
          {
            title: '5. Data Retention',
            body: `Order data is retained for 7 years for legal and accounting purposes. Marketing preferences and account data can be deleted at any time upon request.`,
          },
          {
            title: '6. Your Rights',
            body: `You have the right to access, correct, or delete your personal data. Email privacy@sentinelbrand.com with any requests. California residents have additional rights under CCPA, including the right to know what data we collect and to opt out of data sales (we do not sell data).`,
          },
          {
            title: '7. Security',
            body: `We use industry-standard encryption (TLS) for all data transmission. Payment processing is handled entirely by Stripe (PCI-DSS Level 1 certified). No payment card data touches our servers.`,
          },
          {
            title: '8. Contact',
            body: `Questions about this policy: privacy@sentinelbrand.com`,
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
