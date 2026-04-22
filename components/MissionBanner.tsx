export default function MissionBanner() {
  return (
    <section className="bg-brand-red py-16 sm:py-20 relative overflow-hidden">
      {/* Marquee background text */}
      <div
        className="absolute inset-0 flex items-center overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
      >
        <div className="whitespace-nowrap font-display text-[8rem] text-white/5 tracking-widest animate-marquee">
          {Array(8).fill('PROTECT KIDS • NO TOLERANCE • STAND GUARD • ').join('')}
        </div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-white/70 text-xs font-body font-semibold tracking-[0.3em] uppercase mb-5">
          Our Promise
        </p>
        <blockquote className="font-display text-4xl sm:text-6xl lg:text-7xl text-white tracking-widest leading-tight">
          NO CHILD LEFT UNPROTECTED.
        </blockquote>
        <p className="text-white/70 text-base font-body leading-relaxed max-w-xl mx-auto mt-8">
          Every product sold supports organizations working to keep children safe from exploitation,
          trafficking, and abuse. Awareness is the first step. Action is the next.
        </p>
      </div>
    </section>
  );
}
