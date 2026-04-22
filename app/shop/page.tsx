'use client';

import { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import ProductCard from '@/components/ProductCard';
import { products } from '@/lib/products';
import { cn } from '@/lib/utils';
import { CategorySlug, FilterState } from '@/types';

const CATEGORIES: { slug: CategorySlug; label: string }[] = [
  { slug: 'all', label: 'All Products' },
  { slug: 'tshirts', label: 'T-Shirts' },
  { slug: 'hoodies', label: 'Hoodies' },
  { slug: 'crewnecks', label: 'Crewnecks' },
  { slug: 'hats', label: 'Hats' },
];

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One Size'];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'best-selling', label: 'Best Selling' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategorySlug) || 'all';

  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory,
    size: '',
    maxPrice: 200,
    sort: 'featured',
  });
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];

    if (filters.category !== 'all') {
      list = list.filter((p) => p.category === filters.category);
    }
    if (filters.size) {
      list = list.filter((p) => p.sizes.includes(filters.size));
    }
    list = list.filter((p) => p.price <= filters.maxPrice);

    switch (filters.sort) {
      case 'best-selling':
        list = list.filter((p) => p.bestSeller).concat(list.filter((p) => !p.bestSeller));
        break;
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.reverse();
        break;
    }

    return list;
  }, [filters]);

  const activeFilterCount = [
    filters.category !== 'all',
    filters.size !== '',
    filters.maxPrice < 200,
  ].filter(Boolean).length;

  return (
    <div className="bg-brand-black min-h-screen">
      {/* Header */}
      <div className="border-b border-brand-gray-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-3">
            The Collection
          </p>
          <h1 className="font-display text-5xl sm:text-6xl text-white tracking-widest">
            SHOP ALL
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-8">
          {/* Category pills */}
          <div className="hidden sm:flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setFilters((f) => ({ ...f, category: cat.slug }))}
                className={cn(
                  'text-xs font-body font-medium tracking-widest uppercase px-4 py-2 border transition-colors',
                  filters.category === cat.slug
                    ? 'bg-white text-brand-black border-white'
                    : 'border-brand-gray-700 text-brand-gray-400 hover:text-white hover:border-brand-gray-500'
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* Filter toggle (mobile) */}
            <button
              onClick={() => setFiltersOpen(!filtersOpen)}
              className="sm:hidden flex items-center gap-2 border border-brand-gray-700 text-brand-gray-400 hover:text-white text-xs font-body font-medium tracking-widest uppercase px-4 py-2 transition-colors"
            >
              <SlidersHorizontal size={13} />
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-brand-red text-white text-[9px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort */}
            <div className="relative">
              <select
                value={filters.sort}
                onChange={(e) => setFilters((f) => ({ ...f, sort: e.target.value as FilterState['sort'] }))}
                className="appearance-none bg-brand-gray-900 border border-brand-gray-700 text-white text-xs font-body tracking-wide px-4 py-2 pr-8 outline-none hover:border-brand-gray-500 transition-colors cursor-pointer"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <ChevronDown size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-brand-gray-500 pointer-events-none" />
            </div>

            <p className="text-brand-gray-500 text-xs font-body hidden sm:block">
              {filtered.length} product{filtered.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar filters — desktop */}
          <aside className="hidden sm:block w-52 shrink-0 space-y-8">
            {/* Category */}
            <div>
              <h3 className="text-white text-xs font-body font-semibold tracking-widest uppercase mb-4">
                Category
              </h3>
              <div className="space-y-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    onClick={() => setFilters((f) => ({ ...f, category: cat.slug }))}
                    className={cn(
                      'block text-sm font-body transition-colors',
                      filters.category === cat.slug
                        ? 'text-white font-semibold'
                        : 'text-brand-gray-500 hover:text-white'
                    )}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Size */}
            <div>
              <h3 className="text-white text-xs font-body font-semibold tracking-widest uppercase mb-4">
                Size
              </h3>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setFilters((f) => ({ ...f, size: f.size === size ? '' : size }))}
                    className={cn(
                      'text-xs font-body px-2.5 py-1.5 border transition-colors',
                      filters.size === size
                        ? 'bg-white text-brand-black border-white'
                        : 'border-brand-gray-700 text-brand-gray-400 hover:text-white hover:border-brand-gray-500'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Price */}
            <div>
              <h3 className="text-white text-xs font-body font-semibold tracking-widest uppercase mb-4">
                Max Price: ${filters.maxPrice}
              </h3>
              <input
                type="range"
                min={20}
                max={200}
                step={5}
                value={filters.maxPrice}
                onChange={(e) => setFilters((f) => ({ ...f, maxPrice: +e.target.value }))}
                className="w-full accent-brand-red"
              />
              <div className="flex justify-between text-brand-gray-600 text-xs font-body mt-1">
                <span>$20</span>
                <span>$200</span>
              </div>
            </div>

            {/* Clear */}
            {activeFilterCount > 0 && (
              <button
                onClick={() => setFilters({ category: 'all', size: '', maxPrice: 200, sort: 'featured' })}
                className="flex items-center gap-1.5 text-brand-red text-xs font-body hover:text-brand-red-hover transition-colors"
              >
                <X size={12} /> Clear filters
              </button>
            )}
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-brand-gray-500 font-body text-lg mb-4">No products match your filters.</p>
                <button
                  onClick={() => setFilters({ category: 'all', size: '', maxPrice: 200, sort: 'featured' })}
                  className="text-white border border-brand-gray-700 text-xs font-body font-medium tracking-widest uppercase px-6 py-3 hover:border-white transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="bg-brand-black min-h-screen" />}>
      <ShopContent />
    </Suspense>
  );
}
