import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const otpVerifySchema = z.object({
  phone: z.string().regex(/^\+[1-9]\d{7,14}$/),
  token: z.string().regex(/^\d{6}$/),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request body.' }, { status: 400 });
  }

  const input = otpVerifySchema.safeParse(body);
  if (!input.success) {
    return NextResponse.json({ message: 'Enter your mobile number and the 6-digit code.' }, { status: 400 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return NextResponse.json({ message: 'Phone sign-in is not configured yet.' }, { status: 503 });
  }

  const authClient = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
  });
  const { data, error } = await authClient.auth.verifyOtp({
    phone: input.data.phone,
    token: input.data.token,
    type: 'sms',
  });

  if (error || !data.session) {
    return NextResponse.json({ message: 'That code is invalid or expired. Request a new code and try again.' }, { status: 401 });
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
}
