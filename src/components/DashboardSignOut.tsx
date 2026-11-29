'use client';

import { useState } from 'react';
import { LogOut } from 'lucide-react';

export default function DashboardSignOut() {
  const [busy, setBusy] = useState(false);
  async function signOut() {
    setBusy(true);
    try {
      await fetch('/api/auth/signout', { method: 'POST' });
      window.location.assign('/');
    } finally {
      setBusy(false);
    }
  }
  return <button type="button" className="dashboard-signout" onClick={signOut} disabled={busy}><LogOut size={14} /> {busy ? 'Signing out…' : 'Sign out'}</button>;
}
