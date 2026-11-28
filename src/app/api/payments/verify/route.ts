import { NextResponse } from 'next/server';
import { getRequestUser } from '@/lib/requestUser';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { verifyCheckoutSignature } from '@/lib/razorpaySignature';
import { markPaymentPaid } from '@/lib/markPaymentPaid';

export async function POST(request: Request) {
  const user = await getRequestUser(request);
  if (!user) return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return NextResponse.json({ error: 'Payment service is not configured' }, { status: 503 });
  let body: { razorpay_order_id?: unknown; razorpay_payment_id?: unknown; razorpay_signature?: unknown };
  try { body = await request.json(); } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = body;
  if (typeof orderId !== 'string' || typeof paymentId !== 'string' || typeof signature !== 'string') {
    return NextResponse.json({ error: 'Missing payment verification fields' }, { status: 400 });
  }
  if (!verifyCheckoutSignature(orderId, paymentId, signature, secret)) return NextResponse.json({ error: 'Invalid payment signature' }, { status: 400 });
  const { data: payment, error } = await supabaseAdmin.from('payments').select('invitation_id,amount_paise,currency')
    .eq('provider_order_id', orderId).eq('owner_id', user.id).maybeSingle();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!payment) return NextResponse.json({ error: 'Payment order not found' }, { status: 404 });
  const keyId = process.env.RAZORPAY_KEY_ID;
  if (!keyId) return NextResponse.json({ error: 'Payment service is not configured' }, { status: 503 });
  const auth = Buffer.from(`${keyId}:${secret}`).toString('base64');
  const providerResponse = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  const providerPayment = await providerResponse.json().catch(() => null);
  if (!providerResponse.ok || providerPayment?.order_id !== orderId || providerPayment?.status !== 'captured') {
    return NextResponse.json({ error: 'Payment has not been captured' }, { status: 409 });
  }
  const result = await markPaymentPaid(orderId, paymentId, providerPayment.amount, providerPayment.currency);
  return result.error ? NextResponse.json({ error: result.error }, { status: result.status }) : NextResponse.json({ success: true });
}
