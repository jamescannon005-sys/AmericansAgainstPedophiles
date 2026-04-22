import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Our Mission',
  description: 'SENTINEL exists to raise awareness and fund action against child exploitation. Learn about our mission and the organizations we support.',
};

const stats = [
  { value: '1 in 6', label: 'children will be sexually abused before age 18' },
  { value: '4.8M', label: 'people are victims of forced sexual exploitation globally' },
  { value: '$10K+', label: 'donated to child protection organizations since launch' },
  { value: '10%', label: 'of every SENTINEL purchase goes directly to the cause' },
];

const orgs = [
  {
    name: 'National Center for Missing & Exploited Children',
    url: 'https://www.missingkids.org',
    description: 'The nation\'s clearinghouse for missing and sexually exploited children — operating the CyberTipline and providing resources to families and law enforcement.',
  },
  {
    name: 'International Justice Mission',
    url: 'https://www.ijm.org',
    description: 'A global organization working to protect people in poverty from violence, including child trafficking and forced sexual exploitation.',
  },
  {
    name: 'Polaris Project',
    url: 'https://polarisproject.org',
    description: 'Operating the U.S. National Human Trafficking Hotline and running programs that equip survivors and disrupt trafficking networks.',
  },
  {
    name: 'Darkness to Light',
    url: 'https://www.d2l.org',
    description: 'A public health organization focused on preventing child sexual abuse through community education and awareness programs.',
  },
];

export default function MissionPage() {
  return (
    <div className="bg-brand-black min-h-screen">
      {/* Hero */}
      <div className="relative bg-brand-red py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative max-w-4xl mx-auto">
          <p className="text-white/70 text-xs font-body font-semibold tracking-[0.3em] uppercase mb-4">
            Why We Exist
          </p>
          <h1 className="font-display text-[clamp(4rem,10vw,8rem)] text-white tracking-widest leading-[0.92] mb-8">
            THE MISSION.
          </h1>
          <p className="text-white/80 text-lg font-body leading-relaxed max-w-2xl">
            Child exploitation is not a distant problem. It happens everywhere, in every community,
            at devastating scale. SENTINEL exists to make awareness impossible to ignore — and to put
            real money into the hands of those fighting it.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {stats.map((s) => (
            <div key={s.label} className="border border-brand-gray-800 p-6 text-center">
              <p className="font-display text-3xl sm:text-4xl text-brand-red tracking-widest mb-2">
                {s.value}
              </p>
              <p className="text-brand-gray-400 text-xs font-body leading-snug">{s.label}</p>
            </div>
          ))}
        </div>

        {/* How it works */}
        <div>
          <h2 className="font-display text-4xl text-white tracking-widest mb-8">HOW IT WORKS</h2>
          <div className="space-y-6">
            {[
              {
                step: '01',
                title: 'You Shop',
                body: 'Every product in the SENTINEL collection is premium quality streetwear, made to last. When you buy, you get something worth owning.',
              },
              {
                step: '02',
                title: 'We Donate',
                body: 'Ten percent of your purchase price is automatically set aside and routed to vetted child protection organizations every month.',
              },
              {
                step: '03',
                title: 'They Act',
                body: 'The organizations we support operate survivor services, advocacy campaigns, community education programs, and direct intervention. Your money does real work.',
              },
              {
                step: '04',
                title: 'You Wear the Message',
                body: 'Every time someone sees your SENTINEL piece and asks about it, the conversation gets started. Awareness compounds. That matters.',
              },
            ].map((item) => (
              <div key={item.step} className="flex gap-6 items-start">
                <span className="font-display text-5xl text-brand-red/30 tracking-widest shrink-0 leading-none">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-white tracking-widest mb-2">
                    {item.title.toUpperCase()}
                  </h3>
                  <p className="text-brand-gray-400 text-sm font-body leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Organizations */}
        <div>
          <h2 className="font-display text-4xl text-white tracking-widest mb-3">
            ORGANIZATIONS WE SUPPORT
          </h2>
          <p className="text-brand-gray-400 text-sm font-body mb-8">
            We direct donations to verified, high-impact organizations fighting child exploitation
            on multiple fronts.
          </p>
          <div className="space-y-4">
            {orgs.map((org) => (
              <div key={org.name} className="bg-brand-gray-900 border border-brand-gray-800 p-6 hover:border-brand-gray-700 transition-colors">
                <a
                  href={org.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white font-body font-semibold text-sm hover:text-brand-gray-300 transition-colors"
                >
                  {org.name} ↗
                </a>
                <p className="text-brand-gray-500 text-sm font-body mt-2 leading-relaxed">
                  {org.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-brand-red p-8 sm:p-10 text-center">
          <h2 className="font-display text-4xl sm:text-5xl text-white tracking-widest mb-4">
            BE PART OF IT
          </h2>
          <p className="text-white/80 text-sm font-body mb-8 max-w-lg mx-auto">
            Every purchase. Every conversation. Every person who wears this brand and explains
            what it stands for. That&apos;s how this grows.
          </p>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 bg-brand-black text-white text-xs font-body font-bold tracking-widest uppercase px-8 py-4 hover:bg-brand-gray-900 transition-colors"
          >
            Shop the Collection
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
