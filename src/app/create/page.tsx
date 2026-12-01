'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@/hooks/useUser';
import InvitationForm from '@/components/InvitationForm';

export default function CreateInvitationPage() {
  const { user, loading } = useUser();
  const [editId, setEditId] = useState<string>();
  const [template, setTemplate] = useState<string>();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEditId(params.get('edit') || undefined);
    setTemplate(params.get('template') || undefined);
  }, []);

  useEffect(() => {
    if (loading || user) return;
    const params = new URLSearchParams(window.location.search);
    const template = params.get('template');
    const target = new URL('/', window.location.origin);
    if (template) target.searchParams.set('template', template);
    target.hash = 'form-container';
    window.location.replace(target.toString());
  }, [loading, user]);

  if (loading || !user) {
    return <main className="auth-page"><section className="auth-card" aria-live="polite"><h1>Opening the free card creator…</h1><p>Preview your invitation without signing in.</p></section></main>;
  }

  return <InvitationForm initialTemplate={template} initialInvitationId={editId} />;
}
