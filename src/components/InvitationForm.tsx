import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, Home as HomeIcon, Sparkles } from 'lucide-react';
import PhotoUpload from '@/components/PhotoUpload';
import TimelineEditor from '@/components/TimelineEditor';
import GalleryUploader from '@/components/GalleryUploader';
import ParentsInfo from '@/components/ParentsInfo';
import MusicPicker from '@/components/MusicPicker';
import UPISettings from '@/components/UPISettings';
import { useUser } from '@/hooks/useUser';
import { getInvitationTheme, INVITATION_THEMES, normalizeThemeId } from '@/lib/invitationThemes';

interface SavedInvitation {
  id: string;
  template?: string | null;
  bride_name?: string | null;
  groom_name?: string | null;
  event_date?: string | null;
  location?: string | null;
  parents_info?: string | null;
  timeline?: unknown[] | null;
  gallery?: string[] | null;
  music_url?: string | null;
  upi_id?: string | null;
  cover_photo_url?: string | null;
  slug?: string | null;
  status?: string | null;
}

export default function InvitationForm({ initialTemplate, initialInvitationId }: { initialTemplate?: string; initialInvitationId?: string }) {
  const router = useRouter();
  const { user, loading: userLoading } = useUser();
  const [template, setTemplate] = useState(normalizeThemeId(initialTemplate));
  const [bride, setBride] = useState('');
  const [groom, setGroom] = useState('');
  const [date, setDate] = useState('');
  const [city, setCity] = useState('');
  const [savedInvitation, setSavedInvitation] = useState<SavedInvitation | null>(null);

  const [saving, setSaving] = useState(false);
  const [inviteId, setInviteId] = useState<string | null>(initialInvitationId ?? null);
  const [loadingInvitation, setLoadingInvitation] = useState(Boolean(initialInvitationId));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!initialInvitationId || userLoading || !user) return;
    let cancelled = false;
    async function loadInvitation() {
      try {
        const response = await fetch('/api/invitations', { cache: 'no-store' });
        if (!response.ok) throw new Error('Could not load this saved invitation.');
        const data = await response.json();
        const invitation = data.invitations?.find((item: any) => item.id === initialInvitationId);
        if (!invitation) throw new Error('This invitation was not found in your account.');
        if (cancelled) return;
        setSavedInvitation(invitation);
        setTemplate(normalizeThemeId(invitation.template));
        setBride(invitation.bride_name ?? '');
        setGroom(invitation.groom_name ?? '');
        setDate(invitation.event_date ?? '');
        setCity(invitation.location ?? '');
      } catch (loadError) {
        if (!cancelled) setError(loadError instanceof Error ? loadError.message : 'Could not load this saved invitation.');
      } finally {
        if (!cancelled) setLoadingInvitation(false);
      }
    }
    void loadInvitation();
    return () => { cancelled = true; };
  }, [initialInvitationId, user, userLoading]);

  const saveBasicDetails = async () => {
    if (userLoading) return;
    if (!user) {
      setError('You must be signed in to create an invitation.');
      return null;
    }
    setSaving(true);
    setError(null);
    try {
      const isEditing = Boolean(inviteId);
      const res = await fetch('/api/invitations', {
        method: isEditing ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(isEditing ? {
          id: inviteId,
          updates: { template, bride_name: bride, groom_name: groom, event_date: date || null, location: city || null },
        } : { template, bride, groom, date, city }),
      });
      if (!res.ok) {
        const result = await res.json().catch(() => ({}));
        throw new Error(result.error || 'Failed to save invitation');
      }
      const data = await res.json();
      const savedId = data.invitation?.id || data.id || inviteId;
      setInviteId(savedId);
      if (data.invitation) setSavedInvitation((current) => ({ ...(current ?? { id: savedId }), ...data.invitation }));
      return savedId as string;
    } catch (e: any) {
      setError(e.message || 'Unexpected error');
      return null;
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    await saveBasicDetails();
  };

  const handlePublish = async () => {
    setSaving(true);
    setError(null);
    const savedId = await saveBasicDetails();
    if (savedId) router.push(`/publish?invitationId=${encodeURIComponent(savedId)}`);
  };

  const selectedTheme = getInvitationTheme(template);
  const previewHref = savedInvitation?.slug ? `/invitation/${encodeURIComponent(savedInvitation.slug)}?from=edit` : null;

  const renderThemePicker = () => <div className="edit-theme-layout">
    <div className="edit-theme-select">
      <label className="edit-form-label" htmlFor="invitation-theme">COVER THEME</label>
      <select id="invitation-theme" value={template} onChange={(event) => setTemplate(normalizeThemeId(event.target.value))}>
        {INVITATION_THEMES.map((theme) => <option key={theme.id} value={theme.id}>{theme.title}</option>)}
      </select>
      <div className="edit-theme-grid" role="radiogroup" aria-label="Choose an invitation theme">
        {INVITATION_THEMES.map((theme) => <button type="button" role="radio" aria-checked={template === theme.id} key={theme.id} className={`edit-theme-option ${template === theme.id ? 'active' : ''}`} onClick={() => setTemplate(theme.id)}>
          <span style={{ backgroundImage: `linear-gradient(0deg,rgba(16,9,25,.76),rgba(16,9,25,.06)),url(${theme.image})` }} />
          <b>{theme.symbol} {theme.title}</b>
        </button>)}
      </div>
    </div>
    <aside className={`edit-live-preview theme-${selectedTheme.id}`} aria-label={`${selectedTheme.title} live preview`}>
      <div className="edit-live-image" style={{ backgroundImage: `linear-gradient(0deg,rgba(11,5,18,.92),rgba(11,5,18,.06)),url(${savedInvitation?.cover_photo_url || selectedTheme.image})` }}>
        <span>{selectedTheme.symbol} {selectedTheme.title.toUpperCase()}</span>
        <strong>{bride || 'Bride'}</strong><i>&amp;</i><strong>{groom || 'Groom'}</strong>
        <small>{date || 'Your wedding date'}</small><small>{city || 'Your wedding city'}</small>
      </div>
      <div className="edit-preview-copy"><Sparkles size={14}/><span>LIVE PREVIEW · {selectedTheme.title}</span></div>
    </aside>
  </div>;

  const renderActionButtons = () => <div className="edit-primary-actions">
    <button type="submit" disabled={saving || loadingInvitation} className="edit-save-button">{saving ? 'Saving…' : inviteId ? 'Save changes' : 'Save my free invitation'}<ArrowRight size={16}/></button>
    {previewHref && <a className="edit-preview-button" href={previewHref}><Eye size={16}/> Open full preview</a>}
    {inviteId && <button type="button" onClick={handlePublish} disabled={saving || loadingInvitation} className="edit-publish-button">Publish &amp; pay · ₹499</button>}
  </div>;

  const renderPublishButton = () => (
    <button type="button" onClick={handlePublish} disabled={saving || loadingInvitation} className="edit-publish-button">{saving ? 'Saving invitation…' : 'Publish & pay · ₹499'}</button>
  );

  const saveButton = <button type="submit" disabled={saving || loadingInvitation} className="inline-flex items-center rounded-full bg-[#30231f] px-6 py-3 text-white hover:bg-rose disabled:opacity-50">{saving ? 'Saving…' : inviteId ? 'Save changes' : 'Save draft'}<ArrowRight className="ml-2" size={16}/></button>;

  const themeSummary = <p className="edit-theme-summary">Selected: <strong>{selectedTheme.title}</strong>. You can change themes again after publishing.</p>;

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 md:px-8" id="invitation-form">
      <header className="edit-page-heading"><div className="edit-heading-top"><div><span>YOUR WEDDING STUDIO</span><h1>{initialInvitationId ? 'Make it feel like you.' : 'Create your invitation.'}</h1><p>{initialInvitationId ? 'Your saved details are here. Choose a cover, refine the story, and preview every change.' : 'Choose one of six covers, add your details, and preview your invitation as you build.'}</p></div><Link href="/" className="edit-home-link"><HomeIcon size={15}/> Home</Link></div></header>
      {loadingInvitation && <p role="status" className="mb-5 text-sm text-[#75645c]">Loading your saved invitation…</p>}
      <form onSubmit={handleSubmit} className="edit-builder-layout">
        <div className="edit-builder-main">
          <section className="edit-builder-panel"><h2>01 · Choose your cover</h2>{renderThemePicker()}{themeSummary}</section>
          <section className="edit-builder-panel"><h2>02 · The wedding details</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <label className="edit-field"><span>Bride&apos;s name</span><input id="bride" value={bride} onChange={(e) => setBride(e.target.value)} placeholder="Enter the bride&apos;s name" required /></label>
              <label className="edit-field"><span>Groom&apos;s name</span><input id="groom" value={groom} onChange={(e) => setGroom(e.target.value)} placeholder="Enter the groom&apos;s name" required /></label>
              <label className="edit-field"><span>Wedding date</span><input id="date" type="date" value={date.slice(0, 10)} onChange={(e) => setDate(e.target.value)} /></label>
              <label className="edit-field"><span>City / venue location</span><input id="city" value={city} onChange={(e) => setCity(e.target.value)} placeholder="Bengaluru, India" /></label>
            </div>
          </section>
          <section className="edit-builder-panel"><h2>03 · Make it personal</h2>
            {inviteId && <><TimelineEditor invitationId={inviteId} initialEvents={savedInvitation?.timeline ?? []}/><ParentsInfo invitationId={inviteId} initialInfo={savedInvitation?.parents_info ?? ''}/><PhotoUpload invitationId={inviteId} initialUrl={savedInvitation?.cover_photo_url ?? ''}/><GalleryUploader invitationId={inviteId} initialGallery={savedInvitation?.gallery ?? []}/><MusicPicker invitationId={inviteId} initialUrl={savedInvitation?.music_url ?? ''}/><UPISettings invitationId={inviteId} initialUpiId={savedInvitation?.upi_id ?? ''}/></>}
            {!inviteId && <p className="edit-first-save-note">Save this invitation first to add your celebrations, family story, photos, music, and UPI details.</p>}
          </section>
          {error && <p role="alert" className="text-red-600">{error}</p>}
          {saveButton}
          {inviteId && <div className="edit-bottom-actions">{previewHref && <a href={previewHref} className="edit-preview-button"><Eye size={16}/> Preview invitation</a>}{renderPublishButton()}</div>}
        </div>
        <aside className="edit-builder-rail"><div className="edit-rail-sticky"><p className="edit-rail-kicker">⚡ LIVE PREVIEW</p><div className="edit-rail-card"><div className="edit-rail-cover" style={{ backgroundImage: `linear-gradient(0deg,rgba(11,5,18,.92),rgba(11,5,18,.08)),url(${savedInvitation?.cover_photo_url || selectedTheme.image})` }}><small>{selectedTheme.symbol} {selectedTheme.title.toUpperCase()}</small><strong>{bride || 'Bride'}<i>&amp;</i>{groom || 'Groom'}</strong><span>{date || 'Wedding date'} · {city || 'Wedding location'}</span></div><div className="edit-rail-events"><b>YOUR CELEBRATIONS</b>{(savedInvitation?.timeline ?? []).slice(0, 3).map((entry, index) => <span key={`${String(entry)}-${index}`}>{typeof entry === 'string' ? entry : String((entry as Record<string, unknown>).title ?? 'Celebration')}</span>)}</div></div><p>Changes to the theme and names appear here as you edit.</p>{previewHref && <a href={previewHref} className="edit-preview-button"><Eye size={15}/> Preview the full card</a>}{inviteId && renderPublishButton()}</div></aside>
      </form>
    </section>
  );
}
