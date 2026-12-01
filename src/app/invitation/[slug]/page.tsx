import type { Metadata } from 'next';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import DemoPreviewExperience from '@/components/DemoPreviewExperience';
import { normalizeThemeId } from '@/lib/invitationThemes';
import { supabase } from '@/lib/supabase';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ from?: string }> };

async function getInvitation(slug: string) {
  const { data } = await supabaseAdmin.from('invitations').select('*').eq('slug', slug).maybeSingle();
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const invitation = await getInvitation(slug);
  if (!invitation) return { title: 'Wedding invitation not found' };
  const isPublic = invitation.status === 'paid' || invitation.status === 'published';
  if (!isPublic) {
    const token = (await cookies()).get('sb-access-token')?.value;
    if (!token) return { title: 'Invitation unavailable', robots: { index: false, follow: false, noarchive: true } };
    const { data: auth, error } = await supabase.auth.getUser(token);
    if (error || auth.user?.id !== invitation.user_id) {
      return { title: 'Invitation unavailable', robots: { index: false, follow: false, noarchive: true } };
    }
  }
  const indexable = isPublic && process.env.VERCEL_ENV !== 'preview';
  const names = `${invitation.bride_name || 'Wedding'} & ${invitation.groom_name || 'Invitation'}`;
  const city = typeof invitation.location === 'string' ? invitation.location : '';
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '');
  const host = process.env.VERCEL_ENV === 'production'
    ? process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
    : process.env.VERCEL_URL;
  const origin = configuredOrigin || (host ? `https://${host}` : undefined);
  const url = origin ? new URL(`/invitation/${encodeURIComponent(slug)}`, origin).toString() : undefined;
  return {
    title: `${names} | Wedding Invitation`,
    description: `You are invited to celebrate ${names}${city ? ` in ${city}` : ''}. Open the invitation for the wedding details and celebrations.`,
    alternates: indexable && url ? { canonical: url } : undefined,
    robots: indexable ? { index: true, follow: true } : { index: false, follow: false, noarchive: true },
    openGraph: isPublic ? { title: `${names} — Wedding Invitation`, description: `Celebrate with ${names}${city ? ` in ${city}` : ''}.`, url, type: 'website' } : undefined,
  };
}

export default async function InvitationPage({ params, searchParams }: Props) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const invitation = await getInvitation(slug);
  if (!invitation) notFound();

  const published = invitation.status === 'paid' || invitation.status === 'published';
  let isOwner = false;
  if (!published) {
    const token = (await cookies()).get('sb-access-token')?.value;
    if (!token) notFound();
    const { data: auth, error } = await supabase.auth.getUser(token);
    isOwner = !error && auth.user?.id === invitation.user_id;
    if (!isOwner) notFound();
  }

  const editHref = `/create?edit=${encodeURIComponent(invitation.id)}`;
  const closeHref = query.from === 'edit' && isOwner ? editHref : isOwner ? '/dashboard' : '/';
  return <DemoPreviewExperience
    initialInvitation={{
      id: invitation.id,
      slug: invitation.slug,
      template: normalizeThemeId(invitation.template),
      bride_name: invitation.bride_name,
      groom_name: invitation.groom_name,
      event_date: invitation.event_date,
      location: invitation.location,
      status: invitation.status,
      parents_info: invitation.parents_info,
      timeline: invitation.timeline,
      gallery: invitation.gallery,
      cover_photo_url: invitation.cover_photo_url,
      music_url: invitation.music_url,
      upi_id: invitation.upi_id,
    }}
    closeHref={closeHref}
    publishHref={isOwner && !published ? `/publish?invitationId=${encodeURIComponent(invitation.id)}` : undefined}
  />;
}
