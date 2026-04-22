'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { X, Minus, Plus, ShoppingBag, Truck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice, SHIPPING_THRESHOLD, STANDARD_SHIPPING_COST } from '@/lib/utils';

export default function CartDrawer() {
  const { isOpen, closeCart, items, removeItem, updateQuantity, itemCount, subtotal } = useCart();

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const shippingRemaining = Math.max(0, SHIPPING_THRESHOLD - subtotal);
  const shippingProgress = Math.min(100, (subtotal / SHIPPING_THRESHOLD) * 100);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-brand-black flex flex-col animate-slide-in-right shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-brand-gray-800">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} className="text-white" />
            <span className="font-display text-xl text-white tracking-widest">
              CART ({itemCount})
            </span>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="p-1 text-brand-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="px-6 py-3 bg-brand-gray-900 border-b border-brand-gray-800">
          {shippingRemaining > 0 ? (
            <p className="text-brand-gray-400 text-xs font-body mb-2">
              Add{' '}
              <span className="text-white font-semibold">{formatPrice(shippingRemaining)}</span>{' '}
              more for free shipping
            </p>
          ) : (
            <p className="text-green-400 text-xs font-body mb-2 flex items-center gap-1.5">
              <Truck size={13} /> You qualify for free shipping!
            </p>
          )}
          <div className="h-1 bg-brand-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-8">
              <ShoppingBag size={48} className="text-brand-gray-700 mb-4" />
              <p className="text-white font-body text-lg font-medium mb-2">Your cart is empty</p>
              <p className="text-brand-gray-500 text-sm font-body mb-8">
                Add something to make a statement.
              </p>
              <button
                onClick={closeCart}
                className="bg-white text-brand-black text-xs font-body font-semibold tracking-widest uppercase px-8 py-3 hover:bg-brand-gray-200 transition-colors"
              >
                Shop Now
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-brand-gray-800">
              {items.map((item) => (
                <li key={item.cartKey} className="flex gap-4 px-6 py-5">
                  <div className="relative w-20 h-24 bg-brand-gray-800 shrink-0">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/shop/${item.product.slug}`}
                        onClick={closeCart}
                        className="text-white text-sm font-body font-medium leading-snug hover:text-brand-gray-300 transition-colors"
                      >
                        {item.product.name}
                      </Link>
                      <button
                        onClick={() => removeItem(item.cartKey)}
                        aria-label="Remove item"
                        className="text-brand-gray-600 hover:text-white transition-colors shrink-0 mt-0.5"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <p className="text-brand-gray-500 text-xs font-body mt-1">
                      {item.color} / {item.size}
                    </p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-brand-gray-700">
                        <button
                          onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-brand-gray-400 hover:text-white transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center text-white text-xs font-body font-medium">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-brand-gray-400 hover:text-white transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <span className="text-white text-sm font-body font-semibold">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-brand-gray-800 px-6 py-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-brand-gray-400 text-sm font-body">Subtotal</span>
              <span className="text-white text-sm font-body font-semibold">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-brand-gray-500 text-xs font-body">
              Shipping and taxes calculated at checkout.
            </p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="w-full block bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase py-4 text-center hover:bg-brand-gray-200 transition-colors"
            >
              Checkout
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="w-full block border border-brand-gray-700 text-white text-xs font-body font-medium tracking-widest uppercase py-3 text-center hover:border-brand-gray-500 transition-colors"
            >
              View Cart
            </Link>
            <p className="text-center text-brand-gray-600 text-xs font-body">
              10% of your order donated to child protection
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
