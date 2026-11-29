import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const otpRequestSchema = z.object({
  phone: z.string().regex(/^\+[1-9]\d{7,14}$/),
  mode: z.enum(['login', 'signup']),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request body.' }, { status: 400 });
  }

  const input = otpRequestSchema.safeParse(body);
  if (!input.success) {
    return NextResponse.json({ message: 'Enter a valid mobile number with its country code, such as +919876543210.' }, { status: 400 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return NextResponse.json({ message: 'Phone sign-in is not configured yet.' }, { status: 503 });
  }

  const authClient = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
  });
  const { error } = await authClient.auth.signInWithOtp({
    phone: input.data.phone,
    options: { shouldCreateUser: input.data.mode === 'signup' },
  });

  if (error) {
    const errorCode = 'code' in error && typeof error.code === 'string' ? error.code : '';
    const message = errorCode === 'otp_disabled' || /sms|phone|provider|disabled|not configured/i.test(error.message)
      ? 'Phone OTP is disabled in Supabase. Enable the Phone provider and configure SMS under Authentication → Sign In / Providers.'
      : 'We could not send a code. Check the number or wait before requesting another OTP.';
    return NextResponse.json({ message }, { status: 400 });
  }

  return NextResponse.json({ message: 'If this number can receive a code, an SMS has been sent.' }, {
    headers: { 'Cache-Control': 'no-store' },
  });
}
