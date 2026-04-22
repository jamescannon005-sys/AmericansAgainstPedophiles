import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Marcus T.',
    location: 'Atlanta, GA',
    rating: 5,
    text: 'The Guardian Tee is legitimately the best quality graphic tee I own. Heavy, structured, print is crisp. And knowing the mission behind it makes it mean that much more.',
    product: 'GUARDIAN Graphic Tee',
  },
  {
    name: 'Jordan K.',
    location: 'Chicago, IL',
    rating: 5,
    text: "Bought three hoodies — one for me, one for my brother, one for a friend. Everyone asked where we got them. The quality is on par with premium brands charging twice the price.",
    product: 'SENTINEL Core Hoodie',
  },
  {
    name: 'Aisha R.',
    location: 'Houston, TX',
    rating: 5,
    text: "I was skeptical but the crewneck is unreal. Thick, heavy, embroidery is perfect. Shipped fast, fits exactly as described. I'll be ordering again.",
    product: 'Awareness Embroidered Crewneck',
  },
  {
    name: 'Devon M.',
    location: 'Los Angeles, CA',
    rating: 5,
    text: "This brand is the real deal. You can feel the intention behind it. The No Tolerance tee is bold without being preachy. Wear it proud.",
    product: 'No Tolerance Statement Tee',
  },
  {
    name: 'Taylor B.',
    location: 'New York, NY',
    rating: 5,
    text: "Ordered the snapback and the core hoodie. Both arrived fast, both fit perfectly. The snapback is clean — structured brim, tight embroidery. Worth every cent.",
    product: 'SENTINEL Snapback',
  },
  {
    name: 'Chris W.',
    location: 'Phoenix, AZ',
    rating: 5,
    text: "Supporting a brand that actually stands for something is rare. The pieces are premium, the mission is clear, and the customer service was fast and helpful. Five stars.",
    product: 'GUARDIAN Dad Hat',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-brand-gray-900 py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-3">
            Reviews
          </p>
          <h2 className="font-display text-5xl sm:text-6xl text-white tracking-widest">
            WHAT PEOPLE SAY
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-brand-black border border-brand-gray-800 p-6 flex flex-col gap-4 hover:border-brand-gray-700 transition-colors"
            >
              <div className="flex items-center gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={12} className="fill-brand-red text-brand-red" />
                ))}
              </div>
              <p className="text-brand-gray-300 text-sm font-body leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="border-t border-brand-gray-800 pt-4 flex items-center justify-between">
                <div>
                  <p className="text-white text-sm font-body font-semibold">{t.name}</p>
                  <p className="text-brand-gray-600 text-xs font-body">{t.location}</p>
                </div>
                <p className="text-brand-gray-600 text-xs font-body text-right">{t.product}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
