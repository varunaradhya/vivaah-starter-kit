import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import PhotoUpload from '@/components/PhotoUpload';
import TimelineEditor from '@/components/TimelineEditor';
import GalleryUploader from '@/components/GalleryUploader';
import ParentsInfo from '@/components/ParentsInfo';
import MusicPicker from '@/components/MusicPicker';
import UPISettings from '@/components/UPISettings';
import { useUser } from '@/hooks/useUser';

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
}

export default function InvitationForm({ initialTemplate, initialInvitationId }: { initialTemplate?: string; initialInvitationId?: string }) {
  const { user, loading: userLoading } = useUser();
  const [template, setTemplate] = useState(initialTemplate || '');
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
        setTemplate(invitation.template ?? '');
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (userLoading) return;
    if (!user) {
      setError('You must be signed in to create an invitation.');
      return;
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
      setInviteId(data.invitation?.id || data.id);
    } catch (e: any) {
      setError(e.message || 'Unexpected error');
    } finally {
      setSaving(false);
    }
  };

  // Publish & Pay: creates Razorpay order, opens checkout, updates status on success
  const handlePublish = async () => {
    if (!inviteId) return;
    try {
      const orderRes = await fetch('/api/payments/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ invitationId: inviteId }),
      });
      if (!orderRes.ok) throw new Error('Failed to create order');
      const orderData = await orderRes.json();

      // Load Razorpay script if not already present
      if (!(window as any).Razorpay) {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        document.body.appendChild(script);
        await new Promise((resolve, reject) => { script.onload = resolve; script.onerror = reject; });
      }

      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Vivaah',
        description: 'Wedding invitation purchase',
        order_id: orderData.id,
        handler: async (response: any) => {
          const updateRes = await fetch('/api/payments/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(response),
          });
          if (!updateRes.ok) throw new Error('Failed to update status');
          alert('Payment successful! Invitation published.');
        },
        prefill: { email: user?.email || '' },
        theme: { color: '#30231f' },
      } as any;
      // @ts-ignore
      const rzp = new window.Razorpay(options);
      // @ts-ignore
      rzp.open();
    } catch (e: any) {
      alert(e.message || 'Payment failed');
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-12" id="invitation-form">
      <h2 className="serif text-3xl md:text-4xl mb-6">{initialInvitationId ? 'Edit your invitation' : 'Create your invitation'}</h2>
      {loadingInvitation && <p role="status" className="mb-5 text-sm text-[#75645c]">Loading your saved invitation…</p>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="template">
            Template (optional)
          </label>
          <input
            id="template"
            className="w-full rounded border border-[#d9c6ad] p-2 focus:outline-primary"
            placeholder="e.g., royal-palace"
            value={template}
            onChange={(e) => setTemplate(e.target.value)}
          />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="bride">Bride name</label>
            <input
              id="bride"
              className="w-full rounded border border-[#d9c6ad] p-2 focus:outline-primary"
              value={bride}
              onChange={(e) => setBride(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="groom">Groom name</label>
            <input
              id="groom"
              className="w-full rounded border border-[#d9c6ad] p-2 focus:outline-primary"
              value={groom}
              onChange={(e) => setGroom(e.target.value)}
            />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="date">Date</label>
            <input
              id="date"
              className="w-full rounded border border-[#d9c6ad] p-2 focus:outline-primary"
              placeholder="e.g., 12 FEB 2027"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="city">Location</label>
            <input
              id="city"
              className="w-full rounded border border-[#d9c6ad] p-2 focus:outline-primary"
              placeholder="City, Country"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
        </div>
        <button
          type="submit"
          disabled={saving || loadingInvitation}
          className="inline-flex items-center rounded-full bg-[#30231f] px-6 py-3 text-white hover:bg-rose disabled:opacity-50"
        >
          {saving ? 'Saving…' : inviteId ? 'Save changes' : 'Save draft'}
          <ArrowRight className="ml-2" size={16} />
        </button>
        {error && <p className="text-red-600 mt-2">{error}</p>}
        {inviteId && (
          <>
            <p className="mt-2 text-green-700">
              Draft saved! Invitation ID: {inviteId}. Continue editing in the builder.
            </p>
            <PhotoUpload invitationId={inviteId} initialUrl={savedInvitation?.cover_photo_url ?? ''} />
            <TimelineEditor invitationId={inviteId} initialEvents={savedInvitation?.timeline ?? []} />
            <GalleryUploader invitationId={inviteId} initialGallery={savedInvitation?.gallery ?? []} />
            <ParentsInfo invitationId={inviteId} initialInfo={savedInvitation?.parents_info ?? ''} />
            <MusicPicker invitationId={inviteId} initialUrl={savedInvitation?.music_url ?? ''} />
            <UPISettings invitationId={inviteId} initialUpiId={savedInvitation?.upi_id ?? ''} />
            <button
              type="button"
              onClick={handlePublish}
              className="mt-4 inline-flex items-center rounded-full bg-rose-600 px-6 py-3 text-white hover:bg-rose-700"
            >
              Publish & Pay
            </button>
          </>
        )}
      </form>
      {/* Simple preview – mirrors LivePreviewDemo but uses the current state */}
      <div className="mt-12 mx-auto max-w-md rounded-lg border border-[#d9c6ad] bg-background p-8 text-center animate-cover-open">
        <p className="serif text-xs tracking-[.3em] text-[#a17b54]">TOGETHER WITH OUR FAMILIES</p>
        <div className="my-8 border-b border-[#d9c6ad]" />
        <h3 className="serif text-5xl">{bride || 'Bride'} <span className="block text-rose">&amp; {groom || 'Groom'}</span></h3>
        <p className="mt-4 text-[#75645c]">ARE GETTING MARRIED</p>
        <div className="my-8 border-b border-[#d9c6ad]" />
        <p className="serif text-2xl text-[#8c604f]">{date || 'Date'}</p>
        <p className="mt-2 text-sm text-[#8b776c]">{city || 'Location'}</p>
      </div>
    </section>
  );
}
