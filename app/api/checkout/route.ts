import { NextRequest, NextResponse } from 'next/server';

// ─── Stripe Payment Intent Route ─────────────────────────────────────────────
// To enable live payments:
// 1. npm install stripe
// 2. Add STRIPE_SECRET_KEY to .env.local
// 3. Uncomment the Stripe import and implementation below
// 4. On the client (checkout/page.tsx), call this endpoint to get the clientSecret,
//    then use stripe.confirmCardPayment(clientSecret, ...) to confirm payment.
// ─────────────────────────────────────────────────────────────────────────────

// import Stripe from 'stripe';
// const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-04-10' });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, items, shipping } = body;

    // Validate input
    if (!amount || typeof amount !== 'number' || amount < 50) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 });
    }

    // ── STRIPE IMPLEMENTATION ─────────────────────────────────────────────────
    // const paymentIntent = await stripe.paymentIntents.create({
    //   amount,           // amount in cents (e.g., 5999 = $59.99)
    //   currency: 'usd',
    //   automatic_payment_methods: { enabled: true }, // enables Apple Pay, Google Pay, etc.
    //   metadata: {
    //     orderItems: JSON.stringify(items.map((i: any) => ({ id: i.product.id, qty: i.quantity, size: i.size }))),
    //     shippingName: `${shipping.firstName} ${shipping.lastName}`,
    //     shippingEmail: shipping.email,
    //   },
    // });
    // return NextResponse.json({ clientSecret: paymentIntent.client_secret });
    // ─────────────────────────────────────────────────────────────────────────

    // Mock response for demo — remove when Stripe is configured
    const mockClientSecret = `pi_mock_${Date.now()}_secret_demo`;
    return NextResponse.json({
      clientSecret: mockClientSecret,
      message: 'Demo mode: configure STRIPE_SECRET_KEY to enable live payments',
    });
  } catch (error) {
    console.error('[Checkout API]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
