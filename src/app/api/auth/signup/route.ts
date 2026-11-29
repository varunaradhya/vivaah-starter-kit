import { NextResponse } from 'next/server';
import { z } from 'zod';
import { supabase } from '@/lib/supabase';

const signUpSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request body.' }, { status: 400 });
  }

  const input = signUpSchema.safeParse(body);
  if (!input.success) {
    return NextResponse.json(
      { message: 'Enter a valid email and a password with at least 8 characters.' },
      { status: 400 },
    );
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email: input.data.email,
      password: input.data.password,
      options: {
        emailRedirectTo: new URL('/auth/confirm', request.url).toString(),
      },
    });

    if (error) {
      return NextResponse.json(
        { message: 'We could not create that account. Check the details or sign in if you already registered.' },
        { status: 400 },
      );
    }

    const hasSession = Boolean(data.session);
    const response = NextResponse.json({
      hasSession,
      message: hasSession
        ? 'Account created.'
        : 'If this is a new email, check your inbox and spam folder for a confirmation link. If you already registered, sign in or reset your password; registering again will not send a new link.',
    });

    if (data.session) {
      response.cookies.set('sb-access-token', data.session.access_token, {
        httpOnly: true,
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 7,
      });
      response.cookies.set('sb-refresh-token', data.session.refresh_token, {
        httpOnly: true,
        path: '/',
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return response;
  } catch {
    return NextResponse.json(
      { message: 'Sign-up is temporarily unavailable. Please try again later.' },
      { status: 503 },
    );
  }
}
