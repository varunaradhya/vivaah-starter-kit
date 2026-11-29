import { POST as sendOtp } from '@/app/api/auth/otp/send/route';
import { POST as verifyOtp } from '@/app/api/auth/otp/verify/route';

const mockSignInWithOtp = jest.fn();
const mockVerifyOtp = jest.fn();

jest.mock('@supabase/supabase-js', () => ({
  createClient: jest.fn(() => ({ auth: { signInWithOtp: mockSignInWithOtp, verifyOtp: mockVerifyOtp } })),
}));

describe('phone OTP routes', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://test.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'test-public-key';
  });

  it('rejects phone numbers without an international country code', async () => {
    const response = await sendOtp(new Request('http://localhost/api/auth/otp/send', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ phone: '9876543210', mode: 'signup' }),
    }));
    expect(response.status).toBe(400);
    expect(mockSignInWithOtp).not.toHaveBeenCalled();
  });

  it('requests an OTP with account creation enabled for signup', async () => {
    mockSignInWithOtp.mockResolvedValue({ error: null });
    const response = await sendOtp(new Request('http://localhost/api/auth/otp/send', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ phone: '+919876543210', mode: 'signup' }),
    }));
    expect(response.status).toBe(200);
    expect(mockSignInWithOtp).toHaveBeenCalledWith({ phone: '+919876543210', options: { shouldCreateUser: true } });
  });

  it('explains when Supabase phone OTP is disabled', async () => {
    mockSignInWithOtp.mockResolvedValue({ error: { code: 'otp_disabled', message: 'OTP disabled' } });
    const response = await sendOtp(new Request('http://localhost/api/auth/otp/send', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ phone: '+919876543210', mode: 'login' }),
    }));
    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toEqual({
      message: 'Phone OTP is disabled in Supabase. Enable the Phone provider and configure SMS under Authentication → Sign In / Providers.',
    });
  });

  it('sets the app session cookies after the SMS code is verified', async () => {
    mockVerifyOtp.mockResolvedValue({
      data: { session: { access_token: 'access-token', refresh_token: 'refresh-token', expires_in: 1800 } },
      error: null,
    });
    const response = await verifyOtp(new Request('https://example.vercel.app/api/auth/otp/verify', {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ phone: '+919876543210', token: '123456' }),
    }));
    expect(response.status).toBe(200);
    expect(mockVerifyOtp).toHaveBeenCalledWith({ phone: '+919876543210', token: '123456', type: 'sms' });
    expect(response.headers.get('set-cookie')).toContain('sb-access-token=access-token');
    expect(response.headers.get('set-cookie')).toContain('sb-refresh-token=refresh-token');
  });
});
