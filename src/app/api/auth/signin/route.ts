import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const signInSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Enter your email and password.' }, { status: 400 });
  }

  const input = signInSchema.safeParse(body);
  if (!input.success) {
    return NextResponse.json({ message: 'Enter a valid email and password.' }, { status: 400 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !anonKey || url.includes('YOUR-PROJECT-ID')) {
    return NextResponse.json({ message: 'Email sign-in is not configured yet.' }, { status: 503 });
  }

  try {
    // Keep auth state isolated per request; a module-level client can otherwise
    // retain a previous user's session in a warm serverless instance.
    const authClient = createClient(url, anonKey, {
      auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
    });
    const { data, error } = await authClient.auth.signInWithPassword({
      email: input.data.email,
      password: input.data.password,
    });

    if (error || !data.session) {
      if (error?.code === 'email_not_confirmed') {
        return NextResponse.json({ message: 'Confirm your email using the link we sent before signing in.' }, { status: 401 });
      }
      if (error?.status === 429) {
        return NextResponse.json({ message: 'Too many sign-in attempts. Wait a moment and try again.' }, { status: 429 });
      }
      return NextResponse.json({
        message: 'Email or password is incorrect. If you previously used mobile OTP, create an email/password account to sign in here.',
      }, { status: 401 });
    }

    const response = NextResponse.json({ message: 'OK' }, { headers: { 'Cache-Control': 'no-store' } });
    const secure = new URL(request.url).protocol === 'https:';
    response.cookies.set('sb-access-token', data.session.access_token, {
      httpOnly: true,
      path: '/',
      secure,
      sameSite: 'lax',
      maxAge: data.session.expires_in ?? 60 * 60,
    });
    response.cookies.set('sb-refresh-token', data.session.refresh_token, {
      httpOnly: true,
      path: '/',
      secure,
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  } catch {
    return NextResponse.json({ message: 'Sign-in is temporarily unavailable. Please try again.' }, { status: 503 });
  }
}
