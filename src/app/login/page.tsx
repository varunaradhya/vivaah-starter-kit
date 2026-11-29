'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Layout from '@/components/Layout';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('confirmation') === 'failed') {
      setError('That confirmation link is invalid or expired. Request a new link, or sign in if your email is already confirmed.');
    }
    if (new URLSearchParams(window.location.search).get('save') === 'failed') {
      setError('Your email is confirmed, but the invitation was not saved. Sign in again to retry saving your draft.');
    }
    if (new URLSearchParams(window.location.search).get('reset') === 'success') {
      setNotice('Your password has been updated. Sign in with your new password.');
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'Sign in failed. Check your email and password.');
        return;
      }

      if (new URLSearchParams(window.location.search).get('intent') === 'save') {
        const draft = localStorage.getItem('vivaah-pending-invitation');
        if (!draft) {
          setError('Your invitation draft is missing. Return to the creator and preview or save it again.');
          return;
        }
        const saveResponse = await fetch('/api/invitations', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: draft,
        });
        const saved = await saveResponse.json();
        if (!saveResponse.ok) {
          setError(saved.error || 'You are signed in, but we could not save the invitation. Please retry from the dashboard.');
          router.replace('/dashboard');
          return;
        }
        localStorage.removeItem('vivaah-pending-invitation');
      }

      router.replace('/dashboard');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Layout title="Manage your invitation – GetShaadiLink">
      <main className="auth-page">
        <section className="auth-card">
          <span className="section-kicker" style={{ display: 'flex', justifyContent: 'center' }}>WELCOME BACK</span>
          <h1 style={{ marginTop: 12 }}>Manage your card</h1>
          <p>Sign in with your email and password to manage your wedding invitation.</p>
          {error && <p role="alert" className="auth-message" style={{ color: '#ff9292' }}>{error}</p>}
          {notice && <p role="status" className="auth-message" style={{ color: '#74dfab' }}>{notice}</p>}
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
            <button type="submit" disabled={isSubmitting} className="button-gold">{isSubmitting ? 'Signing in…' : 'Sign in'}</button>
          </form>
          <p style={{ marginTop: 16 }}><Link href="/forgot-password">Forgot password?</Link></p>
          <p style={{ marginTop: 20 }}>New here? <Link href="/register">Create an account</Link></p>
        </section>
      </main>
    </Layout>
  );
}
