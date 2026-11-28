import { POST } from '@/app/api/payments/create-order/route';
import { getRequestUser } from '@/lib/requestUser';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

jest.mock('@/lib/requestUser', () => ({ getRequestUser: jest.fn() }));
jest.mock('@/lib/supabaseAdmin', () => ({ supabaseAdmin: { from: jest.fn() } }));

const mockUser = getRequestUser as jest.MockedFunction<typeof getRequestUser>;
const mockFrom = supabaseAdmin.from as jest.Mock;

describe('Razorpay order creation', () => {
  const originalFetch = global.fetch;
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.RAZORPAY_KEY_ID = 'key_test';
    process.env.RAZORPAY_KEY_SECRET = 'secret_test';
  });
  afterAll(() => { global.fetch = originalFetch; });

  it('uses the authenticated owner and fixed configured amount', async () => {
    mockUser.mockResolvedValue({ id: 'user-1', email: 'one@example.test' } as never);
    const maybeSingle = jest.fn().mockResolvedValue({ data: { id: 'invite-1', user_id: 'user-1', status: 'draft' }, error: null });
    const eqUser = jest.fn().mockReturnValue({ maybeSingle });
    const eqId = jest.fn().mockReturnValue({ eq: eqUser });
    const select = jest.fn().mockReturnValue({ eq: eqId });
    const insert = jest.fn().mockResolvedValue({ error: null });
    mockFrom.mockImplementation((table: string) => table === 'invitations' ? { select } : { insert });
    global.fetch = jest.fn().mockResolvedValue(new Response(JSON.stringify({ id: 'order_1', amount: 49900, currency: 'INR' }), { status: 200 })) as typeof fetch;

    const response = await POST(new Request('http://localhost/api/payments/create-order', {
      method: 'POST', headers: { 'content-type': 'application/json', cookie: 'sb-access-token=token' },
      body: JSON.stringify({ invitationId: 'invite-1', amount: 1 }),
    }));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ id: 'order_1', amount: 49900, currency: 'INR' });
    expect(global.fetch).toHaveBeenCalledWith('https://api.razorpay.com/v1/orders', expect.objectContaining({ method: 'POST' }));
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({ owner_id: 'user-1', amount_paise: 49900 }));
  });
});
