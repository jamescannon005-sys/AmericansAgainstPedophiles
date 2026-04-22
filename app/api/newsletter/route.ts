import { NextRequest, NextResponse } from 'next/server';

// ─── Newsletter Signup Route ─────────────────────────────────────────────────
// Plug in your preferred email provider:
//
// Option A — Resend (https://resend.com):
//   npm install resend
//   Set RESEND_API_KEY in .env.local
//
// Option B — Mailchimp (https://mailchimp.com):
//   Set MAILCHIMP_API_KEY and MAILCHIMP_LIST_ID in .env.local
//
// Option C — ConvertKit / Klaviyo / etc. — follow their API docs
// ─────────────────────────────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
    }

    // ── RESEND EXAMPLE ────────────────────────────────────────────────────────
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.contacts.create({
    //   email,
    //   audienceId: process.env.RESEND_AUDIENCE_ID!,
    // });
    // ─────────────────────────────────────────────────────────────────────────

    // ── MAILCHIMP EXAMPLE ─────────────────────────────────────────────────────
    // const response = await fetch(
    //   `https://us1.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_LIST_ID}/members`,
    //   {
    //     method: 'POST',
    //     headers: {
    //       Authorization: `Bearer ${process.env.MAILCHIMP_API_KEY}`,
    //       'Content-Type': 'application/json',
    //     },
    //     body: JSON.stringify({ email_address: email, status: 'subscribed' }),
    //   }
    // );
    // if (!response.ok) throw new Error('Mailchimp error');
    // ─────────────────────────────────────────────────────────────────────────

    console.log(`[Newsletter] New subscriber: ${email}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[Newsletter API]', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
