'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, BadgeCheck, LockKeyhole, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useUser } from '@/hooks/useUser';

type Invitation = { id: string; bride_name: string | null; groom_name: string | null; event_date: string | null; location: string | null; status: string | null; slug: string | null };

function PublishForm() {
  const params = useSearchParams();
  const router = useRouter();
  const { user, loading: userLoading } = useUser();
  const invitationId = params.get('invitationId') || '';
  const [invitation, setInvitation] = useState<Invitation | null>(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');
  const [testMode, setTestMode] = useState<boolean | null>(null);

  useEffect(() => {
    if (userLoading) return;
    if (!user) { router.replace(`/login?next=${encodeURIComponent(`/publish?invitationId=${invitationId}`)}`); return; }
    if (!invitationId) { setError('Choose a saved invitation before publishing.'); setLoading(false); return; }
    let cancelled = false;
    void fetch('/api/invitations', { cache: 'no-store' }).then(async (response) => {
      if (!response.ok) throw new Error('Sign in again to continue.');
      const result = await response.json();
      const found = result.invitations?.find((item: Invitation) => item.id === invitationId);
      if (!found) throw new Error('This invitation is not in your account.');
      if (found.status !== 'draft') throw new Error('Only a saved draft can be published.');
      if (!cancelled) setInvitation(found);
    }).catch((loadError) => { if (!cancelled) setError(loadError instanceof Error ? loadError.message : 'Could not load this invitation.'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [user, userLoading, invitationId, router]);

  async function startPayment() {
    if (!invitation) return;
    setPaying(true); setError('');
    try {
      const response = await fetch('/api/payments/create-order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ invitationId: invitation.id }) });
      const order = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(order.error || 'Could not start checkout.');
      setTestMode(typeof order.keyId === 'string' && order.keyId.startsWith('rzp_test_'));
      if (!(window as Window & { Razorpay?: unknown }).Razorpay) {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js'; script.async = true;
        document.body.appendChild(script);
        await new Promise<void>((resolve, reject) => { script.onload = () => resolve(); script.onerror = () => reject(new Error('Razorpay checkout could not load.')); });
      }
      const Checkout = (window as Window & { Razorpay?: new (options: Record<string, unknown>) => { open: () => void; on: (event: string, callback: (detail: { error?: { description?: string } }) => void) => void } }).Razorpay;
      if (!Checkout) throw new Error('Razorpay checkout is unavailable.');
      const checkout = new Checkout({
        key: order.keyId, amount: order.amount, currency: order.currency, order_id: order.id,
        name: 'GetShaadiLink', description: 'One-time invitation publishing fee',
        theme: { color: '#f3ad00' },
        modal: { ondismiss: () => setPaying(false) },
        handler: async (payment: Record<string, string>) => {
          const verified = await fetch('/api/payments/verify', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payment) });
          const result = await verified.json().catch(() => ({}));
          if (!verified.ok) { setError(result.error || 'Payment verification failed.'); setPaying(false); return; }
          router.replace('/dashboard?payment=success');
        },
      });
      checkout.on('payment.failed', ({ error: paymentError }) => { setError(paymentError?.description || 'Payment did not complete. Your invitation is still a draft.'); setPaying(false); });
      checkout.open();
    } catch (paymentError) {
      setError(paymentError instanceof Error ? paymentError.message : 'Could not start payment.'); setPaying(false);
    }
  }

  if (loading || userLoading) return <main className="publish-page"><div className="publish-card"><p role="status">Loading your invitation…</p></div></main>;
  return <main className="publish-page"><section className="publish-card">
    <Link href={invitation ? `/create?edit=${encodeURIComponent(invitation.id)}` : '/dashboard'} className="publish-back"><ArrowLeft size={15}/> Back to editing</Link>
    <span className="publish-eyebrow">READY TO SHARE WITH EVERYONE?</span>
    <h1>Publish your invitation.</h1>
    {invitation && <div className="publish-invitation"><span>YOUR WEDDING CARD</span><strong>{invitation.bride_name || 'Bride'} &amp; {invitation.groom_name || 'Groom'}</strong><small>{invitation.event_date || 'Date to be announced'} · {invitation.location || 'Location to be announced'}</small></div>}
    <div className="publish-price"><strong>₹499</strong><span>one-time publishing fee</span></div>
    <ul className="publish-points"><li><BadgeCheck size={16}/> Activate your shareable invitation link</li><li><BadgeCheck size={16}/> Keep editing after publishing</li><li><BadgeCheck size={16}/> No monthly subscription</li></ul>
    <p className="publish-security"><LockKeyhole size={15}/> Payment is handled securely by Razorpay. Use Razorpay test credentials in Preview.</p>
    {testMode && <p role="status" className="publish-test-note"><ShieldCheck size={15}/> Razorpay test mode detected. Use test card details only.</p>}
    {error && <p role="alert" className="publish-error">{error}</p>}
    <button type="button" onClick={startPayment} disabled={!invitation || paying} className="publish-pay-button">{paying ? 'Opening secure checkout…' : 'Continue to secure payment'}</button>
    <small className="publish-footer">Your invitation remains private until payment is successfully verified.</small>
  </section></main>;
}

export default function PublishPage() {
  return <Suspense fallback={<main className="publish-page"><div className="publish-card"><p>Loading secure checkout…</p></div></main>}><PublishForm /></Suspense>;
}
