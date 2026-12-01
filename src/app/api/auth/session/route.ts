import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const sessionSchema = z.object({
  accessToken: z.string().min(1).max(8192),
  refreshToken: z.string().min(1).max(8192),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request body.' }, { status: 400 });
  }

  const input = sessionSchema.safeParse(body);
  if (!input.success) {
    return NextResponse.json({ message: 'Confirmation session is missing.' }, { status: 400 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return NextResponse.json({ message: 'Authentication is not configured.' }, { status: 503 });
  }

  // A per-request client avoids sharing Supabase auth state between concurrent requests.
  const authClient = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
  });
  const { data, error } = await authClient.auth.setSession({
    access_token: input.data.accessToken,
    refresh_token: input.data.refreshToken,
  });

  if (error || !data.session) {
    return NextResponse.json({ message: 'Confirmation link is invalid or expired.' }, { status: 401 });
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
