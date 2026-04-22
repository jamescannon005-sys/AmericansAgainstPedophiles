'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/shop', label: 'Shop' },
  { href: '/mission', label: 'Mission' },
  { href: '/about', label: 'About' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { itemCount, openCart } = useCart();
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300',
          scrolled
            ? 'bg-brand-black/95 backdrop-blur-md shadow-lg shadow-black/30'
            : 'bg-brand-black'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-white p-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

            {/* Desktop nav — left */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'text-xs font-body font-medium tracking-widest uppercase transition-colors',
                    pathname.startsWith(link.href)
                      ? 'text-white'
                      : 'text-brand-gray-400 hover:text-white'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Logo — center */}
            <Link
              href="/"
              className="absolute left-1/2 -translate-x-1/2 font-display text-2xl text-white tracking-widest hover:text-brand-gray-200 transition-colors"
            >
              SENTINEL
            </Link>

            {/* Icons — right */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-brand-gray-400 hover:text-white transition-colors"
                aria-label="Search"
              >
                <Search size={19} />
              </button>
              <Link
                href="/wishlist"
                className="p-2 text-brand-gray-400 hover:text-white transition-colors hidden sm:block"
                aria-label="Wishlist"
              >
                <Heart size={19} />
              </Link>
              <button
                onClick={openCart}
                className="p-2 text-brand-gray-400 hover:text-white transition-colors relative"
                aria-label={`Cart — ${itemCount} items`}
              >
                <ShoppingBag size={19} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-brand-red text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-brand-gray-800 bg-brand-gray-900 animate-fade-in">
            <div className="max-w-2xl mx-auto px-4 py-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    window.location.href = `/shop?q=${encodeURIComponent(searchQuery)}`;
                  }
                }}
                className="flex items-center gap-3"
              >
                <Search size={16} className="text-brand-gray-400 shrink-0" />
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="flex-1 bg-transparent text-white text-sm placeholder-brand-gray-500 outline-none font-body"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-brand-gray-500 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Mobile nav drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMenuOpen(false)} />
          <nav className="absolute left-0 top-0 bottom-0 w-72 bg-brand-black flex flex-col pt-20 px-8 animate-slide-in-right">
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-display text-3xl text-white tracking-widest hover:text-brand-gray-300 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/faq"
                className="font-display text-3xl text-white tracking-widest hover:text-brand-gray-300 transition-colors"
              >
                FAQ
              </Link>
              <Link
                href="/contact"
                className="font-display text-3xl text-white tracking-widest hover:text-brand-gray-300 transition-colors"
              >
                Contact
              </Link>
            </div>
            <div className="mt-auto pb-10">
              <p className="text-brand-gray-500 text-xs font-body tracking-wider uppercase">
                10% donated to child protection
              </p>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
