'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Layout from '@/components/Layout';

export default function RegisterPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [phoneVerified, setPhoneVerified] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (new URLSearchParams(window.location.search).get('intent') === 'save' && !sessionStorage.getItem('vivaah-pending-invitation')) {
      setError('Your invitation details are missing. Return to the creator and choose Preview or Save again.');
      return;
    }
    setIsSubmitting(true);

    try {
      if (!otpSent) {
        const response = await fetch('/api/auth/otp/send', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone, mode: 'signup' }),
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.message || 'We could not send a code. Please try again.');
          return;
        }
        setOtpSent(true);
        return;
      }

      if (!phoneVerified) {
        const response = await fetch('/api/auth/otp/verify', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phone, token: otp }),
        });
        const data = await response.json();
        if (!response.ok) {
          setError(data.message || 'We could not verify your phone number. Please try again.');
          return;
        }
        setPhoneVerified(true);
      }

      {
        if (new URLSearchParams(window.location.search).get('intent') === 'save') {
          const draft = sessionStorage.getItem('vivaah-pending-invitation');
          if (draft) {
            const saveResponse = await fetch('/api/invitations', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(JSON.parse(draft)),
            });
            const saved = await saveResponse.json();
            if (!saveResponse.ok) {
              setError(saved.error || 'Your account is verified, but we could not save the invitation. Please try again.');
              return;
            }
            sessionStorage.removeItem('vivaah-pending-invitation');
          }
        }
        router.replace('/dashboard');
        router.refresh();
      }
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
          <p>Use your mobile number to create and manage your wedding invitation.</p>
          {error && <p role="alert" className="auth-message" style={{ color: '#ff9292' }}>{error}</p>}
          <form onSubmit={handleSubmit}>
            <label htmlFor="phone">Mobile number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+91 98765 43210"
              pattern="\+[1-9][0-9]{7,14}"
              title="Enter your number with country code, such as +919876543210."
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value.replace(/[\s()-]/g, ''))}
              disabled={otpSent || isSubmitting}
            />
            {otpSent && <>
              <p role="status" className="auth-message">Enter the 6-digit code sent to {phone}.</p>
              <label htmlFor="otp">Verification code</label>
              <input id="otp" name="otp" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" maxLength={6} required value={otp} onChange={(event) => setOtp(event.target.value.replace(/\D/g, '').slice(0, 6))} />
            </>}
            <button type="submit" disabled={isSubmitting} className="button-gold">
              {isSubmitting ? 'Please wait…' : otpSent ? 'Verify code & create account' : 'Send verification code'}
            </button>
            {otpSent && !phoneVerified && <button type="button" className="button-gold" onClick={() => { setOtpSent(false); setOtp(''); setError(''); }}>Change mobile number</button>}
          </form>
          <p style={{ marginTop: 20 }}>Already have an account? <Link href="/login">Sign in</Link></p>
        </section>
      </main>
    </Layout>
  );
}
