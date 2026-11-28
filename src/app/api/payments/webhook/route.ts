import { NextResponse } from 'next/server';
import { verifyRazorpaySignature } from '@/lib/razorpaySignature';
import { markPaymentPaid } from '@/lib/markPaymentPaid';

export async function POST(request: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 503 });
  const rawBody = await request.text();
  if (!verifyRazorpaySignature(rawBody, request.headers.get('razorpay-signature'), secret)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  let payload: any;
  try { payload = JSON.parse(rawBody); } catch { return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 }); }
  if (payload.event !== 'payment.captured') {
    return NextResponse.json({ success: true, ignored: true });
  }
  const payment = payload?.payload?.payment?.entity;
  const orderId = payment?.order_id;
  const paymentId = payment?.id;
  if (typeof orderId !== 'string' || typeof paymentId !== 'string' || payment.status !== 'captured' || typeof payment?.amount !== 'number' || typeof payment?.currency !== 'string') {
    return NextResponse.json({ error: 'Payment details missing in webhook payload' }, { status: 400 });
  }
  const result = await markPaymentPaid(orderId, paymentId, payment.amount, payment.currency);
  return result.error ? NextResponse.json({ error: result.error }, { status: result.status }) : NextResponse.json({ success: true });
}
