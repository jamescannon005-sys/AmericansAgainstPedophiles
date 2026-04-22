'use client';

import { useState, use } from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Star, Minus, Plus, ShoppingBag, Heart, Shield, Truck, RotateCcw, Check } from 'lucide-react';
import { getProductBySlug, getRelatedProducts } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { cn, formatPrice } from '@/lib/utils';
import ProductCard from '@/components/ProductCard';

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(slug, product.category);
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addItem(product, selectedSize, selectedColor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-brand-black min-h-screen">
      {/* Breadcrumb */}
      <div className="border-b border-brand-gray-800 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs font-body text-brand-gray-500">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
            <span>/</span>
            <Link
              href={`/shop?category=${product.category}`}
              className="hover:text-white transition-colors capitalize"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-white truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* Image gallery */}
          <div className="flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-x-visible">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    'relative shrink-0 w-16 h-20 sm:w-20 sm:h-24 bg-brand-gray-800 overflow-hidden border transition-colors',
                    i === activeImage ? 'border-white' : 'border-transparent hover:border-brand-gray-600'
                  )}
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Main image */}
            <div className="relative flex-1 aspect-[4/5] bg-brand-gray-800 overflow-hidden">
              <Image
                src={product.images[activeImage]}
                alt={product.name}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              {product.badge && (
                <span
                  className={cn(
                    'absolute top-4 left-4 text-[10px] font-body font-bold tracking-widest uppercase px-3 py-1.5',
                    product.badge === 'Sale' ? 'bg-brand-red text-white' : 'bg-brand-black text-white'
                  )}
                >
                  {product.badge}
                </span>
              )}
            </div>
          </div>

          {/* Product info */}
          <div className="flex flex-col">
            {/* Title & price */}
            <div className="mb-6">
              <h1 className="font-display text-4xl sm:text-5xl text-white tracking-widest leading-tight mb-3">
                {product.name.toUpperCase()}
              </h1>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className={
                        i < Math.round(product.rating)
                          ? 'fill-brand-red text-brand-red'
                          : 'fill-brand-gray-700 text-brand-gray-700'
                      }
                    />
                  ))}
                </div>
                <span className="text-brand-gray-400 text-xs font-body">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-white text-2xl font-body font-semibold">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-brand-gray-500 text-lg font-body line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
              </div>
              {product.donationNote && (
                <p className="text-brand-red text-xs font-body mt-2 flex items-center gap-1.5">
                  <Shield size={12} /> {product.donationNote}
                </p>
              )}
            </div>

            {/* Color selection */}
            <div className="mb-6">
              <p className="text-white text-xs font-body font-semibold tracking-widest uppercase mb-3">
                Color: <span className="font-normal text-brand-gray-400">{selectedColor}</span>
              </p>
              <div className="flex items-center gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                    className={cn(
                      'w-8 h-8 rounded-full border-2 transition-all',
                      selectedColor === color.name
                        ? 'border-white scale-110'
                        : 'border-brand-gray-700 hover:border-brand-gray-400'
                    )}
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size selection */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <p className={cn(
                  'text-xs font-body font-semibold tracking-widest uppercase',
                  sizeError ? 'text-brand-red' : 'text-white'
                )}>
                  {sizeError ? 'Please select a size' : 'Size'}
                </p>
                <button className="text-brand-gray-500 text-xs font-body underline hover:text-white transition-colors">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={cn(
                      'min-w-[3rem] px-3 py-2.5 text-xs font-body font-medium border transition-colors',
                      selectedSize === size
                        ? 'bg-white text-brand-black border-white'
                        : sizeError
                          ? 'border-brand-red text-brand-gray-400 hover:border-brand-red'
                          : 'border-brand-gray-700 text-brand-gray-400 hover:text-white hover:border-brand-gray-500'
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center border border-brand-gray-700">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease"
                  className="w-11 h-12 flex items-center justify-center text-brand-gray-400 hover:text-white transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="w-12 text-center text-white text-sm font-body font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase"
                  className="w-11 h-12 flex items-center justify-center text-brand-gray-400 hover:text-white transition-colors"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={cn(
                  'flex-1 py-3.5 text-xs font-body font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-200',
                  added
                    ? 'bg-green-600 text-white'
                    : 'bg-white text-brand-black hover:bg-brand-gray-200'
                )}
              >
                {added ? <Check size={14} /> : <ShoppingBag size={14} />}
                {added ? 'Added to Cart' : 'Add to Cart'}
              </button>

              <button
                onClick={() => setWishlisted(!wishlisted)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-12 h-12 border border-brand-gray-700 flex items-center justify-center text-brand-gray-400 hover:text-white hover:border-brand-gray-500 transition-colors"
              >
                <Heart
                  size={16}
                  className={wishlisted ? 'fill-brand-red text-brand-red' : ''}
                />
              </button>
            </div>

            {/* Trust badges */}
            <div className="border-t border-brand-gray-800 pt-6 grid grid-cols-3 gap-4 mb-6">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'Orders over $75' },
                { icon: RotateCcw, label: 'Easy Returns', sub: '30-day window' },
                { icon: Shield, label: 'Secure Checkout', sub: 'Stripe encrypted' },
              ].map((badge) => (
                <div key={badge.label} className="text-center">
                  <badge.icon size={18} className="text-brand-gray-400 mx-auto mb-1.5" />
                  <p className="text-white text-xs font-body font-medium">{badge.label}</p>
                  <p className="text-brand-gray-600 text-[10px] font-body">{badge.sub}</p>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="border-t border-brand-gray-800 pt-6 space-y-4">
              <p className="text-brand-gray-300 text-sm font-body leading-relaxed">
                {product.description}
              </p>
              <div>
                <p className="text-white text-xs font-body font-semibold tracking-widest uppercase mb-3">
                  Details
                </p>
                <ul className="space-y-1.5">
                  {product.details.map((detail, i) => (
                    <li key={i} className="text-brand-gray-400 text-sm font-body flex items-start gap-2">
                      <span className="text-brand-red mt-1.5 text-[6px]">&#9632;</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20 sm:mt-28">
            <div className="border-t border-brand-gray-800 pt-12 mb-10">
              <h2 className="font-display text-4xl sm:text-5xl text-white tracking-widest">
                YOU MAY ALSO LIKE
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-30 sm:hidden bg-brand-black border-t border-brand-gray-800 p-4">
        <button
          onClick={handleAddToCart}
          className={cn(
            'w-full py-4 text-xs font-body font-bold tracking-widest uppercase flex items-center justify-center gap-2 transition-all',
            added ? 'bg-green-600 text-white' : 'bg-white text-brand-black'
          )}
        >
          {added ? <Check size={14} /> : <ShoppingBag size={14} />}
          {added ? 'Added!' : !selectedSize ? 'Select Size' : `Add to Cart — ${formatPrice(product.price * quantity)}`}
        </button>
      </div>
    </div>
  );
}
