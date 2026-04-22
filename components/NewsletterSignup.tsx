'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setStatus('loading');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="bg-brand-black border-t border-brand-gray-800 py-20 sm:py-24">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-4">
          Stay Connected
        </p>
        <h2 className="font-display text-4xl sm:text-5xl text-white tracking-widest mb-4">
          JOIN THE MOVEMENT
        </h2>
        <p className="text-brand-gray-400 text-sm font-body leading-relaxed mb-10">
          Get early access to new drops, exclusive discounts, and updates on how your purchases
          support child protection organizations worldwide.
        </p>

        {status === 'success' ? (
          <div className="flex items-center justify-center gap-3 bg-brand-gray-900 border border-brand-gray-700 px-8 py-5">
            <Check size={18} className="text-green-400" />
            <p className="text-white text-sm font-body font-medium">
              You&apos;re in. Watch your inbox for the next drop.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2" noValidate>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder="Your email address"
              className="flex-1 bg-brand-gray-900 border border-brand-gray-700 text-white placeholder-brand-gray-600 text-sm font-body px-5 py-4 outline-none focus:border-brand-gray-400 transition-colors"
              required
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="group inline-flex items-center justify-center gap-2 bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase px-7 py-4 hover:bg-brand-gray-200 transition-colors disabled:opacity-60 shrink-0"
            >
              {status === 'loading' ? 'Joining...' : 'Join Now'}
              {status !== 'loading' && (
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </form>
        )}

        {error && (
          <p className="text-brand-red text-xs font-body mt-3">{error}</p>
        )}
        {status === 'error' && (
          <p className="text-brand-red text-xs font-body mt-3">
            Something went wrong. Please try again.
          </p>
        )}

        <p className="text-brand-gray-600 text-xs font-body mt-4">
          No spam, ever. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
