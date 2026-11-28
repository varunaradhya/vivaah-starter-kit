import { useState } from 'react';

interface ParentsInfoProps {
  invitationId: string;
}

export default function ParentsInfo({ invitationId }: ParentsInfoProps) {
  const [info, setInfo] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    try {
      const res = await fetch('/api/invitations', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: invitationId, updates: { parentsInfo: info } }),
      });
      if (!res.ok) throw new Error('Failed to save parents info');
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <section className="mt-8">
      <h3 className="serif text-xl mb-3">Parents Information (placeholder)</h3>
      <textarea
        className="w-full rounded border p-2 focus:outline-primary"
        rows={3}
        placeholder="Enter parents details..."
        value={info}
        onChange={(e) => setInfo(e.target.value)}
      />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      <button
        type="button"
        onClick={handleSave}
        className="mt-2 inline-flex items-center rounded-full bg-[#30231f] px-4 py-2 text-white hover:bg-rose"
      >
        Save Parents Info
      </button>
    </section>
  );
}
