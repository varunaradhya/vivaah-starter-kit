'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) {
        const data = await res.json();
        setError(data.message || 'Login failed');
        return;
      }
      // on success, redirect to dashboard
      router.push('/dashboard');
    } catch (err) {
      setError('Network error');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#fbf7f1]">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-md">
        <h2 className="mb-6 text-center text-2xl font-bold serif">Login to Vivaah</h2>
        {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label className="mb-2 block text-sm font-medium">Email</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-4 w-full rounded border border-[#e4d7c9] bg-[#fbf7f1] p-2 outline-none focus:border-rose"
          />
          <label className="mb-2 block text-sm font-medium">Password</label>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mb-6 w-full rounded border border-[#e4d7c9] bg-[#fbf7f1] p-2 outline-none focus:border-rose"
          />
          <button
            type="submit"
            className="w-full rounded bg-[#30231f] py-2 text-white hover:bg-rose"
          >
            Sign In
          </button>
        </form>
        <p className="mt-4 text-center text-sm text-[#8b776c]">
          Don’t have an account?{' '}
          <Link href="/register" className="text-rose hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
}
