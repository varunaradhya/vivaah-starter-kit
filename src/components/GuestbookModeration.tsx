'use client';

import { useEffect, useState } from 'react';
import { Check, Clock3, MessageCircle, X } from 'lucide-react';

type Blessing = { id: string; guest_name: string; message: string; is_approved: boolean; created_at: string };

export default function GuestbookModeration({ invitationId, live }: { invitationId: string; live: boolean }) {
  const [blessings, setBlessings] = useState<Blessing[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState('');

  useEffect(() => {
    if (!live) return;
    let cancelled = false;
    void fetch(`/api/guestbook?invitationId=${encodeURIComponent(invitationId)}`, { cache: 'no-store' })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || 'Could not load blessings.');
        if (!cancelled) setBlessings(Array.isArray(result.blessings) ? result.blessings : []);
      })
      .catch((loadError) => { if (!cancelled) setError(loadError instanceof Error ? loadError.message : 'Could not load blessings.'); });
    return () => { cancelled = true; };
  }, [invitationId, live]);

  async function moderate(entryId: string, approved: boolean) {
    setSavingId(entryId); setError('');
    try {
      const response = await fetch('/api/guestbook', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ invitationId, entryId, approved }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Could not update this blessing.');
      setBlessings((items) => items.map((item) => item.id === entryId ? { ...item, is_approved: approved } : item));
    } catch (moderateError) { setError(moderateError instanceof Error ? moderateError.message : 'Could not update this blessing.'); }
    finally { setSavingId(''); }
  }

  if (!live) return null;
  const pending = blessings.filter((blessing) => !blessing.is_approved);
  return <section className="guestbook-moderation">
    <button type="button" className="guestbook-toggle" onClick={() => setExpanded((value) => !value)} aria-expanded={expanded}>
      <span><MessageCircle size={14}/> Blessings {pending.length > 0 ? `· ${pending.length} pending` : ''}</span><span>{expanded ? '−' : '+'}</span>
    </button>
    {expanded && <div className="guestbook-list">
      {!pending.length && !error && <p className="guestbook-empty">No blessings are waiting for review.</p>}
      {pending.map((blessing) => <article key={blessing.id} className="guestbook-entry"><div><strong>{blessing.guest_name}</strong><span><Clock3 size={12}/> Waiting for approval</span></div><p>{blessing.message}</p><footer><button type="button" disabled={Boolean(savingId)} onClick={() => void moderate(blessing.id, true)}><Check size={14}/> Approve</button></footer></article>)}
      {error && <p role="alert" className="guestbook-error">{error}</p>}
    </div>}
  </section>;
}
