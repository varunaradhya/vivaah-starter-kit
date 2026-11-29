import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, CalendarDays, CheckCircle2, Clock3, Eye, FilePlus2, Flower2, MapPin, Music2, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import DashboardCardActions from '@/components/DashboardCardActions';
import GuestbookModeration from '@/components/GuestbookModeration';
import DashboardSignOut from '@/components/DashboardSignOut';
import Layout from '@/components/Layout';

export const revalidate = 0;

type InvitationRow = {
  id: string;
  bride_name: string | null;
  groom_name: string | null;
  event_date: string | null;
  location: string | null;
  status: string | null;
  template: string | null;
  slug: string | null;
  cover_photo_url: string | null;
  music_url: string | null;
  created_at: string | null;
};

async function getDashboardData() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('sb-access-token')?.value;
  if (!accessToken) redirect('/login');
  const { data: auth, error: authError } = await supabase.auth.getUser(accessToken);
  if (authError || !auth.user) redirect('/login');

  const { data, error } = await supabaseAdmin
    .from('invitations')
    .select('id,bride_name,groom_name,event_date,location,status,template,slug,cover_photo_url,music_url,created_at')
    .eq('user_id', auth.user.id)
    .order('created_at', { ascending: false });

  return {
    email: auth.user.email ?? '',
    invitations: (error ? [] : (data as InvitationRow[] | null) ?? []),
    hasError: Boolean(error),
  };
}

function readableDate(value: string | null) {
  if (!value) return 'Date to be announced';
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

function themeLabel(value: string | null) {
  if (!value) return 'Royal invitation';
  return value.replace(/[-_]/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default async function DashboardPage() {
  const { invitations, email, hasError } = await getDashboardData();
  const drafts = invitations.filter((invitation) => invitation.status === 'draft').length;
  const published = invitations.filter((invitation) => invitation.status === 'paid' || invitation.status === 'published').length;

  return (
    <Layout title="Dashboard – GetShaadiLink">
      <main className="dashboard-page min-h-[calc(100vh-74px)]">
        <div className="dashboard-orb dashboard-orb-one" aria-hidden="true" />
        <div className="dashboard-orb dashboard-orb-two" aria-hidden="true" />
        <div className="dashboard-content">
          <div className="dashboard-topline">
            <div className="dashboard-account">
              <span className="dashboard-avatar" aria-hidden="true">{email.slice(0, 1).toUpperCase() || 'V'}</span>
              <span><small>YOUR PRIVATE STUDIO</small><strong>{email || 'Your account'}</strong></span>
            </div>
            <DashboardSignOut />
          </div>

          <section className="dashboard-welcome">
            <div>
              <p className="dashboard-kicker"><Sparkles size={14} /> WELCOME TO YOUR WEDDING STUDIO</p>
              <h1>Your celebrations,<br /><em>beautifully in hand.</em></h1>
              <p className="dashboard-intro">Keep every detail together, preview your invitation, and return to your story whenever you need.</p>
            </div>
            <Link href="/create" className="dashboard-create"><FilePlus2 size={17} /> Create invitation <ArrowUpRight size={16} /></Link>
          </section>

          <section className="dashboard-stats" aria-label="Invitation overview">
            <div><span className="dashboard-stat-icon"><Flower2 size={17} /></span><span><small>ALL INVITATIONS</small><strong>{invitations.length}</strong></span></div>
            <div><span className="dashboard-stat-icon"><Clock3 size={17} /></span><span><small>IN PROGRESS</small><strong>{drafts}</strong></span></div>
            <div><span className="dashboard-stat-icon"><CheckCircle2 size={17} /></span><span><small>LIVE CARDS</small><strong>{published}</strong></span></div>
          </section>

          <section className="dashboard-invitations">
            <div className="dashboard-section-heading">
              <div><p className="dashboard-kicker">YOUR COLLECTION</p><h2>Wedding invitations <span>({invitations.length})</span></h2></div>
              <p>Saved with care, ready when you are.</p>
            </div>

            {hasError && <p role="alert" className="dashboard-error">We could not load your invitations. Please refresh the page or check your account setup.</p>}

            {invitations.length > 0 ? (
              <div className="dashboard-card-grid">
                {invitations.map((invitation, index) => {
                  const names = `${invitation.bride_name || 'Bride'} & ${invitation.groom_name || 'Groom'}`;
                  const date = readableDate(invitation.event_date);
                  const live = invitation.status === 'paid' || invitation.status === 'published';
                  const cover = invitation.cover_photo_url;
                  const coverBackground = cover
                    ? `linear-gradient(180deg,rgba(11,7,20,.04) 10%,rgba(11,7,20,.82) 100%),url("${cover.replaceAll('"', '%22')}")`
                    : 'radial-gradient(ellipse at 50% 0%,rgba(244,190,90,.42),transparent 42%),radial-gradient(ellipse at 12% 88%,rgba(116,42,44,.5),transparent 52%),linear-gradient(145deg,#58372f,#231b2b 58%,#111020)';
                  return (
                    <article className="dashboard-card" key={invitation.id}>
                      <div className={`dashboard-card-cover dashboard-cover-${index % 3}`} style={{ backgroundImage: coverBackground }}>
                        <span className={`dashboard-status ${live ? 'is-live' : 'is-draft'}`}>{live ? '● LIVE INVITATION' : '● SAVED DRAFT'}</span>
                        <div className="dashboard-cover-copy">
                          <span>TOGETHER WITH OUR FAMILIES</span>
                          <h3>{names}</h3>
                          <small>{date}</small>
                        </div>
                      </div>
                      <div className="dashboard-card-body">
                        <div className="dashboard-card-title">
                          <div><h3>{names}</h3><p>{themeLabel(invitation.template)}</p></div>
                          <span className="dashboard-status-text">{live ? 'Published' : 'Draft'}</span>
                        </div>
                        <div className="dashboard-details">
                          <span><CalendarDays size={14} />{date}</span>
                          {invitation.location && <span><MapPin size={14} />{invitation.location}</span>}
                          {invitation.music_url && <span><Music2 size={14} />Music added</span>}
                        </div>
                        <DashboardCardActions invitationId={invitation.id} slug={invitation.slug} live={live} />
                        <GuestbookModeration invitationId={invitation.id} live={live} />
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : !hasError ? (
              <div className="dashboard-empty">
                <span className="dashboard-empty-flower" aria-hidden="true">✿</span>
                <p className="dashboard-kicker">A NEW CHAPTER BEGINS</p>
                <h3>Your first invitation is waiting to bloom.</h3>
                <p>Start with the couple’s details. You can shape the design, add your story, and preview it before saving.</p>
                <Link href="/create" className="dashboard-create"><FilePlus2 size={17} /> Create your first invitation <ArrowUpRight size={16} /></Link>
              </div>
            ) : null}
          </section>

          <div className="dashboard-note"><Eye size={16} /><p>Preview your full invitation before sharing it. Draft links remain private to your account.</p></div>
        </div>
      </main>
    </Layout>
  );
}
