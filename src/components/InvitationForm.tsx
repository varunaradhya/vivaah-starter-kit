import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PhotoUpload from '@/components/PhotoUpload';
import TimelineEditor from '@/components/TimelineEditor';
import GalleryUploader from '@/components/GalleryUploader';
import ParentsInfo from '@/components/ParentsInfo';
import MusicPicker from '@/components/MusicPicker';
import UPISettings from '@/components/UPISettings';
import { useUser } from '@/hooks/useUser';

export default function InvitationForm({ initialTemplate }: { initialTemplate?: string }) {
  const { user, loading: userLoading } = useUser();
  const [template, setTemplate] = useState(initialTemplate || '');
  const [bride, setBride] = useState('');
  const [groom, setGroom] = useState('');
  const [date, setDate] = useState('');
  const [city, setCity] = useState('');

  const [saving, setSaving] = useState(false);
  const [inviteId, setInviteId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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
      const res = await fetch('/api/invitations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          template,
          bride,
          groom,
          date,
          city,
        }),
      });
      if (!res.ok) throw new Error('Failed to save invitation');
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
      <h2 className="serif text-3xl md:text-4xl mb-6">Create your invitation</h2>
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
          disabled={saving}
          className="inline-flex items-center rounded-full bg-[#30231f] px-6 py-3 text-white hover:bg-rose disabled:opacity-50"
        >
          {saving ? 'Saving…' : inviteId ? 'Saved ✓' : 'Save draft'}
          <ArrowRight className="ml-2" size={16} />
        </button>
        {error && <p className="text-red-600 mt-2">{error}</p>}
        {inviteId && (
          <>
            <p className="mt-2 text-green-700">
              Draft saved! Invitation ID: {inviteId}. Continue editing in the builder.
            </p>
            <PhotoUpload invitationId={inviteId} />
            <TimelineEditor invitationId={inviteId} />
            <GalleryUploader invitationId={inviteId} />
            <ParentsInfo invitationId={inviteId} />
            <MusicPicker invitationId={inviteId} />
            <UPISettings invitationId={inviteId} />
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
