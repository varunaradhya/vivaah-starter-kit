import { useEffect, useState } from 'react';
import { QrCode } from 'lucide-react';

interface UPISettingsProps { invitationId: string; initialUpiId?: string }

export default function UPISettings({ invitationId, initialUpiId = '' }: UPISettingsProps) {
  const [upiId, setUpiId] = useState<string>(initialUpiId);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => setUpiId(initialUpiId), [initialUpiId]);

  const handleSave = async () => {
    setSaving(true); setError(null); setSaved(false);
    try {
      const res = await fetch('/api/invitations', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: invitationId, updates: { upiId } }),
      });
      if (!res.ok) { const result = await res.json().catch(() => ({})); throw new Error(result.error || 'Failed to save UPI ID'); }
      setSaved(true);
    } catch (e) { setError(e instanceof Error ? e.message : 'Failed to save UPI ID'); }
    finally { setSaving(false); }
  };

  return (
    <section className="mt-8">
      <h3 className="serif text-xl mb-3">UPI payment details</h3>
      <input
        type="text"
        placeholder="e.g., yourname@upi"
        value={upiId}
        onChange={(e) => setUpiId(e.target.value)}
        className="w-full rounded border p-2 focus:outline-primary"
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      {saved && <p role="status" className="text-sm text-green-700 mt-1">UPI ID saved.</p>}
      <button
        type="button"
        onClick={handleSave}
        disabled={saving}
        className="mt-2 inline-flex items-center rounded-full bg-[#30231f] px-4 py-2 text-white hover:bg-rose"
      >
        <QrCode className="mr-2" size={16} /> {saving ? 'Saving…' : 'Save UPI ID'}
      </button>
    </section>
  );
}
