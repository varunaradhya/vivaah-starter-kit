import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyRazorpaySignature(body: string, signature: string | null, secret: string) {
  if (!signature || !/^[a-f0-9]{64}$/i.test(signature)) return false;
  const expected = createHmac('sha256', secret).update(body).digest();
  const actual = Buffer.from(signature, 'hex');
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function verifyCheckoutSignature(orderId: string, paymentId: string, signature: string, secret: string) {
  return verifyRazorpaySignature(`${orderId}|${paymentId}`, signature, secret);
}
