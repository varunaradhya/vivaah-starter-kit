import { NextResponse } from 'next/server';
import { getRequestUser } from '@/lib/requestUser';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { PRICING } from '@/lib/pricing';

export async function POST(request: Request) {
  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return NextResponse.json({ error: 'Payment service is not configured' }, { status: 503 });
  if (process.env.VERCEL_ENV === 'preview' && !keyId.startsWith('rzp_test_')) {
    return NextResponse.json({ error: 'Preview checkout is safely blocked because the configured key is not a Razorpay test key. Add a matching rzp_test_ Key ID and Key Secret to Vercel’s Preview environment, then redeploy.' }, { status: 503 });
  }
  if (process.env.VERCEL_ENV === 'production' && !keyId.startsWith('rzp_live_')) {
    return NextResponse.json({ error: 'Production checkout requires a Razorpay live-mode Key ID and matching Key Secret. Configure them in Vercel Production, then redeploy.' }, { status: 503 });
  }

  let body: { invitationId?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }
  if (typeof body.invitationId !== 'string' || !body.invitationId) return NextResponse.json({ error: 'Missing invitationId' }, { status: 400 });

  const { data: invitation, error: invitationError } = await supabaseAdmin.from('invitations').select('id,user_id,status')
    .eq('id', body.invitationId).eq('user_id', user.id).maybeSingle();
  if (invitationError) return NextResponse.json({ error: invitationError.message }, { status: 500 });
  if (!invitation) return NextResponse.json({ error: 'Invitation not found' }, { status: 404 });
  if (invitation.status !== 'draft') return NextResponse.json({ error: 'Only draft invitations can be purchased' }, { status: 409 });

  const auth = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
  const razorpayResponse = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amount: PRICING.amountPaise,
      currency: PRICING.currency,
      receipt: `vivaah-${invitation.id}`,
      notes: { invitationId: invitation.id, userId: user.id },
    }),
  });
  const order = await razorpayResponse.json().catch(() => null);
  if (!razorpayResponse.ok || !order?.id) return NextResponse.json({ error: 'Could not create payment order' }, { status: 502 });

  const { error: paymentError } = await supabaseAdmin.from('payments').insert({
    invitation_id: invitation.id, owner_id: user.id, provider: 'razorpay', provider_order_id: order.id,
    amount_paise: PRICING.amountPaise, currency: PRICING.currency, status: 'created',
  });
  if (paymentError) return NextResponse.json({ error: 'Could not save payment order' }, { status: 500 });
  return NextResponse.json({ id: order.id, keyId, amount: order.amount, currency: order.currency });
}
