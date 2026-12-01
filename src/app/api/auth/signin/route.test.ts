import { POST } from './route';
import { createClient } from '@supabase/supabase-js';

jest.mock('@supabase/supabase-js', () => ({ createClient: jest.fn() }));

const mockCreateClient = createClient as jest.MockedFunction<typeof createClient>;
const previousUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const previousKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function request(body: unknown) {
  return new Request('https://vivaah.test/api/auth/signin', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

function mockAuthResult(result: { data: unknown; error: unknown }) {
  mockCreateClient.mockReturnValue({
    auth: { signInWithPassword: jest.fn().mockResolvedValue(result) },
  } as never);
}

describe('POST /api/auth/signin', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-anon-key';
  });

  afterAll(() => {
    if (previousUrl === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    else process.env.NEXT_PUBLIC_SUPABASE_URL = previousUrl;
    if (previousKey === undefined) delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    else process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = previousKey;
  });

  it('sets secure access and refresh cookies for a valid email/password session', async () => {
    mockAuthResult({ data: { session: { access_token: 'access', refresh_token: 'refresh', expires_in: 3600 } }, error: null });
    const response = await POST(request({ email: '  person@example.com ', password: 'correct-horse' }));
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    const cookies = response.headers.get('set-cookie') ?? '';
    expect(cookies).toContain('sb-access-token=access');
    expect(cookies).toContain('sb-refresh-token=refresh');
    expect(cookies).toContain('HttpOnly');
    expect(cookies).toContain('Secure');
    expect(mockCreateClient).toHaveBeenCalledWith('https://example.supabase.co', 'test-anon-key', expect.objectContaining({
      auth: expect.objectContaining({ persistSession: false }),
    }));
  });

  it('returns a clear message instead of a successful response with no session', async () => {
    mockAuthResult({ data: { session: null }, error: { code: 'email_not_confirmed' } });
    const response = await POST(request({ email: 'person@example.com', password: 'correct-horse' }));
    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toMatchObject({ message: expect.stringMatching(/confirm your email/i) });
  });

  it('guides OTP-only users to email/password registration for failed credentials', async () => {
    mockAuthResult({ data: { session: null }, error: { code: 'invalid_credentials', status: 400 } });
    const response = await POST(request({ email: 'person@example.com', password: 'wrong-password' }));
    expect(response.status).toBe(401);
    await expect(response.json()).resolves.toMatchObject({ message: expect.stringMatching(/previously used mobile OTP/i) });
  });

  it('rejects malformed credentials before calling Supabase', async () => {
    const response = await POST(request({ email: 'not-an-email', password: '' }));
    expect(response.status).toBe(400);
    expect(mockCreateClient).not.toHaveBeenCalled();
  });
});
