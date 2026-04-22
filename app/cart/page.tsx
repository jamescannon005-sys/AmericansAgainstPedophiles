'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X, Minus, Plus, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice, calculateOrderSummary, SHIPPING_THRESHOLD } from '@/lib/utils';

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const summary = calculateOrderSummary(subtotal);
  const shippingRemaining = Math.max(0, SHIPPING_THRESHOLD - subtotal);

  return (
    <div className="bg-brand-black min-h-screen">
      <div className="border-b border-brand-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-display text-5xl sm:text-6xl text-white tracking-widest">
            YOUR CART {items.length > 0 && `(${items.length})`}
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag size={56} className="text-brand-gray-700 mx-auto mb-5" />
            <h2 className="font-display text-4xl text-white tracking-widest mb-3">YOUR CART IS EMPTY</h2>
            <p className="text-brand-gray-500 text-sm font-body mb-10">Add something worth standing for.</p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gray-200 transition-colors"
            >
              Shop Now <ArrowRight size={13} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Items list */}
            <div className="lg:col-span-2 space-y-0 border-t border-brand-gray-800">
              {/* Free shipping bar */}
              {shippingRemaining > 0 && (
                <div className="py-4 border-b border-brand-gray-800">
                  <p className="text-brand-gray-400 text-xs font-body mb-2">
                    Add <span className="text-white font-semibold">{formatPrice(shippingRemaining)}</span> more for free shipping
                  </p>
                  <div className="h-1 bg-brand-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full transition-all"
                      style={{ width: `${Math.min(100, (subtotal / SHIPPING_THRESHOLD) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
              {shippingRemaining === 0 && (
                <div className="py-3 border-b border-brand-gray-800">
                  <p className="text-green-400 text-xs font-body flex items-center gap-2">
                    <Truck size={13} /> You qualify for free shipping!
                  </p>
                </div>
              )}

              {items.map((item) => (
                <div key={item.cartKey} className="flex gap-5 py-6 border-b border-brand-gray-800">
                  <div className="relative w-24 h-30 sm:w-28 sm:h-36 bg-brand-gray-800 shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="112px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/${item.product.slug}`}
                        className="text-white text-sm font-body font-medium hover:text-brand-gray-300 transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.cartKey)}
                        aria-label="Remove"
                        className="text-brand-gray-600 hover:text-white transition-colors shrink-0"
                      >
                        <X size={15} />
                      </button>
                    </div>
                    <p className="text-brand-gray-500 text-xs font-body mt-1">
                      {item.color} / {item.size}
                    </p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-brand-gray-700">
                        <button
                          onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                          className="w-8 h-8 flex items-center justify-center text-brand-gray-400 hover:text-white transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-10 text-center text-white text-xs font-body font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                          className="w-8 h-8 flex items-center justify-center text-brand-gray-400 hover:text-white transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-white text-sm font-body font-semibold">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div className="bg-brand-gray-900 border border-brand-gray-800 p-6 h-fit space-y-4">
              <h2 className="font-display text-2xl text-white tracking-widest">ORDER SUMMARY</h2>

              <div className="space-y-3 border-t border-brand-gray-800 pt-4">
                <div className="flex justify-between text-sm font-body">
                  <span className="text-brand-gray-400">Subtotal</span>
                  <span className="text-white">{formatPrice(summary.subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-brand-gray-400">Shipping</span>
                  <span className={summary.shipping === 0 ? 'text-green-400 font-medium' : 'text-white'}>
                    {summary.shipping === 0 ? 'Free' : formatPrice(summary.shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-body">
                  <span className="text-brand-gray-400">Estimated tax</span>
                  <span className="text-white">{formatPrice(summary.tax)}</span>
                </div>
              </div>

              <div className="border-t border-brand-gray-800 pt-4 flex justify-between">
                <span className="text-white font-body font-semibold">Total</span>
                <span className="text-white font-body font-bold text-lg">{formatPrice(summary.total)}</span>
              </div>

              <Link
                href="/checkout"
                className="w-full block bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase py-4 text-center hover:bg-brand-gray-200 transition-colors"
              >
                Proceed to Checkout
              </Link>

              <p className="text-center text-brand-gray-600 text-xs font-body">
                Secure checkout via Stripe
              </p>

              <div className="border-t border-brand-gray-800 pt-4">
                <p className="text-brand-red text-xs font-body text-center">
                  10% of your order goes to child protection
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
