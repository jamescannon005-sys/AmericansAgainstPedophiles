import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-brand-black overflow-hidden min-h-[85vh] flex items-center">
      {/* Background texture / grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(248,248,248,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(248,248,248,.8) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Red accent bar — left */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />

      <div className="relative max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 py-24 w-full">
        <div className="max-w-4xl">
          {/* Overline */}
          <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-6 animate-fade-in">
            Awareness &bull; Action &bull; Protection
          </p>

          {/* Headline */}
          <h1 className="font-display text-[clamp(4rem,12vw,9rem)] leading-[0.92] text-white tracking-wide mb-8 animate-slide-up">
            PROTECT
            <br />
            <span className="text-brand-gray-600">KIDS.</span>
            <br />
            STAND
            <br />
            <span className="text-brand-red">AGAINST</span>
            <br />
            EXPLOITATION.
          </h1>

          {/* Sub-copy */}
          <p className="text-brand-gray-400 text-base sm:text-lg font-body leading-relaxed max-w-xl mb-10 animate-slide-up">
            Every piece carries a purpose. Premium streetwear built for those who believe
            protecting children isn&apos;t optional&mdash;it&apos;s non-negotiable.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-slide-up">
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gray-200 transition-colors"
            >
              Shop the Collection
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/mission"
              className="inline-flex items-center gap-2 border border-brand-gray-700 text-white text-xs font-body font-medium tracking-widest uppercase px-8 py-4 hover:border-white transition-colors"
            >
              Our Mission
            </Link>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap items-center gap-8 mt-16 pt-8 border-t border-brand-gray-800">
            {[
              { value: '10%', label: 'donated per order' },
              { value: '1,200+', label: 'orders shipped' },
              { value: '4.9★', label: 'average rating' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-white tracking-widest">{stat.value}</p>
                <p className="text-brand-gray-500 text-xs font-body tracking-widest uppercase mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
