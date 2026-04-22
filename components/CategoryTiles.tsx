import Link from 'next/link';

const categories = [
  {
    slug: 'tshirts',
    label: 'T-Shirts',
    sub: 'From $34.99',
    bg: 'bg-brand-gray-800',
    accent: 'text-white',
  },
  {
    slug: 'hoodies',
    label: 'Hoodies',
    sub: 'From $84.99',
    bg: 'bg-brand-gray-900',
    accent: 'text-white',
  },
  {
    slug: 'crewnecks',
    label: 'Crewnecks',
    sub: 'From $69.99',
    bg: 'bg-brand-red',
    accent: 'text-white',
  },
  {
    slug: 'hats',
    label: 'Hats',
    sub: 'From $29.99',
    bg: 'bg-brand-gray-700',
    accent: 'text-white',
  },
];

export default function CategoryTiles() {
  return (
    <section className="bg-brand-black py-4 sm:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className={`group relative ${cat.bg} aspect-[3/2] flex flex-col items-start justify-end p-5 sm:p-7 overflow-hidden hover:opacity-90 transition-opacity`}
            >
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

              <div className="relative z-10">
                <p className={`font-display text-3xl sm:text-4xl ${cat.accent} tracking-widest leading-none`}>
                  {cat.label}
                </p>
                <p className="text-white/60 text-xs font-body tracking-widest uppercase mt-1">
                  {cat.sub}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
