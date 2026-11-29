'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useEffect, useState } from 'react';
import Layout from '@/components/Layout';

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveIntent, setSaveIntent] = useState(false);

  useEffect(() => {
    setSaveIntent(new URLSearchParams(window.location.search).get('intent') === 'save');
  }, []);

  async function savePendingInvitation() {
    const draft = localStorage.getItem('vivaah-pending-invitation');
    if (!draft) return true;
    const response = await fetch('/api/invitations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: draft,
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error || 'Your account is ready, but we could not save the invitation. Please try again.');
      return false;
    }
    localStorage.removeItem('vivaah-pending-invitation');
    return true;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (new URLSearchParams(window.location.search).get('intent') === 'save' && !localStorage.getItem('vivaah-pending-invitation')) {
      setError('Your invitation draft is missing. Return to the creator and preview or save it again.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'Unable to create your account.');
        return;
      }
      if (data.hasSession) {
        const saved = await savePendingInvitation();
        if (saved) {
          router.replace('/dashboard');
          router.refresh();
        }
        return;
      }
      setSuccess(data.message || 'Check your email for a confirmation link. Your invitation draft will be saved after confirmation.');
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Layout title="Create your account – GetShaadiLink">
      <main className="auth-page">
        <section className="auth-card">
          <span className="section-kicker" style={{ display: 'flex', justifyContent: 'center' }}>YOUR STORY STARTS HERE</span>
          <h1 style={{ marginTop: 12 }}>Create your account</h1>
          <p>Create an account with your email to save and manage your wedding invitation.</p>
          {error && <p role="alert" className="auth-message" style={{ color: '#ff9292' }}>{error}</p>}
          {success && <p role="status" className="auth-message" style={{ color: '#74dfab' }}>{success}</p>}
          {success && <p className="auth-message"><Link href="/login">Sign in</Link> · <Link href="/forgot-password">Reset password</Link></p>}
          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
            <label htmlFor="password">Password</label>
            <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(event) => setPassword(event.target.value)} />
            <label htmlFor="confirm-password">Confirm password</label>
            <input id="confirm-password" name="confirm-password" type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} />
            <button type="submit" disabled={isSubmitting} className="button-gold">{isSubmitting ? 'Creating account…' : 'Create account'}</button>
          </form>
          <p style={{ marginTop: 20 }}>Already have an account? <Link href={saveIntent ? '/login?intent=save' : '/login'}>Sign in</Link></p>
        </section>
      </main>
    </Layout>
  );
}
