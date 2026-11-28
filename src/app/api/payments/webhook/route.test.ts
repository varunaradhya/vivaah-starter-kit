import { createHmac } from 'node:crypto';
import { POST } from '@/app/api/payments/webhook/route';
import { markPaymentPaid } from '@/lib/markPaymentPaid';

jest.mock('@/lib/markPaymentPaid', () => ({ markPaymentPaid: jest.fn() }));

describe('Razorpay webhook', () => {
  const secret = 'test-webhook-secret';
  const body = JSON.stringify({
    event: 'payment.captured',
    payload: { payment: { entity: { id: 'pay_1', order_id: 'order_1', amount: 49900, currency: 'INR', status: 'captured' } } },
  });

  beforeEach(() => {
    process.env.RAZORPAY_WEBHOOK_SECRET = secret;
    jest.clearAllMocks();
  });

  it('rejects an invalid signature before changing payment records', async () => {
    const response = await POST(new Request('http://localhost/api/payments/webhook', { method: 'POST', body, headers: { 'razorpay-signature': 'bad' } }));
    expect(response.status).toBe(400);
    expect(markPaymentPaid).not.toHaveBeenCalled();
  });

  it('marks a captured, correctly signed payment as paid', async () => {
    const signature = createHmac('sha256', secret).update(body).digest('hex');
    (markPaymentPaid as jest.Mock).mockResolvedValue({ error: null, status: 200 });
    const response = await POST(new Request('http://localhost/api/payments/webhook', { method: 'POST', body, headers: { 'razorpay-signature': signature } }));
    expect(response.status).toBe(200);
    expect(markPaymentPaid).toHaveBeenCalledWith('order_1', 'pay_1', 49900, 'INR');
  });
});
