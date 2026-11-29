import { createClient } from '@supabase/supabase-js';
import { POST } from './route';

jest.mock('@supabase/supabase-js', () => ({ createClient: jest.fn() }));
const mockCreateClient = createClient as jest.MockedFunction<typeof createClient>;

describe('POST /api/auth/password-update', () => {
  const oldUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const oldKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-anon-key';
  });
  afterAll(() => {
    if (oldUrl === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    else process.env.NEXT_PUBLIC_SUPABASE_URL = oldUrl;
    if (oldKey === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    else process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = oldKey;
  });

  it('sets the verified recovery session before changing password', async () => {
    const updateUser = jest.fn().mockResolvedValue({ error: null });
    const setSession = jest.fn().mockResolvedValue({
      data: { session: { access_token: 'new-access', refresh_token: 'new-refresh', expires_in: 3600 } }, error: null,
    });
    mockCreateClient.mockReturnValue({ auth: { setSession, updateUser } } as never);
    const response = await POST(new Request('https://preview.example/api/auth/password-update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: 'sb-access-token=old-access; sb-refresh-token=old-refresh' },
      body: JSON.stringify({ password: 'new-password-123' }),
    }));
    expect(response.status).toBe(200);
    expect(setSession).toHaveBeenCalledWith({ access_token: 'old-access', refresh_token: 'old-refresh' });
    expect(updateUser).toHaveBeenCalledWith({ password: 'new-password-123' });
    expect(response.headers.get('set-cookie')).toContain('sb-access-token=new-access');
  });

  it('does not update a password without a verified recovery session', async () => {
    const response = await POST(new Request('https://preview.example/api/auth/password-update', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ password: 'new-password-123' }),
    }));
    expect(response.status).toBe(401);
    expect(mockCreateClient).not.toHaveBeenCalled();
  });
});
