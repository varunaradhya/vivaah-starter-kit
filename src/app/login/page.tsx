'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Layout from '@/components/Layout';

export default function LoginPage() {
  const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const [error,setError]=useState(''); const router=useRouter();
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('confirmation') === 'failed') {
      setError('That confirmation link is invalid or expired. Request a new link, or sign in if your email is already confirmed.');
    }
  }, []);
  const handleSubmit=async(e:React.FormEvent)=>{e.preventDefault();setError('');try{const res=await fetch('/api/auth/signin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password})});if(!res.ok){const data=await res.json();setError(data.message||'Login failed');return;}router.push('/dashboard');}catch{setError('Network error. Please try again.');}};
  return <Layout title="Manage your invitation – GetShaadiLink"><main className="auth-page"><section className="auth-card"><span className="section-kicker" style={{display:'flex',justifyContent:'center'}}>WELCOME BACK</span><h1 style={{marginTop:12}}>Manage your card</h1><p>Sign in to continue creating your wedding invitation.</p>{error&&<p role="alert" className="auth-message" style={{color:'#ff9292'}}>{error}</p>}<form onSubmit={handleSubmit}><label htmlFor="email">Email</label><input id="email" type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/><label htmlFor="password">Password</label><input id="password" type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/><button type="submit" className="button-gold">Sign in</button></form><p style={{marginTop:20}}>New here? <Link href="/register">Create an account</Link></p></section></main></Layout>;
}
