import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({ email: z.string().trim().email() });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Enter a valid email address.' }, { status: 400 });
  }

  const input = schema.safeParse(body);
  if (!input.success) return NextResponse.json({ message: 'Enter a valid email address.' }, { status: 400 });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !anonKey || url.includes('YOUR-PROJECT-ID')) {
    return NextResponse.json({ message: 'Password recovery is not configured yet.' }, { status: 503 });
  }

  try {
    const authClient = createClient(url, anonKey, {
      auth: { autoRefreshToken: false, detectSessionInUrl: false, persistSession: false },
    });
    const { error } = await authClient.auth.resetPasswordForEmail(input.data.email, {
      redirectTo: new URL('/auth/recovery', request.url).toString(),
    });
    if (error) {
      return NextResponse.json({ message: 'We could not request a reset email. Check your address and try again.' }, { status: 503 });
    }
    return NextResponse.json({ message: 'If an account exists for that email, a password reset link has been sent. Check your inbox and spam folder.' }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ message: 'Password recovery is temporarily unavailable. Please try again.' }, { status: 503 });
  }
}
