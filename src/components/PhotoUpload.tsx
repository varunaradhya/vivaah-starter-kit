import { useEffect, useState } from 'react';

interface PhotoUploadProps { invitationId: string; initialUrl: string }

export default function PhotoUpload({ invitationId, initialUrl }: PhotoUploadProps) {
  const [preview, setPreview] = useState<string | null>(initialUrl || null);
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  useEffect(() => setPreview(initialUrl || null), [initialUrl]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      setError('Only JPEG/PNG/WebP images are allowed');
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      setError('File must be smaller than 3 MB');
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.set('file', file);
      form.set('invitationId', invitationId);
      form.set('bucket', 'invitation-photos');
      const response = await fetch('/api/uploads', { method: 'POST', body: form });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Upload failed');
      const save = await fetch('/api/invitations', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: invitationId, updates: { coverPhotoUrl: result.url } }) });
      if (!save.ok) throw new Error('Photo uploaded but could not be attached to the invitation');
      setPreview(result.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <section className="mt-8">
      <h3 className="serif text-xl mb-3">Cover photo</h3>
      <input type="file" accept="image/*" onChange={handleFileChange} disabled={uploading} />
      {uploading && <p className="text-sm text-rose">Uploading…</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
      {preview && (
        <div className="mt-4">
          <img src={preview} alt="Cover preview" className="max-w-xs rounded" />
        </div>
      )}
    </section>
  );
}
