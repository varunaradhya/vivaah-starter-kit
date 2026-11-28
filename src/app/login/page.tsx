'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Layout from '@/components/Layout';

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [useEmail, setUseEmail] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('confirmation') === 'failed') {
      setError('That confirmation link is invalid or expired. Request a new link, or sign in if your email is already confirmed.');
    }
  }, []);

  async function handlePhoneSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);
    try {
      const response = await fetch(otpSent ? '/api/auth/otp/verify' : '/api/auth/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(otpSent ? { phone, token: otp } : { phone, mode: 'login' }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'We could not verify your phone number. Please try again.');
        return;
      }
      if (otpSent) router.push('/dashboard');
      else setOtpSent(true);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleEmailSubmit(event: React.FormEvent<HTMLFormElement>) {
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
        setError(data.message || 'Sign in failed. Check your details and try again.');
        return;
      }
      router.push('/dashboard');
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
          <p>{useEmail ? 'Sign in with your existing email and password.' : 'Sign in securely with a one-time code sent to your mobile.'}</p>
          {error && <p role="alert" className="auth-message" style={{ color: '#ff9292' }}>{error}</p>}

          {useEmail ? <form onSubmit={handleEmailSubmit}>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} />
            <label htmlFor="password">Password</label>
            <input id="password" type="password" required autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} />
            <button type="submit" disabled={isSubmitting} className="button-gold">{isSubmitting ? 'Signing in…' : 'Sign in with email'}</button>
          </form> : <form onSubmit={handlePhoneSubmit}>
            <label htmlFor="phone">Mobile number</label>
            <input id="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" pattern="\+[1-9][0-9]{7,14}" title="Enter your number with country code, such as +919876543210." required value={phone} onChange={(event) => setPhone(event.target.value.replace(/[\s()-]/g, ''))} disabled={otpSent || isSubmitting} />
            {otpSent && <>
              <p role="status" className="auth-message">Enter the 6-digit code sent to {phone}.</p>
              <label htmlFor="otp">Verification code</label>
              <input id="otp" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))} />
            </>}
            <button type="submit" disabled={isSubmitting} className="button-gold">{isSubmitting ? 'Please wait…' : otpSent ? 'Verify code & sign in' : 'Send sign-in code'}</button>
            {otpSent && <button type="button" className="button-gold" onClick={() => { setOtpSent(false); setOtp(''); setError(''); }}>Change mobile number</button>}
          </form>}

          <p style={{ marginTop: 20 }}>
            <button type="button" className="auth-switch" onClick={() => { setUseEmail(!useEmail); setError(''); setOtpSent(false); setOtp(''); }}>
              {useEmail ? 'Use mobile OTP instead' : 'Sign in with email and password'}
            </button>
          </p>
          <p style={{ marginTop: 12 }}>New here? <Link href="/register">Create an account</Link></p>
        </section>
      </main>
    </Layout>
  );
}
