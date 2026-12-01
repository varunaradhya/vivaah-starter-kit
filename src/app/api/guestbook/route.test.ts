import { GET, POST } from './route';
import { getRequestUser } from '@/lib/requestUser';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

jest.mock('@/lib/requestUser', () => ({ getRequestUser: jest.fn() }));
jest.mock('@/lib/supabaseAdmin', () => ({ supabaseAdmin: { from: jest.fn() } }));

const mockUser = getRequestUser as jest.MockedFunction<typeof getRequestUser>;
const mockFrom = supabaseAdmin.from as jest.Mock;

describe('published invitation guestbook', () => {
  beforeEach(() => jest.clearAllMocks());

  it('stores a public blessing as pending review for a published invitation', async () => {
    const maybeSingle = jest.fn().mockResolvedValue({ data: { id: 'invite-1' }, error: null });
    const inStatus = jest.fn().mockReturnValue({ maybeSingle });
    const eqSlug = jest.fn().mockReturnValue({ in: inStatus });
    const select = jest.fn().mockReturnValue({ eq: eqSlug });
    const insert = jest.fn().mockResolvedValue({ error: null });
    mockFrom.mockImplementation((table: string) => table === 'invitations' ? { select } : { insert });

    const response = await POST(new Request('https://example.test/api/guestbook', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ slug: 'aditi-karan-wedding', guestName: 'Family', message: 'Wishing you both a joyful life together.' }),
    }));

    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ success: true, pendingApproval: true });
    expect(insert).toHaveBeenCalledWith({ invitation_id: 'invite-1', guest_name: 'Family', message: 'Wishing you both a joyful life together.', is_approved: false });
  });

  it('does not return blessings for an unpublished invitation', async () => {
    const maybeSingle = jest.fn().mockResolvedValue({ data: null, error: null });
    const inStatus = jest.fn().mockReturnValue({ maybeSingle });
    const eqSlug = jest.fn().mockReturnValue({ in: inStatus });
    const select = jest.fn().mockReturnValue({ eq: eqSlug });
    mockFrom.mockReturnValue({ select });

    const response = await GET(new Request('https://example.test/api/guestbook?slug=private-draft'));
    expect(response.status).toBe(404);
    expect(mockUser).not.toHaveBeenCalled();
  });
});
