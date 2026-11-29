import { POST, PUT } from '@/app/api/invitations/route';
import { getRequestUser } from '@/lib/requestUser';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

jest.mock('@/lib/requestUser', () => ({ getRequestUser: jest.fn() }));
jest.mock('@/lib/supabaseAdmin', () => ({ supabaseAdmin: { from: jest.fn() } }));

const mockUser = getRequestUser as jest.MockedFunction<typeof getRequestUser>;
const mockFrom = supabaseAdmin.from as jest.Mock;

describe('invitation API', () => {
  beforeEach(() => jest.clearAllMocks());

  it('requires a verified session even when the body includes a userId', async () => {
    mockUser.mockResolvedValue(null);
    const response = await POST(new Request('http://localhost/api/invitations', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ userId: 'attacker-id', bride: 'A', groom: 'B' }),
    }));
    expect(response.status).toBe(401);
    expect(mockFrom).not.toHaveBeenCalled();
  });

  it('creates a draft for the authenticated user and returns the inserted row', async () => {
    mockUser.mockResolvedValue({ id: 'user-1', email: 'one@example.test' } as never);
    const single = jest.fn().mockResolvedValue({ data: { id: 'invite-1', status: 'draft' }, error: null });
    const select = jest.fn().mockReturnValue({ single });
    const insert = jest.fn().mockReturnValue({ select });
    mockFrom.mockReturnValue({ insert });
    const response = await POST(new Request('http://localhost/api/invitations', {
      method: 'POST', headers: { 'content-type': 'application/json', cookie: 'sb-access-token=token' },
      body: JSON.stringify({ userId: 'different-id', template: 'royal', bride: 'Aarav', groom: 'Meera', date: '2027-02-12', city: 'Bengaluru' }),
    }));
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ invitation: { id: 'invite-1', status: 'draft' } });
    expect(insert).toHaveBeenCalledWith(expect.objectContaining({ user_id: 'user-1', owner_id: 'user-1', bride_name: 'Aarav', groom_name: 'Meera', status: 'draft' }));
  });

  it('does not allow browser updates to mark an invitation paid', async () => {
    mockUser.mockResolvedValue({ id: 'user-1', email: 'one@example.test' } as never);
    const response = await PUT(new Request('http://localhost/api/invitations', {
      method: 'PUT', headers: { 'content-type': 'application/json', cookie: 'sb-access-token=token' },
      body: JSON.stringify({ id: 'invite-1', updates: { status: 'paid' } }),
    }));
    expect(response.status).toBe(400);
    expect(mockFrom).not.toHaveBeenCalled();
  });
});
