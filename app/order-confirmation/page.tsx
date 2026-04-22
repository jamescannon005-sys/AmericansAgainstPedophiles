import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, Package, Mail, ArrowRight } from 'lucide-react';

export const metadata: Metadata = { title: 'Order Confirmed' };

export default function OrderConfirmationPage() {
  const orderNumber = `SNT-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="bg-brand-black min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-xl w-full text-center space-y-8">
        {/* Check icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-brand-gray-900 border border-brand-gray-700 rounded-full flex items-center justify-center">
            <CheckCircle size={40} className="text-green-400" />
          </div>
        </div>

        {/* Headline */}
        <div>
          <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-3">
            Order Confirmed
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-white tracking-widest leading-tight">
            THANK YOU.
          </h1>
          <p className="text-brand-gray-400 text-sm font-body mt-4 leading-relaxed max-w-md mx-auto">
            Your order has been placed. A confirmation email is on its way to you now. You just did
            something that matters.
          </p>
        </div>

        {/* Order details */}
        <div className="bg-brand-gray-900 border border-brand-gray-800 p-6 text-left space-y-4">
          <div className="flex justify-between">
            <span className="text-brand-gray-500 text-xs font-body uppercase tracking-widest">Order Number</span>
            <span className="text-white text-sm font-body font-semibold">{orderNumber}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-brand-gray-500 text-xs font-body uppercase tracking-widest">Status</span>
            <span className="text-green-400 text-sm font-body font-medium">Confirmed</span>
          </div>
          <div className="border-t border-brand-gray-800 pt-4">
            <p className="text-brand-red text-xs font-body">
              10% of this order has been earmarked for child protection organizations. Thank you.
            </p>
          </div>
        </div>

        {/* Next steps */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: Mail, title: 'Confirmation Email', body: 'Check your inbox for your receipt and order details.' },
            { icon: Package, title: 'Shipping Update', body: 'You\'ll receive a tracking number once your order ships.' },
          ].map((step) => (
            <div key={step.title} className="bg-brand-gray-900 border border-brand-gray-800 p-5 text-left">
              <step.icon size={18} className="text-brand-gray-400 mb-3" />
              <p className="text-white text-sm font-body font-medium mb-1">{step.title}</p>
              <p className="text-brand-gray-500 text-xs font-body">{step.body}</p>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gray-200 transition-colors"
          >
            Continue Shopping
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/mission"
            className="inline-flex items-center gap-2 border border-brand-gray-700 text-white text-xs font-body font-medium tracking-widest uppercase px-8 py-4 hover:border-white transition-colors"
          >
            Read Our Mission
          </Link>
        </div>
      </div>
    </div>
  );
}
