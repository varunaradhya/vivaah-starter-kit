import { POST } from './route';
import { getRequestUser } from '@/lib/requestUser';
import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { verifyCheckoutSignature } from '@/lib/razorpaySignature';
import { markPaymentPaid } from '@/lib/markPaymentPaid';

jest.mock('@/lib/requestUser', () => ({ getRequestUser: jest.fn() }));
jest.mock('@/lib/supabaseAdmin', () => ({ supabaseAdmin: { from: jest.fn() } }));
jest.mock('@/lib/razorpaySignature', () => ({ verifyCheckoutSignature: jest.fn() }));
jest.mock('@/lib/markPaymentPaid', () => ({ markPaymentPaid: jest.fn() }));

const mockUser = getRequestUser as jest.MockedFunction<typeof getRequestUser>;
const mockFrom = supabaseAdmin.from as jest.Mock;
const mockVerifySignature = verifyCheckoutSignature as jest.MockedFunction<typeof verifyCheckoutSignature>;
const mockMarkPaid = markPaymentPaid as jest.MockedFunction<typeof markPaymentPaid>;

describe('Razorpay checkout verification', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.RAZORPAY_KEY_ID = 'rzp_test_key';
    process.env.RAZORPAY_KEY_SECRET = 'test_secret';
    mockUser.mockResolvedValue({ id: 'user-1', email: 'one@example.test' } as never);
    mockVerifySignature.mockReturnValue(true);
    const maybeSingle = jest.fn().mockResolvedValue({ data: { invitation_id: 'invite-1', amount_paise: 49900, currency: 'INR' }, error: null });
    const eqOwner = jest.fn().mockReturnValue({ maybeSingle });
    const eqOrder = jest.fn().mockReturnValue({ eq: eqOwner });
    const select = jest.fn().mockReturnValue({ eq: eqOrder });
    mockFrom.mockReturnValue({ select });
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify({ id: 'pay_1', order_id: 'order_1', status: 'captured', amount: 49900, currency: 'INR' }), { status: 200 })) as typeof fetch;
    mockMarkPaid.mockResolvedValue({ error: null, status: 200 });
  });

  afterAll(() => { global.fetch = originalFetch; });

  it('marks the owner’s captured test payment as paid', async () => {
    const response = await POST(new Request('http://localhost/api/payments/verify', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ razorpay_order_id: 'order_1', razorpay_payment_id: 'pay_1', razorpay_signature: 'signature' }),
    }));

    expect(response.status).toBe(200);
    expect(mockMarkPaid).toHaveBeenCalledWith('order_1', 'pay_1', 49900, 'INR');
  });

  it('rejects a payment that is not captured and never publishes the invitation', async () => {
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify({ id: 'pay_1', order_id: 'order_1', status: 'authorized', amount: 49900, currency: 'INR' }), { status: 200 })) as typeof fetch;
    const response = await POST(new Request('http://localhost/api/payments/verify', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ razorpay_order_id: 'order_1', razorpay_payment_id: 'pay_1', razorpay_signature: 'signature' }),
    }));

    expect(response.status).toBe(409);
    expect(mockMarkPaid).not.toHaveBeenCalled();
  });
});
