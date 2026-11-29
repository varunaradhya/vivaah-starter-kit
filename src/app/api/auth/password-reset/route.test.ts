import { createClient } from '@supabase/supabase-js';
import { POST } from './route';

jest.mock('@supabase/supabase-js', () => ({ createClient: jest.fn() }));
const mockCreateClient = createClient as jest.MockedFunction<typeof createClient>;

describe('POST /api/auth/password-reset', () => {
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

  it('requests a recovery email that returns to the password form', async () => {
    const resetPasswordForEmail = jest.fn().mockResolvedValue({ error: null });
    mockCreateClient.mockReturnValue({ auth: { resetPasswordForEmail } } as never);
    const response = await POST(new Request('https://preview.example/api/auth/password-reset', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: 'person@example.com' }),
    }));
    expect(response.status).toBe(200);
    expect(resetPasswordForEmail).toHaveBeenCalledWith('person@example.com', { redirectTo: 'https://preview.example/auth/recovery' });
    await expect(response.json()).resolves.toMatchObject({ message: expect.stringMatching(/check your inbox and spam/i) });
  });
});
