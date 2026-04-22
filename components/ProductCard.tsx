'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '@/types';
import { cn, formatPrice } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

interface Props {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className }: Props) {
  const { addItem } = useCart();
  const [wishlisted, setWishlisted] = useState(false);
  const [adding, setAdding] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);

  const handleQuickAdd = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setAdding(true);
    const defaultSize = product.sizes[product.sizes.length > 2 ? 2 : 0];
    const defaultColor = product.colors[0].name;
    addItem(product, defaultSize, defaultColor, 1);
    await new Promise((r) => setTimeout(r, 700));
    setAdding(false);
  };

  return (
    <div className={cn('group relative flex flex-col', className)}>
      <Link href={`/shop/${product.slug}`} className="block">
        {/* Image */}
        <div className="relative aspect-[4/5] bg-brand-gray-800 overflow-hidden">
          <Image
            src={product.images[imgIndex] ?? product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />

          {/* Badge */}
          {product.badge && (
            <span
              className={cn(
                'absolute top-3 left-3 text-[10px] font-body font-bold tracking-widest uppercase px-2 py-1',
                product.badge === 'Sale'
                  ? 'bg-brand-red text-white'
                  : 'bg-brand-black text-white'
              )}
            >
              {product.badge}
            </span>
          )}

          {/* Wishlist */}
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setWishlisted(!wishlisted);
            }}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className="absolute top-3 right-3 p-1.5 bg-brand-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-brand-black"
          >
            <Heart
              size={14}
              className={cn('transition-colors', wishlisted ? 'fill-brand-red text-brand-red' : 'text-white')}
            />
          </button>

          {/* Image dots — show on hover if multiple images */}
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              {product.images.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setImgIndex(i);
                  }}
                  className={cn(
                    'w-1.5 h-1.5 rounded-full transition-colors',
                    i === imgIndex ? 'bg-white' : 'bg-white/40'
                  )}
                />
              ))}
            </div>
          )}

          {/* Quick add — appears on hover */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button
              onClick={handleQuickAdd}
              className={cn(
                'w-full py-3 text-xs font-body font-semibold tracking-widest uppercase flex items-center justify-center gap-2 transition-colors',
                adding
                  ? 'bg-brand-gray-700 text-brand-gray-300'
                  : 'bg-brand-black text-white hover:bg-brand-red'
              )}
            >
              <ShoppingBag size={13} />
              {adding ? 'Added' : 'Quick Add'}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="pt-3 pb-1">
          <h3 className="text-white text-sm font-body font-medium tracking-wide truncate">
            {product.name}
          </h3>
          <div className="flex items-center justify-between mt-1">
            <div className="flex items-center gap-2">
              <span className="text-white text-sm font-body font-semibold">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-brand-gray-500 text-sm font-body line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              <Star size={11} className="fill-brand-gray-400 text-brand-gray-400" />
              <span className="text-brand-gray-400 text-xs font-body">{product.rating}</span>
            </div>
          </div>
          {/* Color swatches */}
          <div className="flex items-center gap-1.5 mt-2">
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="w-3 h-3 rounded-full border border-brand-gray-600"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>
      </Link>
    </div>
  );
}
