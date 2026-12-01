import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const response = NextResponse.json({ success: true });
  const secure = new URL(request.url).protocol === 'https:';
  response.cookies.set('sb-access-token', '', { httpOnly: true, secure, sameSite: 'lax', path: '/', maxAge: 0 });
  response.cookies.set('sb-refresh-token', '', { httpOnly: true, secure, sameSite: 'lax', path: '/', maxAge: 0 });
  return response;
}
