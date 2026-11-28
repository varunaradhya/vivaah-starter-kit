import { useState } from 'react';
import { Music } from 'lucide-react';

interface MusicPickerProps {
  invitationId: string;
}

export default function MusicPicker({ invitationId }: MusicPickerProps) {
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const form = new FormData();
      form.set('file', file);
      form.set('invitationId', invitationId);
      form.set('bucket', 'invitation-music');
      const upload = await fetch('/api/uploads', { method: 'POST', body: form });
      const uploaded = await upload.json();
      if (!upload.ok) throw new Error(uploaded.error || 'Upload failed');
      const save = await fetch('/api/invitations', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: invitationId, updates: { musicUrl: uploaded.url } }) });
      if (!save.ok) throw new Error('Music uploaded but could not be attached to the invitation');
      setFileName(file.name);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not upload music');
    }
  };

  return (
    <section className="mt-8">
      <h3 className="serif text-xl mb-3">Background Music</h3>
      <input type="file" accept="audio/*" onChange={handleChange} />
      {fileName && <p className="mt-2 text-sm">Selected: {fileName}</p>}
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
    </section>
  );
}
