import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({ password: z.string().min(8) });

function cookieValue(request: Request, name: string) {
  const prefix = `${name}=`;
  const item = (request.headers.get('cookie') ?? '').split(';').map((part) => part.trim()).find((part) => part.startsWith(prefix));
  return item ? decodeURIComponent(item.slice(prefix.length)) : null;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Enter a new password with at least 8 characters.' }, { status: 400 });
  }

  const input = schema.safeParse(body);
  if (!input.success) return NextResponse.json({ message: 'Password must be at least 8 characters.' }, { status: 400 });

  const accessToken = cookieValue(request, 'sb-access-token');
  const refreshToken = cookieValue(request, 'sb-refresh-token');
  if (!accessToken || !refreshToken) {
    return NextResponse.json({ message: 'This reset link has expired. Request a new one.' }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !anonKey || url.includes('YOUR-PROJECT-ID')) {
    return NextResponse.json({ message: 'Password recovery is not configured yet.' }, { status: 503 });
  }

  try {
    const authClient = createClient(url, anonKey, {
      auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
    });
    const { data: sessionData, error: sessionError } = await authClient.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
    if (sessionError || !sessionData.session) {
      return NextResponse.json({ message: 'This reset link has expired. Request a new one.' }, { status: 401 });
    }

    const { error } = await authClient.auth.updateUser({ password: input.data.password });
    if (error) return NextResponse.json({ message: 'We could not update your password. Request a new reset link and try again.' }, { status: 400 });
    const response = NextResponse.json({ message: 'Password updated.' }, { headers: { 'Cache-Control': 'no-store' } });
    const secure = new URL(request.url).protocol === 'https:';
    response.cookies.set('sb-access-token', sessionData.session.access_token, {
      httpOnly: true, path: '/', secure, sameSite: 'lax', maxAge: sessionData.session.expires_in ?? 60 * 60,
    });
    response.cookies.set('sb-refresh-token', sessionData.session.refresh_token, {
      httpOnly: true, path: '/', secure, sameSite: 'lax', maxAge: 60 * 60 * 24 * 30,
    });
    return response;
  } catch {
    return NextResponse.json({ message: 'Password update is temporarily unavailable. Please try again.' }, { status: 503 });
  }
}
