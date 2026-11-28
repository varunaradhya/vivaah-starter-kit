import { useState } from 'react';
import { QrCode } from 'lucide-react';

interface UPISettingsProps {
  invitationId: string;
}

export default function UPISettings({ invitationId }: UPISettingsProps) {
  const [upiId, setUpiId] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    if (!upiId.trim()) return;
    try {
      const res = await fetch('/api/invitations', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: invitationId, updates: { upiId } }),
      });
      if (!res.ok) throw new Error('Failed to save UPI ID');
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <section className="mt-8">
      <h3 className="serif text-xl mb-3">UPI Payment Settings (placeholder)</h3>
      <input
        type="text"
        placeholder="e.g., yourname@upi"
        value={upiId}
        onChange={(e) => setUpiId(e.target.value)}
        className="w-full rounded border p-2 focus:outline-primary"
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      <button
        type="button"
        onClick={handleSave}
        className="mt-2 inline-flex items-center rounded-full bg-[#30231f] px-4 py-2 text-white hover:bg-rose"
      >
        <QrCode className="mr-2" size={16} /> Save UPI ID
      </button>
    </section>
  );
}
