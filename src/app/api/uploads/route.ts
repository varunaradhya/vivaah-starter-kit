import { NextResponse } from 'next/server';
import { getRequestUser } from '@/lib/requestUser';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  const form = await request.formData();
  const file = form.get('file');
  const invitationId = form.get('invitationId');
  const bucket = form.get('bucket');
  if (!(file instanceof File) || typeof invitationId !== 'string' || !invitationId ||
      (bucket !== 'invitation-photos' && bucket !== 'invitation-music')) {
    return NextResponse.json({ error: 'Invalid upload request' }, { status: 400 });
  }
  const { data: invitation, error: lookupError } = await supabaseAdmin.from('invitations').select('id')
    .eq('id', invitationId).eq('user_id', user.id).maybeSingle();
  if (lookupError) return NextResponse.json({ error: lookupError.message }, { status: 500 });
  if (!invitation) return NextResponse.json({ error: 'Invitation not found' }, { status: 404 });

  const allowed = bucket === 'invitation-photos'
    ? new Set(['image/jpeg', 'image/png', 'image/webp'])
    : new Set(['audio/mpeg', 'audio/mp4', 'audio/wav', 'audio/ogg', 'audio/webm']);
  const maxBytes = bucket === 'invitation-photos' ? 3 * 1024 * 1024 : 10 * 1024 * 1024;
  if (!allowed.has(file.type)) return NextResponse.json({ error: 'Unsupported file type' }, { status: 415 });
  if (file.size > maxBytes || file.size === 0) return NextResponse.json({ error: `File must be smaller than ${maxBytes / 1024 / 1024} MB` }, { status: 413 });

  const extension = file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'bin';
  const path = `${user.id}/${invitationId}/${crypto.randomUUID()}.${extension}`;
  const { error: uploadError } = await supabaseAdmin.storage.from(bucket).upload(path, file, { contentType: file.type, upsert: false });
  if (uploadError) return NextResponse.json({ error: uploadError.message }, { status: 502 });
  const { data } = supabaseAdmin.storage.from(bucket).getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl });
}
