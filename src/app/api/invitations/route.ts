import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { getRequestUser } from '@/lib/requestUser';

export async function POST(request: Request) {
  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  let body: Record<string, unknown>;
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }
  const bride = typeof body.bride === 'string' ? body.bride.trim() : '';
  const groom = typeof body.groom === 'string' ? body.groom.trim() : '';
  if (!bride || !groom) return NextResponse.json({ error: 'Bride and groom names are required' }, { status: 400 });
  const requestedSlug = typeof body.slug === 'string' ? body.slug.trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 48) : '';
  const slug = requestedSlug || `${`${bride}-${groom}`.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'invitation'}-${crypto.randomUUID().slice(0, 8)}`;
  const { data, error } = await supabaseAdmin.from('invitations').insert({
    user_id: user.id,
    owner_id: user.id,
    template: typeof body.template === 'string' ? body.template : null,
    bride_name: bride,
    groom_name: groom,
    event_date: typeof body.date === 'string' && body.date ? body.date : null,
    location: [body.venue, body.mapAddress, body.city].filter((value): value is string => typeof value === 'string' && value.trim().length > 0).join(', ') || null,
    slug,
    status: 'draft',
    parents_info: JSON.stringify({
      brideParents: typeof body.brideParents === 'string' ? body.brideParents : '',
      groomParents: typeof body.groomParents === 'string' ? body.groomParents : '',
      greeting: typeof body.greeting === 'string' ? body.greeting : '',
      language: typeof body.language === 'string' ? body.language : 'English',
      story: typeof body.story === 'string' ? body.story : '',
    }),
    timeline: Array.isArray(body.timeline) ? body.timeline.filter((event): event is string => typeof event === 'string').slice(0, 20) : [],
  }).select('*').single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ invitation: data }, { status: 201 });
}

export async function GET(request: Request) {
  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  const { data, error } = await supabaseAdmin.from('invitations').select('*').eq('user_id', user.id).order('created_at', { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ invitations: data });
}

export async function PUT(request: Request) {
  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  let body: { id?: unknown; updates?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }
  if (typeof body.id !== 'string' || !body.id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  if (!body.updates || typeof body.updates !== 'object' || Array.isArray(body.updates)) return NextResponse.json({ error: 'Invalid updates' }, { status: 400 });
  const fieldNames: Record<string, string> = {
    template: 'template', bride_name: 'bride_name', groom_name: 'groom_name', event_date: 'event_date', location: 'location',
    gallery: 'gallery', parentsInfo: 'parents_info', parents_info: 'parents_info', music: 'music_url', musicUrl: 'music_url',
    upiId: 'upi_id', upi_id: 'upi_id', coverPhotoUrl: 'cover_photo_url', cover_photo_url: 'cover_photo_url', timeline: 'timeline',
  };
  const updates = Object.fromEntries(Object.entries(body.updates).filter(([key]) => fieldNames[key]).map(([key, value]) => [fieldNames[key], value]));
  if (!Object.keys(updates).length) return NextResponse.json({ error: 'No editable fields provided' }, { status: 400 });
  const { data, error } = await supabaseAdmin.from('invitations').update(updates).eq('id', body.id).eq('user_id', user.id).select('*').maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: 'Invitation not found' }, { status: 404 });
  return NextResponse.json({ invitation: data });
}

export async function DELETE(request: Request) {
  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });
  const { error } = await supabaseAdmin.from('invitations').delete().eq('id', id).eq('user_id', user.id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
