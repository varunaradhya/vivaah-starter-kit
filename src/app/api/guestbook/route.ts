import { NextResponse } from 'next/server';
import { getRequestUser } from '@/lib/requestUser';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

const publicStatuses = ['paid', 'published'];

async function findPublicInvitation(slug: string) {
  return supabaseAdmin.from('invitations').select('id').eq('slug', slug).in('status', publicStatuses).maybeSingle();
}

async function findOwnedInvitation(invitationId: string, userId: string) {
  return supabaseAdmin.from('invitations').select('id').eq('id', invitationId).eq('user_id', userId).maybeSingle();
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const slug = url.searchParams.get('slug');
  if (slug) {
    const { data: invitation, error: invitationError } = await findPublicInvitation(slug);
    if (invitationError) return NextResponse.json({ error: 'Could not load this invitation.' }, { status: 500 });
    if (!invitation) return NextResponse.json({ error: 'Invitation not found.' }, { status: 404 });
    const { data, error } = await supabaseAdmin.from('guestbook_entries').select('id,guest_name,message,created_at')
      .eq('invitation_id', invitation.id).eq('is_approved', true).order('created_at', { ascending: false }).limit(100);
    if (error) return NextResponse.json({ error: 'Could not load blessings.' }, { status: 500 });
    return NextResponse.json({ blessings: data ?? [] });
  }

  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  const invitationId = url.searchParams.get('invitationId');
  if (!invitationId) return NextResponse.json({ error: 'Missing invitationId.' }, { status: 400 });
  const { data: invitation, error: invitationError } = await findOwnedInvitation(invitationId, user.id);
  if (invitationError) return NextResponse.json({ error: 'Could not verify invitation owner.' }, { status: 500 });
  if (!invitation) return NextResponse.json({ error: 'Invitation not found.' }, { status: 404 });
  const { data, error } = await supabaseAdmin.from('guestbook_entries').select('id,guest_name,message,is_approved,created_at')
    .eq('invitation_id', invitationId).order('created_at', { ascending: false }).limit(100);
  if (error) return NextResponse.json({ error: 'Could not load blessings.' }, { status: 500 });
  return NextResponse.json({ blessings: data ?? [] });
}

export async function POST(request: Request) {
  let body: { slug?: unknown; guestName?: unknown; message?: unknown; website?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 }); }
  if (typeof body.website === 'string' && body.website.trim()) return NextResponse.json({ success: true });
  const slug = typeof body.slug === 'string' ? body.slug.trim() : '';
  const guestName = typeof body.guestName === 'string' ? body.guestName.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  if (!slug || !guestName || !message) return NextResponse.json({ error: 'Name and blessing are required.' }, { status: 400 });
  if (guestName.length > 80 || message.length > 1200) return NextResponse.json({ error: 'Please shorten the name or message.' }, { status: 400 });
  const { data: invitation, error: invitationError } = await findPublicInvitation(slug);
  if (invitationError) return NextResponse.json({ error: 'Could not verify invitation.' }, { status: 500 });
  if (!invitation) return NextResponse.json({ error: 'This invitation is not published.' }, { status: 404 });
  const { error } = await supabaseAdmin.from('guestbook_entries').insert({
    invitation_id: invitation.id, guest_name: guestName, message, is_approved: false,
  });
  if (error) return NextResponse.json({ error: 'Your blessing could not be submitted. Please try again.' }, { status: 500 });
  return NextResponse.json({ success: true, pendingApproval: true }, { status: 201 });
}

export async function PATCH(request: Request) {
  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
  let body: { invitationId?: unknown; entryId?: unknown; approved?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid JSON.' }, { status: 400 }); }
  if (typeof body.invitationId !== 'string' || typeof body.entryId !== 'string' || typeof body.approved !== 'boolean') {
    return NextResponse.json({ error: 'Missing moderation details.' }, { status: 400 });
  }
  const { data: invitation, error: invitationError } = await findOwnedInvitation(body.invitationId, user.id);
  if (invitationError) return NextResponse.json({ error: 'Could not verify invitation owner.' }, { status: 500 });
  if (!invitation) return NextResponse.json({ error: 'Invitation not found.' }, { status: 404 });
  const { data, error } = await supabaseAdmin.from('guestbook_entries').update({ is_approved: body.approved })
    .eq('id', body.entryId).eq('invitation_id', body.invitationId).select('id,is_approved').maybeSingle();
  if (error) return NextResponse.json({ error: 'Could not update this blessing.' }, { status: 500 });
  if (!data) return NextResponse.json({ error: 'Blessing not found.' }, { status: 404 });
  return NextResponse.json({ success: true, blessing: data });
}
