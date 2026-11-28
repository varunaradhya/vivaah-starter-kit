'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Layout from '@/components/Layout';

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setSuccess('');
    if (password !== confirmPassword) { setError('Passwords do not match.'); return; }
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/signup', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({email,password}) });
      const data = await response.json();
      if (!response.ok) { setError(data.message || 'Unable to create your account.'); return; }
      if (data.hasSession) { router.push('/dashboard'); return; }
      setSuccess(data.message || 'Check your email for a confirmation link.');
    } catch { setError('Network error. Please try again.'); }
    finally { setIsSubmitting(false); }
  }

  return <Layout title="Create your account – GetShaadiLink"><main className="auth-page"><section className="auth-card">
    <span className="section-kicker" style={{display:'flex',justifyContent:'center'}}>YOUR STORY STARTS HERE</span>
    <h1 style={{marginTop:12}}>Create your account</h1><p>Sign up to create and manage your wedding invitation.</p>
    {error && <p role="alert" className="auth-message" style={{color:'#ff9292'}}>{error}</p>}{success && <p role="status" className="auth-message" style={{color:'#74dfab'}}>{success}</p>}
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)}/>
      <label htmlFor="password">Password</label><input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)}/>
      <label htmlFor="confirm-password">Confirm password</label><input id="confirm-password" name="confirm-password" type="password" autoComplete="new-password" minLength={8} required value={confirmPassword} onChange={e=>setConfirmPassword(e.target.value)}/>
      <button type="submit" disabled={isSubmitting} className="button-gold">{isSubmitting?'Creating account…':'Create account'}</button>
    </form><p style={{marginTop:20}}>Already have an account? <Link href="/login">Sign in</Link></p>
  </section></main></Layout>;
}
