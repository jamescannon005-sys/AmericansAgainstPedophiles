'use client';

import { useState } from 'react';
import type { Metadata } from 'next';
import { Check, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const validate = () => {
    const e: Partial<typeof form> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setStatus('loading');
    // TODO: Replace with real API call (Resend, Formspree, etc.)
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('success');
  };

  const field = (id: keyof typeof form, label: string, type = 'text', rows?: number) => (
    <div>
      <label htmlFor={id} className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-300 mb-2">
        {label}
      </label>
      {rows ? (
        <textarea
          id={id}
          rows={rows}
          value={form[id]}
          onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
          className="w-full bg-brand-gray-900 border border-brand-gray-700 text-white placeholder-brand-gray-600 text-sm font-body px-4 py-3 outline-none focus:border-brand-gray-400 transition-colors resize-none"
          placeholder={`Your ${label.toLowerCase()}`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={form[id]}
          onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
          className="w-full bg-brand-gray-900 border border-brand-gray-700 text-white placeholder-brand-gray-600 text-sm font-body px-4 py-3 outline-none focus:border-brand-gray-400 transition-colors"
          placeholder={`Your ${label.toLowerCase()}`}
        />
      )}
      {errors[id] && <p className="text-brand-red text-xs font-body mt-1">{errors[id]}</p>}
    </div>
  );

  return (
    <div className="bg-brand-black min-h-screen">
      <div className="border-b border-brand-gray-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-brand-red text-xs font-body font-semibold tracking-[0.3em] uppercase mb-3">Reach Out</p>
          <h1 className="font-display text-5xl sm:text-6xl text-white tracking-widest">CONTACT</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          {/* Info */}
          <div className="space-y-8">
            {[
              { icon: Mail, label: 'Email', value: 'support@sentinelbrand.com' },
              { icon: Clock, label: 'Response time', value: 'Within 24 hours' },
              { icon: MapPin, label: 'Based in', value: 'United States' },
            ].map((item) => (
              <div key={item.label}>
                <item.icon size={18} className="text-brand-red mb-2" />
                <p className="text-brand-gray-500 text-xs font-body uppercase tracking-widest">{item.label}</p>
                <p className="text-white text-sm font-body mt-0.5">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="sm:col-span-2">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                <div className="w-14 h-14 bg-green-600 rounded-full flex items-center justify-center">
                  <Check size={24} className="text-white" />
                </div>
                <h2 className="font-display text-3xl text-white tracking-widest">MESSAGE SENT</h2>
                <p className="text-brand-gray-400 text-sm font-body max-w-sm">
                  We&apos;ll get back to you within 24 hours. Thank you for reaching out.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-2 gap-4">
                  {field('name', 'Full Name')}
                  {field('email', 'Email', 'email')}
                </div>
                {field('subject', 'Subject')}
                {field('message', 'Message', 'text', 6)}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase py-4 hover:bg-brand-gray-200 transition-colors disabled:opacity-60"
                >
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </button>
                {status === 'error' && (
                  <p className="text-brand-red text-xs font-body text-center">
                    Something went wrong. Please email us directly.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
