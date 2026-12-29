import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseServerClient, isSupabaseConfigured } from '@/lib/supabase/server';

const ALLOWED_CATEGORIES = new Set([
  'General Feedback',
  'Bug Report',
  'Game Suggestion',
  'Feature Request',
  'UI/UX Suggestion',
  'Other',
]);

// Simple in-memory sliding-window rate limiter per IP (for single-instance / edge protection)
const rateMap = new Map<string, number[]>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateMap.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS) {
    rateMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateMap.set(ip, timestamps);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: 'Too many feedback submissions. Please wait a minute and try again.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const {
      name = '',
      email = '',
      category = '',
      subject = '',
      message = '',
      website = '', // honeypot field
    } = body ?? {};

    // Honeypot check
    if (typeof website === 'string' && website.trim().length > 0) {
      return NextResponse.json({ ok: true, mode: 'filtered' });
    }

    if (!ALLOWED_CATEGORIES.has(category)) {
      return NextResponse.json({ error: 'Please select a valid feedback category.' }, { status: 400 });
    }

    if (typeof subject !== 'string' || subject.trim().length < 3 || subject.trim().length > 140) {
      return NextResponse.json(
        { error: 'Subject must be between 3 and 140 characters.' },
        { status: 400 }
      );
    }

    if (typeof message !== 'string' || message.trim().length < 10 || message.trim().length > 3000) {
      return NextResponse.json(
        { error: 'Message must be between 10 and 3000 characters.' },
        { status: 400 }
      );
    }

    if (email && (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({
        ok: true,
        mode: 'boundary-unconfigured',
        message:
          'Feedback validated! Supabase is not configured yet in this environment, so this submission was not persisted to a remote database.',
      });
    }

    const supabase = await getSupabaseServerClient();
    if (!supabase) {
      return NextResponse.json(
        { error: 'Database client could not be initialized.' },
        { status: 500 }
      );
    }

    const { error } = await supabase.from('feedback_submissions').insert({
      name: typeof name === 'string' ? name.trim().slice(0, 80) : null,
      email: typeof email === 'string' && email.trim() ? email.trim().slice(0, 120) : null,
      category,
      subject: subject.trim(),
      message: message.trim(),
    });

    if (error) {
      return NextResponse.json(
        { error: 'Failed to store feedback in database.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      mode: 'supabase',
      message: 'Thank you! Your feedback has been saved.',
    });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
