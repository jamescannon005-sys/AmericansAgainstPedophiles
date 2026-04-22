import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Shield, Heart, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn who we are and why we built SENTINEL — a premium streetwear brand standing for child protection and anti-exploitation awareness.',
};

export default function AboutPage() {
  return (
    <div className="bg-brand-black min-h-screen">
      {/* Hero */}
      <div className="relative border-b border-brand-gray-800 py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-red" />
        <div className="max-w-4xl mx-auto">
          <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-4">
            Who We Are
          </p>
          <h1 className="font-display text-[clamp(4rem,10vw,8rem)] text-white tracking-widest leading-[0.92] mb-8">
            BUILT WITH
            <br />
            PURPOSE.
          </h1>
          <p className="text-brand-gray-300 text-lg font-body leading-relaxed max-w-2xl">
            SENTINEL isn&apos;t just a clothing brand. It&apos;s a statement — built by people who believe that
            awareness, action, and community can make a real difference in protecting children from
            exploitation and abuse.
          </p>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
        <div>
          <h2 className="font-display text-4xl text-white tracking-widest mb-6">THE STORY</h2>
          <div className="space-y-5 text-brand-gray-300 text-base font-body leading-relaxed">
            <p>
              SENTINEL was founded on a simple conviction: that fashion and advocacy don&apos;t have to
              be separate. We saw a gap — premium streetwear brands commanding serious attention,
              and causes that deserved that same attention going largely unnoticed.
            </p>
            <p>
              We built a brand that speaks clearly. Not through noise, but through design. Every
              piece is made to the highest standard — not as an afterthought, but because the
              mission deserves to be worn with pride, not excused.
            </p>
            <p>
              Every order funds organizations actively working to protect children from trafficking,
              exploitation, and abuse. Ten percent — every single time, automatically.
            </p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h2 className="font-display text-4xl text-white tracking-widest mb-8">WHAT WE STAND FOR</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: Shield,
                title: 'Protection',
                body: 'Children deserve safety as a baseline, not a luxury. We stand for every measure that makes their world safer.',
              },
              {
                icon: Zap,
                title: 'Action',
                body: 'Awareness without action is noise. Every purchase funds real work at real organizations doing real things.',
              },
              {
                icon: Heart,
                title: 'Community',
                body: "This movement grows through people who wear it, share it, and live it. You're part of the wall.",
              },
            ].map((v) => (
              <div key={v.title} className="bg-brand-gray-900 border border-brand-gray-800 p-7">
                <v.icon size={24} className="text-brand-red mb-5" />
                <h3 className="font-display text-2xl text-white tracking-widest mb-3">{v.title.toUpperCase()}</h3>
                <p className="text-brand-gray-400 text-sm font-body leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="border-t border-brand-gray-800 pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl text-white tracking-widest mb-2">
              JOIN THE MOVEMENT
            </h2>
            <p className="text-brand-gray-400 text-sm font-body">
              Every piece worn is a statement made.
            </p>
          </div>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gray-200 transition-colors shrink-0"
          >
            Shop Now <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
