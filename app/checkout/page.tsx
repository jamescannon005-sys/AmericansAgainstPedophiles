'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Shield, Lock, ChevronDown, ChevronUp, CreditCard } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice, calculateOrderSummary, US_STATES } from '@/lib/utils';
import { cn } from '@/lib/utils';

// ─── Stripe Integration ──────────────────────────────────────────────────────
// To enable live payments:
// 1. Set NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY in .env.local
// 2. Wrap this component in <Elements stripe={getStripe()} options={...}>
// 3. Replace the mock submit handler with useStripe() / useElements()
// 4. See /app/api/checkout/route.ts for the server-side PaymentIntent creation
// ─────────────────────────────────────────────────────────────────────────────

interface ShippingForm {
  firstName: string; lastName: string; email: string; phone: string;
  address1: string; address2: string; city: string; state: string; zip: string;
}

type Step = 'shipping' | 'payment' | 'review';

const STEPS: Step[] = ['shipping', 'payment', 'review'];

const INITIAL_SHIPPING: ShippingForm = {
  firstName: '', lastName: '', email: '', phone: '',
  address1: '', address2: '', city: '', state: '', zip: '',
};

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const summary = calculateOrderSummary(subtotal);

  const [step, setStep] = useState<Step>('shipping');
  const [shipping, setShipping] = useState<ShippingForm>(INITIAL_SHIPPING);
  const [errors, setErrors] = useState<Partial<ShippingForm>>({});
  const [orderSummaryOpen, setOrderSummaryOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // ─── Mock card fields (replace with Stripe Elements) ────────────────────────
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' });
  const [cardErrors, setCardErrors] = useState<Partial<typeof card>>({});

  const validateShipping = () => {
    const e: Partial<ShippingForm> = {};
    if (!shipping.firstName.trim()) e.firstName = 'Required';
    if (!shipping.lastName.trim()) e.lastName = 'Required';
    if (!shipping.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(shipping.email)) e.email = 'Valid email required';
    if (!shipping.address1.trim()) e.address1 = 'Required';
    if (!shipping.city.trim()) e.city = 'Required';
    if (!shipping.state) e.state = 'Required';
    if (!shipping.zip || !/^\d{5}(-\d{4})?$/.test(shipping.zip)) e.zip = 'Valid ZIP required';
    return e;
  };

  const validateCard = () => {
    const e: Partial<typeof card> = {};
    if (!card.name.trim()) e.name = 'Required';
    if (!card.number || card.number.replace(/\s/g, '').length < 16) e.number = 'Valid card number required';
    if (!card.expiry || !/^\d{2}\/\d{2}$/.test(card.expiry)) e.expiry = 'MM/YY format';
    if (!card.cvc || card.cvc.length < 3) e.cvc = 'Required';
    return e;
  };

  const handleShippingNext = () => {
    const e = validateShipping();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setStep('payment');
  };

  const handlePaymentNext = () => {
    const e = validateCard();
    if (Object.keys(e).length) { setCardErrors(e); return; }
    setCardErrors({});
    setStep('review');
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      // ── REAL STRIPE FLOW ───────────────────────────────────────────────────
      // const res = await fetch('/api/checkout', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ items, shipping, amount: Math.round(summary.total * 100) }),
      // });
      // const { clientSecret } = await res.json();
      // const { error } = await stripe.confirmCardPayment(clientSecret, {
      //   payment_method: { card: elements.getElement('card')!, billing_details: { name: card.name } },
      // });
      // if (error) throw error;
      // ──────────────────────────────────────────────────────────────────────
      await new Promise((r) => setTimeout(r, 1800)); // remove when Stripe is live
      clearCart();
      router.push('/order-confirmation');
    } catch {
      setLoading(false);
      alert('Payment failed. Please try again.');
    }
  };

  const fieldCls = (hasError: boolean) =>
    cn(
      'w-full bg-brand-gray-900 border text-white text-sm font-body px-4 py-3 outline-none transition-colors',
      hasError ? 'border-brand-red' : 'border-brand-gray-700 focus:border-brand-gray-400'
    );

  if (items.length === 0 && step === 'shipping') {
    return (
      <div className="bg-brand-black min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white font-body text-lg mb-4">Your cart is empty.</p>
          <Link href="/shop" className="text-white underline text-sm font-body">Continue shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-black min-h-screen">
      <div className="border-b border-brand-gray-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-display text-2xl text-white tracking-widest">SENTINEL</Link>
          <div className="flex items-center gap-2 text-brand-gray-500">
            <Lock size={14} />
            <span className="text-xs font-body">Secure Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Left: Form */}
          <div className="lg:col-span-3 space-y-8">
            {/* Progress */}
            <div className="flex items-center gap-4">
              {STEPS.map((s, i) => (
                <div key={s} className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-7 h-7 rounded-full flex items-center justify-center text-xs font-body font-bold transition-colors',
                      step === s
                        ? 'bg-white text-brand-black'
                        : STEPS.indexOf(step) > i
                          ? 'bg-brand-gray-700 text-white'
                          : 'border border-brand-gray-700 text-brand-gray-600'
                    )}
                  >
                    {i + 1}
                  </div>
                  <span className={cn(
                    'text-xs font-body font-medium tracking-widest uppercase hidden sm:block',
                    step === s ? 'text-white' : 'text-brand-gray-600'
                  )}>
                    {s}
                  </span>
                  {i < STEPS.length - 1 && <div className="w-8 h-px bg-brand-gray-800" />}
                </div>
              ))}
            </div>

            {/* Step: Shipping */}
            {step === 'shipping' && (
              <div className="space-y-5">
                <h2 className="font-display text-3xl text-white tracking-widest">SHIPPING INFO</h2>
                <div className="grid grid-cols-2 gap-4">
                  {(['firstName', 'lastName'] as const).map((f) => (
                    <div key={f}>
                      <label className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-400 mb-2">
                        {f === 'firstName' ? 'First Name' : 'Last Name'}
                      </label>
                      <input
                        type="text"
                        value={shipping[f]}
                        onChange={(e) => setShipping((s) => ({ ...s, [f]: e.target.value }))}
                        className={fieldCls(!!errors[f])}
                        placeholder={f === 'firstName' ? 'First' : 'Last'}
                      />
                      {errors[f] && <p className="text-brand-red text-xs font-body mt-1">{errors[f]}</p>}
                    </div>
                  ))}
                </div>
                {(['email', 'phone', 'address1', 'address2'] as const).map((f) => (
                  <div key={f}>
                    <label className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-400 mb-2">
                      {f === 'address1' ? 'Address' : f === 'address2' ? 'Apt / Suite (optional)' : f === 'email' ? 'Email' : 'Phone'}
                    </label>
                    <input
                      type={f === 'email' ? 'email' : f === 'phone' ? 'tel' : 'text'}
                      value={shipping[f]}
                      onChange={(e) => setShipping((s) => ({ ...s, [f]: e.target.value }))}
                      className={fieldCls(!!errors[f as keyof ShippingForm])}
                      placeholder={f === 'address2' ? 'Optional' : ''}
                    />
                    {errors[f as keyof ShippingForm] && (
                      <p className="text-brand-red text-xs font-body mt-1">{errors[f as keyof ShippingForm]}</p>
                    )}
                  </div>
                ))}
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-1">
                    <label className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-400 mb-2">State</label>
                    <select
                      value={shipping.state}
                      onChange={(e) => setShipping((s) => ({ ...s, state: e.target.value }))}
                      className={cn(fieldCls(!!errors.state), 'cursor-pointer')}
                    >
                      <option value="">State</option>
                      {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.state && <p className="text-brand-red text-xs font-body mt-1">{errors.state}</p>}
                  </div>
                  <div className="col-span-1">
                    <label className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-400 mb-2">City</label>
                    <input
                      type="text"
                      value={shipping.city}
                      onChange={(e) => setShipping((s) => ({ ...s, city: e.target.value }))}
                      className={fieldCls(!!errors.city)}
                    />
                    {errors.city && <p className="text-brand-red text-xs font-body mt-1">{errors.city}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-400 mb-2">ZIP</label>
                    <input
                      type="text"
                      value={shipping.zip}
                      onChange={(e) => setShipping((s) => ({ ...s, zip: e.target.value }))}
                      className={fieldCls(!!errors.zip)}
                      maxLength={10}
                    />
                    {errors.zip && <p className="text-brand-red text-xs font-body mt-1">{errors.zip}</p>}
                  </div>
                </div>
                <button
                  onClick={handleShippingNext}
                  className="w-full bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase py-4 hover:bg-brand-gray-200 transition-colors"
                >
                  Continue to Payment
                </button>
              </div>
            )}

            {/* Step: Payment */}
            {step === 'payment' && (
              <div className="space-y-5">
                <h2 className="font-display text-3xl text-white tracking-widest">PAYMENT</h2>

                {/* Apple Pay / Google Pay placeholders */}
                <div className="grid grid-cols-2 gap-3">
                  {['Apple Pay', 'Google Pay'].map((method) => (
                    <button
                      key={method}
                      className="border border-brand-gray-700 text-brand-gray-400 text-xs font-body font-medium py-3.5 flex items-center justify-center gap-2 hover:border-brand-gray-500 hover:text-white transition-colors"
                    >
                      {/* TODO: Replace with Apple Pay / Google Pay SDK buttons */}
                      {method}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-px bg-brand-gray-800" />
                  <span className="text-brand-gray-600 text-xs font-body">or pay with card</span>
                  <div className="flex-1 h-px bg-brand-gray-800" />
                </div>

                {/* SENTINEL: Replace the fields below with <CardElement> from @stripe/react-stripe-js */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-400 mb-2">
                      Name on Card
                    </label>
                    <input
                      type="text"
                      value={card.name}
                      onChange={(e) => setCard((c) => ({ ...c, name: e.target.value }))}
                      className={fieldCls(!!cardErrors.name)}
                      placeholder="Full name as on card"
                    />
                    {cardErrors.name && <p className="text-brand-red text-xs font-body mt-1">{cardErrors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-400 mb-2">
                      Card Number
                    </label>
                    {/* TODO: Replace with Stripe <CardNumberElement> */}
                    <div className={cn(fieldCls(!!cardErrors.number), 'flex items-center gap-2')}>
                      <CreditCard size={16} className="text-brand-gray-500 shrink-0" />
                      <input
                        type="text"
                        value={card.number}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, '').slice(0, 16);
                          setCard((c) => ({ ...c, number: v.replace(/(.{4})/g, '$1 ').trim() }));
                        }}
                        className="flex-1 bg-transparent outline-none placeholder-brand-gray-600"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>
                    {cardErrors.number && <p className="text-brand-red text-xs font-body mt-1">{cardErrors.number}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-400 mb-2">
                        Expiry
                      </label>
                      {/* TODO: Replace with Stripe <CardExpiryElement> */}
                      <input
                        type="text"
                        value={card.expiry}
                        onChange={(e) => {
                          const v = e.target.value.replace(/\D/g, '').slice(0, 4);
                          setCard((c) => ({ ...c, expiry: v.length > 2 ? `${v.slice(0, 2)}/${v.slice(2)}` : v }));
                        }}
                        className={fieldCls(!!cardErrors.expiry)}
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                      {cardErrors.expiry && <p className="text-brand-red text-xs font-body mt-1">{cardErrors.expiry}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-body font-semibold tracking-widest uppercase text-brand-gray-400 mb-2">
                        CVC
                      </label>
                      {/* TODO: Replace with Stripe <CardCvcElement> */}
                      <input
                        type="text"
                        value={card.cvc}
                        onChange={(e) => setCard((c) => ({ ...c, cvc: e.target.value.replace(/\D/g, '').slice(0, 4) }))}
                        className={fieldCls(!!cardErrors.cvc)}
                        placeholder="CVC"
                        maxLength={4}
                      />
                      {cardErrors.cvc && <p className="text-brand-red text-xs font-body mt-1">{cardErrors.cvc}</p>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-brand-gray-500" />
                  <p className="text-brand-gray-500 text-xs font-body">
                    Your payment info is encrypted and never stored.
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('shipping')}
                    className="border border-brand-gray-700 text-white text-xs font-body font-medium tracking-widest uppercase px-6 py-4 hover:border-white transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePaymentNext}
                    className="flex-1 bg-white text-brand-black text-xs font-body font-bold tracking-widest uppercase py-4 hover:bg-brand-gray-200 transition-colors"
                  >
                    Review Order
                  </button>
                </div>
              </div>
            )}

            {/* Step: Review */}
            {step === 'review' && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl text-white tracking-widest">REVIEW ORDER</h2>

                {/* Shipping summary */}
                <div className="bg-brand-gray-900 border border-brand-gray-800 p-5 space-y-2">
                  <div className="flex justify-between">
                    <p className="text-brand-gray-400 text-xs font-body font-semibold tracking-widest uppercase">Shipping to</p>
                    <button onClick={() => setStep('shipping')} className="text-brand-gray-500 text-xs font-body hover:text-white transition-colors">Edit</button>
                  </div>
                  <p className="text-white text-sm font-body">
                    {shipping.firstName} {shipping.lastName} &bull; {shipping.address1}, {shipping.city}, {shipping.state} {shipping.zip}
                  </p>
                  <p className="text-brand-gray-500 text-xs font-body">{shipping.email}</p>
                </div>

                {/* Payment summary */}
                <div className="bg-brand-gray-900 border border-brand-gray-800 p-5">
                  <div className="flex justify-between mb-2">
                    <p className="text-brand-gray-400 text-xs font-body font-semibold tracking-widest uppercase">Payment</p>
                    <button onClick={() => setStep('payment')} className="text-brand-gray-500 text-xs font-body hover:text-white transition-colors">Edit</button>
                  </div>
                  <p className="text-white text-sm font-body flex items-center gap-2">
                    <CreditCard size={14} className="text-brand-gray-500" />
                    Card ending in {card.number.slice(-4)} &bull; {card.expiry}
                  </p>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={loading}
                  className="w-full bg-brand-red text-white text-xs font-body font-bold tracking-widest uppercase py-5 hover:bg-brand-red-hover transition-colors disabled:opacity-60"
                >
                  {loading ? 'Processing...' : `Place Order — ${formatPrice(summary.total)}`}
                </button>
                <p className="text-center text-brand-gray-600 text-xs font-body">
                  By placing your order you agree to our Terms of Service and Privacy Policy.
                  10% of your order will be donated to child protection organizations.
                </p>
              </div>
            )}
          </div>

          {/* Right: Order summary */}
          <div className="lg:col-span-2">
            {/* Mobile toggle */}
            <button
              className="w-full flex items-center justify-between bg-brand-gray-900 border border-brand-gray-800 px-5 py-4 lg:hidden mb-4"
              onClick={() => setOrderSummaryOpen(!orderSummaryOpen)}
            >
              <span className="text-white text-xs font-body font-semibold tracking-widest uppercase">
                Order Summary ({items.length} items)
              </span>
              <div className="flex items-center gap-2">
                <span className="text-white text-sm font-body font-semibold">{formatPrice(summary.total)}</span>
                {orderSummaryOpen ? <ChevronUp size={16} className="text-brand-gray-400" /> : <ChevronDown size={16} className="text-brand-gray-400" />}
              </div>
            </button>

            <div className={cn('bg-brand-gray-900 border border-brand-gray-800 p-6 space-y-5', !orderSummaryOpen && 'hidden lg:block')}>
              <h3 className="font-display text-2xl text-white tracking-widest hidden lg:block">ORDER SUMMARY</h3>

              {/* Items */}
              <div className="space-y-4 max-h-72 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.cartKey} className="flex gap-3">
                    <div className="relative w-14 h-18 bg-brand-gray-800 shrink-0">
                      <Image src={item.product.images[0]} alt={item.product.name} fill sizes="56px" className="object-cover" />
                      <span className="absolute -top-1.5 -right-1.5 bg-brand-gray-600 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-body font-medium leading-snug truncate">{item.product.name}</p>
                      <p className="text-brand-gray-500 text-[10px] font-body">{item.color} / {item.size}</p>
                    </div>
                    <span className="text-white text-xs font-body font-semibold shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="border-t border-brand-gray-800 pt-4 space-y-3">
                {[
                  { label: 'Subtotal', value: formatPrice(summary.subtotal) },
                  { label: 'Shipping', value: summary.shipping === 0 ? 'Free' : formatPrice(summary.shipping), green: summary.shipping === 0 },
                  { label: 'Tax (est.)', value: formatPrice(summary.tax) },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between text-sm font-body">
                    <span className="text-brand-gray-400">{row.label}</span>
                    <span className={row.green ? 'text-green-400 font-medium' : 'text-white'}>{row.value}</span>
                  </div>
                ))}
                <div className="border-t border-brand-gray-800 pt-3 flex justify-between">
                  <span className="text-white font-body font-semibold">Total</span>
                  <span className="text-white font-body font-bold text-lg">{formatPrice(summary.total)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <Shield size={13} className="text-brand-gray-500 shrink-0" />
                <p className="text-brand-gray-600 text-[10px] font-body">
                  Payments secured by Stripe. 10% donated to child protection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
