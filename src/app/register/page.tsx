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
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch(otpSent ? '/api/auth/otp/verify' : '/api/auth/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(otpSent ? { phone, token: otp } : { phone, mode: 'signup' }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.message || 'We could not verify your phone number. Please try again.');
        return;
      }
      if (otpSent) {
        router.push('/dashboard');
      } else {
        setOtpSent(true);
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
            {otpSent && <button type="button" className="button-gold" onClick={() => { setOtpSent(false); setOtp(''); setError(''); }}>Change mobile number</button>}
          </form>
          <p style={{ marginTop: 20 }}>Already have an account? <Link href="/login">Sign in</Link></p>
        </section>
      </main>
    </Layout>
  );
}
