import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Use service key for server-side inserts (bypasses RLS)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
);

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const NOTIFY_EMAIL = 'gareth@recyclingquotes.com';

type LeadData = {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  company?: string;
  material_type?: string;
  service_needed?: string;
  location?: string;
  message?: string;
  source_page: string;
  form_type: 'quote' | 'contact';
};

// Simple rate limiting (in-memory, resets on deploy)
const submissions = new Map<string, number[]>();
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const window = 60 * 60 * 1000; // 1 hour
  const maxPerHour = 10;

  const times = (submissions.get(ip) || []).filter(t => now - t < window);
  if (times.length >= maxPerHour) return true;
  times.push(now);
  submissions.set(ip, times);
  return false;
}

async function sendEmailNotification(lead: LeadData) {
  if (!RESEND_API_KEY) return;

  const subject = lead.form_type === 'quote'
    ? `New Quote Request — ${lead.material_type || 'General'} — ${lead.first_name} ${lead.last_name}`
    : `New Contact Form — ${lead.first_name} ${lead.last_name}`;

  const html = `
    <div style="font-family: -apple-system, sans-serif; max-width: 600px;">
      <div style="background: #111916; color: white; padding: 24px; border-radius: 12px 12px 0 0;">
        <h1 style="margin: 0; font-size: 20px;">🔔 ${lead.form_type === 'quote' ? 'New Quote Request' : 'New Contact Form Submission'}</h1>
      </div>
      <div style="background: #f9fafb; padding: 24px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 12px 12px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td style="padding: 8px 0; color: #6b7280; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${lead.first_name} ${lead.last_name}</td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Email</td><td style="padding: 8px 0;"><a href="mailto:${lead.email}" style="color: #1B7A3D;">${lead.email}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #6b7280;">Phone</td><td style="padding: 8px 0;"><a href="tel:${lead.phone}" style="color: #1B7A3D;">${lead.phone}</a></td></tr>
          ${lead.company ? `<tr><td style="padding: 8px 0; color: #6b7280;">Company</td><td style="padding: 8px 0;">${lead.company}</td></tr>` : ''}
          ${lead.material_type ? `<tr><td style="padding: 8px 0; color: #6b7280;">Material</td><td style="padding: 8px 0;">${lead.material_type}</td></tr>` : ''}
          ${lead.service_needed ? `<tr><td style="padding: 8px 0; color: #6b7280;">Service</td><td style="padding: 8px 0;">${lead.service_needed}</td></tr>` : ''}
          ${lead.location ? `<tr><td style="padding: 8px 0; color: #6b7280;">Location</td><td style="padding: 8px 0;">${lead.location}</td></tr>` : ''}
          ${lead.message ? `<tr><td style="padding: 8px 0; color: #6b7280; vertical-align: top;">Message</td><td style="padding: 8px 0;">${lead.message}</td></tr>` : ''}
          <tr><td style="padding: 8px 0; color: #6b7280;">Source</td><td style="padding: 8px 0; font-size: 13px; color: #9ca3af;">${lead.source_page}</td></tr>
        </table>
        <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e5e7eb;">
          <a href="mailto:${lead.email}?subject=Re: Your Recycling Quote Request" style="display: inline-block; background: #1B7A3D; color: white; padding: 10px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px;">Reply to ${lead.first_name}</a>
        </div>
      </div>
    </div>
  `;

  try {
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev';
    const fromFormatted = fromEmail.includes('<') ? fromEmail : `Recycling Quotes <${fromEmail}>`;
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromFormatted,
        to: [NOTIFY_EMAIL, 'daniel@grossiweb.com'],
        subject,
        html,
      }),
    });
    const resData = await res.json();
    if (!res.ok) {
      console.error('Resend API error:', JSON.stringify(resData));
    } else {
      console.log('Email sent successfully:', resData.id);
    }
  } catch (err) {
    console.error('Email notification failed:', err);
  }
}

export async function POST(request: NextRequest) {
  try {
    // Rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many submissions. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await request.json();

    // Validate required fields
    const { first_name, last_name, email, phone, form_type, source_page } = body;
    if (!first_name || !last_name || !email || !phone || !form_type) {
      return NextResponse.json(
        { error: 'Please fill out all required fields.' },
        { status: 400 }
      );
    }

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const lead: LeadData = {
      first_name: first_name.trim(),
      last_name: last_name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      company: body.company?.trim() || null,
      material_type: body.material_type || null,
      service_needed: body.service_needed || null,
      location: body.location?.trim() || null,
      message: body.message?.trim() || null,
      source_page: source_page || '/',
      form_type,
    };

    // Save to Supabase (this is the critical part — never fails silently)
    const { error: dbError } = await supabase.from('leads').insert([{
      ...lead,
      status: 'new',
      created_at: new Date().toISOString(),
    }]);

    if (dbError) {
      console.error('Supabase insert error:', dbError);
      return NextResponse.json(
        { error: 'Something went wrong. Please call us at 817-946-5655.' },
        { status: 500 }
      );
    }

    // Send email notification
    await sendEmailNotification(lead);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Lead submission error:', err);
    return NextResponse.json(
      { error: 'Something went wrong. Please call us at 817-946-5655.' },
      { status: 500 }
    );
  }
}
