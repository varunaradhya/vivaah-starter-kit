import { useEffect, useState } from 'react';

interface GalleryUploaderProps { invitationId: string; initialGallery: string[] }

export default function GalleryUploader({ invitationId, initialGallery }: GalleryUploaderProps) {
  const [gallery, setGallery] = useState<string[]>(initialGallery);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => setGallery(initialGallery), [initialGallery]);

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    try {
      const urls: string[] = [];
      for (const file of Array.from(files)) {
        const form = new FormData();
        form.set('file', file);
        form.set('invitationId', invitationId);
        form.set('bucket', 'invitation-photos');
        const upload = await fetch('/api/uploads', { method: 'POST', body: form });
        const result = await upload.json();
        if (!upload.ok) throw new Error(result.error || `Could not upload ${file.name}`);
        urls.push(result.url);
      }
      const names = [...gallery, ...urls];
      const res = await fetch('/api/invitations', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: invitationId, updates: { gallery: names } }),
      });
      if (!res.ok) throw new Error('Failed to save gallery');
      setGallery(names);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to upload gallery');
    }
  };

  return (
    <section className="mt-8">
      <h3 className="serif text-xl mb-3">Photo Gallery</h3>
      <input type="file" multiple accept="image/*" onChange={handleChange} />
      {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
      {gallery.length > 0 && (
        <ul className="mt-2 list-disc list-inside">
          {gallery.map((name) => (
            <li key={name}><a href={name} target="_blank" rel="noreferrer">Photo {gallery.indexOf(name) + 1}</a></li>
          ))}
        </ul>
      )}
    </section>
  );
}
