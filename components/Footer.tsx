import Link from 'next/link';
import { Instagram, Twitter, Youtube } from 'lucide-react';

const shopLinks = [
  { href: '/shop?category=tshirts', label: 'T-Shirts' },
  { href: '/shop?category=hoodies', label: 'Hoodies' },
  { href: '/shop?category=crewnecks', label: 'Crewnecks' },
  { href: '/shop?category=hats', label: 'Hats' },
];

const infoLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/mission', label: 'Our Mission' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

const policyLinks = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Service' },
  { href: '/shipping', label: 'Shipping & Returns' },
];

export default function Footer() {
  return (
    <footer className="bg-brand-gray-900 border-t border-brand-gray-800">
      {/* Donation banner */}
      <div className="bg-brand-red py-4 px-4 text-center">
        <p className="text-white text-xs font-body font-medium tracking-widest uppercase">
          10% of every purchase donated to child protection organizations &mdash; every order counts
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-3xl text-white tracking-widest block mb-4">
              SENTINEL
            </Link>
            <p className="text-brand-gray-400 text-sm font-body leading-relaxed max-w-xs">
              Awareness. Action. Protection. A brand built for those who stand against exploitation
              and stand for the innocent.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-brand-gray-500 hover:text-white transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="text-brand-gray-500 hover:text-white transition-colors"
              >
                <Twitter size={18} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-brand-gray-500 hover:text-white transition-colors"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-white text-xs font-body font-semibold tracking-widest uppercase mb-5">
              Shop
            </h3>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-gray-400 hover:text-white text-sm font-body transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-white text-xs font-body font-semibold tracking-widest uppercase mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-gray-400 hover:text-white text-sm font-body transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-white text-xs font-body font-semibold tracking-widest uppercase mb-5">
              Policies
            </h3>
            <ul className="space-y-3">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-brand-gray-400 hover:text-white text-sm font-body transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-gray-800 mt-14 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-brand-gray-600 text-xs font-body tracking-wide">
            &copy; {new Date().getFullYear()} SENTINEL Brand. All rights reserved.
          </p>
          <p className="text-brand-gray-600 text-xs font-body tracking-wide text-center">
            Standing for the innocent &mdash; every single day.
          </p>
          <div className="flex items-center gap-2">
            {/* Payment icons — replace with actual SVGs */}
            {['Visa', 'MC', 'Amex', 'Apple', 'GPay'].map((method) => (
              <span
                key={method}
                className="bg-brand-gray-800 text-brand-gray-500 text-[9px] font-medium px-1.5 py-0.5 rounded"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
