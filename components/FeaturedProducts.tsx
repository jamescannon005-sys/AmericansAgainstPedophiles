import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { getFeaturedProducts } from '@/lib/products';

export default function FeaturedProducts() {
  const featured = getFeaturedProducts().slice(0, 4);

  return (
    <section className="bg-brand-black py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-3">
              Featured
            </p>
            <h2 className="font-display text-5xl sm:text-6xl text-white tracking-widest">
              THE COLLECTION
            </h2>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-2 text-brand-gray-400 hover:text-white text-xs font-body font-medium tracking-widest uppercase transition-colors group"
          >
            View All
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center sm:hidden">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 border border-brand-gray-700 text-white text-xs font-body font-medium tracking-widest uppercase px-8 py-3 hover:border-white transition-colors"
          >
            View All Products <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
