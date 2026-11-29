import { useEffect, useState } from 'react';

interface Details { brideParents: string; groomParents: string; greeting: string; language: string; story: string }
const emptyDetails: Details = { brideParents: '', groomParents: '', greeting: '', language: 'English', story: '' };

function parseDetails(value: string): Details {
  if (!value) return emptyDetails;
  try {
    const parsed = JSON.parse(value) as Partial<Details>;
    return { ...emptyDetails, ...Object.fromEntries(Object.keys(emptyDetails).map((key) => [key, typeof parsed[key as keyof Details] === 'string' ? parsed[key as keyof Details] : ''])) } as Details;
  } catch { return { ...emptyDetails, story: value }; }
}

export default function ParentsInfo({ invitationId, initialInfo }: { invitationId: string; initialInfo: string }) {
  const [details, setDetails] = useState<Details>(() => parseDetails(initialInfo));
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => setDetails(parseDetails(initialInfo)), [initialInfo]);
  const update = (key: keyof Details, value: string) => { setSaved(false); setDetails((current) => ({ ...current, [key]: value })); };

  const handleSave = async () => {
    setSaving(true); setError(null); setSaved(false);
    try {
      const res = await fetch('/api/invitations', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: invitationId, updates: { parentsInfo: JSON.stringify(details) } }) });
      if (!res.ok) { const result = await res.json().catch(() => ({})); throw new Error(result.error || 'Failed to save invitation details'); }
      setSaved(true);
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not save invitation details'); }
    finally { setSaving(false); }
  };

  return <section className="mt-8 space-y-3">
    <h3 className="serif text-xl mb-3">Family, language &amp; story</h3>
    <label className="block text-sm">Invitation language
      <select className="mt-1 w-full rounded border p-2" value={details.language} onChange={(e) => update('language', e.target.value)}>
        {['English', 'Hindi', 'Kannada', 'Tamil', 'Telugu', 'Malayalam'].map((language) => <option key={language}>{language}</option>)}
      </select>
    </label>
    <label className="block text-sm">Opening line
      <input className="mt-1 w-full rounded border p-2" value={details.greeting} onChange={(e) => update('greeting', e.target.value)} placeholder="Together with our families" />
    </label>
    <div className="grid gap-3 md:grid-cols-2">
      <label className="block text-sm">Bride&apos;s parents<input className="mt-1 w-full rounded border p-2" value={details.brideParents} onChange={(e) => update('brideParents', e.target.value)} placeholder="Names or family details" /></label>
      <label className="block text-sm">Groom&apos;s parents<input className="mt-1 w-full rounded border p-2" value={details.groomParents} onChange={(e) => update('groomParents', e.target.value)} placeholder="Names or family details" /></label>
    </div>
    <label className="block text-sm">Our story<textarea className="mt-1 w-full rounded border p-2" rows={4} value={details.story} onChange={(e) => update('story', e.target.value)} placeholder="Share a little about your journey together" /></label>
    {error && <p role="alert" className="text-red-600 text-sm">{error}</p>}
    {saved && <p role="status" className="text-sm text-green-700">Family details and language saved.</p>}
    <button type="button" onClick={handleSave} disabled={saving} className="inline-flex items-center rounded-full bg-[#30231f] px-4 py-2 text-white hover:bg-rose disabled:opacity-50">{saving ? 'Saving…' : 'Save family details'}</button>
  </section>;
}
