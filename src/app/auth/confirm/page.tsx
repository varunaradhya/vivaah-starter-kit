'use client';

import { useEffect, useRef } from 'react';

export default function ConfirmEmailPage() {
  const started = useRef(false);
  const message = 'Confirming your email…';

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = fragment.get('access_token');
    const refreshToken = fragment.get('refresh_token');
    const authError = fragment.get('error_description') || fragment.get('error');

    // Supabase's default confirmation template returns the session in the URL
    // fragment. Remove it before any network request or subsequent navigation.
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);

    if (authError || !accessToken || !refreshToken) {
      window.location.replace('/login?confirmation=failed');
      return;
    }

    void fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken, refreshToken }),
      cache: 'no-store',
    })
      .then((response) => {
        if (!response.ok) throw new Error('Confirmation session could not be established.');
        const draft = localStorage.getItem('vivaah-pending-invitation');
        if (!draft) {
          window.location.replace('/dashboard');
          return;
        }
        return fetch('/api/invitations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: draft,
        }).then((saveResponse) => {
          if (!saveResponse.ok) {
            window.location.replace('/login?intent=save&save=failed');
            return;
          }
          localStorage.removeItem('vivaah-pending-invitation');
          window.location.replace('/dashboard');
        });
      })
      .catch(() => {
        window.location.replace('/login?confirmation=failed');
      });
  }, []);

  return (
    <main className="auth-page">
      <section className="auth-card" aria-live="polite">
        <span className="section-kicker">EMAIL CONFIRMATION</span>
        <h1>{message}</h1>
        <p>Please wait while we securely finish signing you in.</p>
      </section>
    </main>
  );
}
