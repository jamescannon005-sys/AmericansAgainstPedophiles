'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { getBestSellers } from '@/lib/products';

export default function BestSellers() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sellers = getBestSellers();

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -300 : 300, behavior: 'smooth' });
  };

  return (
    <section className="bg-brand-gray-900 py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-3">
              Top Sellers
            </p>
            <h2 className="font-display text-5xl sm:text-6xl text-white tracking-widest">
              BEST SELLERS
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scroll('left')}
              aria-label="Scroll left"
              className="w-10 h-10 border border-brand-gray-700 flex items-center justify-center text-brand-gray-400 hover:text-white hover:border-white transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll('right')}
              aria-label="Scroll right"
              className="w-10 h-10 border border-brand-gray-700 flex items-center justify-center text-brand-gray-400 hover:text-white hover:border-white transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {sellers.map((product) => (
            <div
              key={product.id}
              className="snap-start shrink-0 w-[calc(50%-8px)] sm:w-[calc(33.33%-11px)] lg:w-[calc(25%-12px)]"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border border-brand-gray-700 text-white text-xs font-body font-medium tracking-widest uppercase px-10 py-3.5 hover:border-white transition-colors"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
