import type { EmailOtpType } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

const confirmationTypes = new Set<EmailOtpType>(['email', 'signup']);

export async function GET(request: NextRequest) {
  const tokenHash = request.nextUrl.searchParams.get('token_hash');
  const type = request.nextUrl.searchParams.get('type') as EmailOtpType | null;

  if (!tokenHash || !type || !confirmationTypes.has(type)) {
    return NextResponse.redirect(new URL('/login?confirmation=failed', request.url));
  }

  const { data, error } = await supabase.auth.verifyOtp({
    token_hash: tokenHash,
    type,
  });

  if (error || !data.session) {
    return NextResponse.redirect(new URL('/login?confirmation=failed', request.url));
  }

  const response = NextResponse.redirect(new URL('/dashboard', request.url));
  const secure = request.nextUrl.protocol === 'https:';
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
