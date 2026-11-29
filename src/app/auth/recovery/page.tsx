'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RecoveryPage() {
  const router = useRouter();
  const started = useRef(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const accessToken = fragment.get('access_token');
    const refreshToken = fragment.get('refresh_token');
    const authError = fragment.get('error_description') || fragment.get('error');
    window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    if (authError || !accessToken || !refreshToken) {
      setError('This reset link is invalid or expired. Request a new one.');
      return;
    }
    void fetch('/api/auth/session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ accessToken, refreshToken }),
      cache: 'no-store',
    }).then(async (response) => {
      if (!response.ok) throw new Error('This reset link is invalid or expired. Request a new one.');
      setReady(true);
    }).catch((cause: unknown) => {
      setError(cause instanceof Error ? cause.message : 'We could not verify this reset link.');
    });
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (password.length < 8) {
      setError('Use at least 8 characters for your password.');
      return;
    }
    if (password !== confirmation) {
      setError('Passwords do not match.');
      return;
    }
    setSubmitting(true);
    try {
      const response = await fetch('/api/auth/password-update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'We could not update your password. Request a new reset link.');
        return;
      }
      router.replace('/login?reset=success');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-live="polite">
        <span className="section-kicker">ACCOUNT RECOVERY</span>
        <h1 style={{ marginTop: 12 }}>{ready ? 'Choose a new password' : 'Verify reset link'}</h1>
        {!ready && !error && <p>Checking the secure link…</p>}
        {error && <p role="alert" className="auth-message" style={{ color: '#ff9292' }}>{error}</p>}
        {ready && <form onSubmit={submit}>
          <label htmlFor="new-password">New password</label>
          <input id="new-password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} />
          <label htmlFor="confirm-password">Confirm new password</label>
          <input id="confirm-password" type="password" autoComplete="new-password" minLength={8} required value={confirmation} onChange={(event) => setConfirmation(event.target.value)} />
          <button type="submit" disabled={submitting} className="button-gold">{submitting ? 'Updating…' : 'Update password'}</button>
        </form>}
        {error && <p style={{ marginTop: 20 }}><a href="/forgot-password">Request another reset link</a></p>}
      </section>
    </main>
  );
}
