'use client';

import Link from 'next/link';
import { FormEvent, useState } from 'react';
import Layout from '@/components/Layout';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setMessage('');
    setSubmitting(true);
    try {
      const response = await fetch('/api/auth/password-reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'We could not request a reset link. Please try again.');
        return;
      }
      setMessage(data.message);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Layout title="Reset your password – GetShaadiLink">
      <main className="auth-page">
        <section className="auth-card">
          <span className="section-kicker" style={{ display: 'flex', justifyContent: 'center' }}>ACCOUNT RECOVERY</span>
          <h1 style={{ marginTop: 12 }}>Reset your password</h1>
          <p>Enter the email you used to create your account. We’ll send a secure reset link.</p>
          {error && <p role="alert" className="auth-message" style={{ color: '#ff9292' }}>{error}</p>}
          {message && <p role="status" className="auth-message" style={{ color: '#74dfab' }}>{message}</p>}
          <form onSubmit={submit}>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
            <button type="submit" disabled={submitting} className="button-gold">{submitting ? 'Sending…' : 'Send reset link'}</button>
          </form>
          <p style={{ marginTop: 20 }}><Link href="/login">Back to sign in</Link></p>
        </section>
      </main>
    </Layout>
  );
}
