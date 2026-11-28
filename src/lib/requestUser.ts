import { supabase } from '@/lib/supabase';

/** Resolve the signed-in user from the httpOnly access token set by /api/auth/signin. */
export async function getRequestUser(request: Request) {
  const cookieHeader = request.headers.get('cookie') ?? '';
  const cookie = cookieHeader.split(';').map((part) => part.trim()).find((part) => part.startsWith('sb-access-token='));
  if (!cookie) return null;

  const token = decodeURIComponent(cookie.slice('sb-access-token='.length));
  const { data, error } = await supabase.auth.getUser(token);
  return error ? null : data.user;
}
