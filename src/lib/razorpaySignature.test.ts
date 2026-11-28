import { createHmac } from 'node:crypto';
import { verifyCheckoutSignature, verifyRazorpaySignature } from '@/lib/razorpaySignature';

describe('Razorpay signature verification', () => {
  const secret = 'test-webhook-secret';

  it('accepts a valid webhook HMAC and rejects a changed body', () => {
    const body = '{"event":"payment.captured"}';
    const signature = createHmac('sha256', secret).update(body).digest('hex');
    expect(verifyRazorpaySignature(body, signature, secret)).toBe(true);
    expect(verifyRazorpaySignature(`${body} `, signature, secret)).toBe(false);
  });

  it('rejects missing and malformed signatures', () => {
    expect(verifyRazorpaySignature('body', null, secret)).toBe(false);
    expect(verifyRazorpaySignature('body', 'not-hex', secret)).toBe(false);
  });

  it('checks the checkout order/payment pair', () => {
    const signature = createHmac('sha256', secret).update('order_123|pay_123').digest('hex');
    expect(verifyCheckoutSignature('order_123', 'pay_123', signature, secret)).toBe(true);
    expect(verifyCheckoutSignature('order_other', 'pay_123', signature, secret)).toBe(false);
  });
});
