import InvitationPage, { generateMetadata } from './page';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

jest.mock('next/headers', () => ({ cookies: jest.fn() }));
jest.mock('next/navigation', () => ({ notFound: jest.fn(() => { throw new Error('NEXT_NOT_FOUND'); }) }));
jest.mock('@/lib/supabase', () => ({ supabase: { auth: { getUser: jest.fn() } } }));
jest.mock('@/lib/supabaseAdmin', () => ({ supabaseAdmin: { from: jest.fn() } }));

const mockCookies = cookies as jest.MockedFunction<typeof cookies>;
const mockNotFound = notFound as jest.MockedFunction<typeof notFound>;
const mockGetUser = supabase.auth.getUser as jest.Mock;
const mockFrom = supabaseAdmin.from as jest.Mock;

function setInvitation(status: string) {
  const maybeSingle = jest.fn().mockResolvedValue({
    data: {
      id: 'invite-1', slug: 'aarav-meera', status, user_id: 'owner-1',
      bride_name: 'Meera', groom_name: 'Aarav', event_date: '2027-02-12',
      location: 'Bengaluru', template: 'elephant', parents_info: null,
      timeline: [], gallery: [], cover_photo_url: null, music_url: null, upi_id: null,
    },
  });
  const eq = jest.fn().mockReturnValue({ maybeSingle });
  const select = jest.fn().mockReturnValue({ eq });
  mockFrom.mockReturnValue({ select });
}

describe('public invitation access', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCookies.mockResolvedValue({ get: jest.fn().mockReturnValue(undefined) } as never);
  });

  it('does not reveal a draft invitation to a guest with its slug', async () => {
    setInvitation('draft');

    await expect(InvitationPage({
      params: Promise.resolve({ slug: 'aarav-meera' }),
      searchParams: Promise.resolve({}),
    })).rejects.toThrow('NEXT_NOT_FOUND');

    expect(mockNotFound).toHaveBeenCalledTimes(1);
    expect(mockGetUser).not.toHaveBeenCalled();
  });

  it('keeps private draft names out of metadata when a guest guesses the link', async () => {
    setInvitation('draft');

    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: 'aarav-meera' }),
      searchParams: Promise.resolve({}),
    });

    expect(metadata.title).toBe('Invitation unavailable');
    expect(JSON.stringify(metadata)).not.toContain('Meera');
    expect(JSON.stringify(metadata)).not.toContain('Aarav');
  });

  it('serves the invitation to guests only after its status is paid or published', async () => {
    setInvitation('paid');

    const page = await InvitationPage({
      params: Promise.resolve({ slug: 'aarav-meera' }),
      searchParams: Promise.resolve({}),
    });

    expect(page.props.initialInvitation).toMatchObject({ status: 'paid', template: 'elephant' });
    expect(page.props.publishHref).toBeUndefined();
    expect(mockNotFound).not.toHaveBeenCalled();
  });

  it('allows the owner to preview a draft and exposes publish only to that owner', async () => {
    setInvitation('draft');
    mockCookies.mockResolvedValue({ get: jest.fn().mockReturnValue({ value: 'owner-token' }) } as never);
    mockGetUser.mockResolvedValue({ data: { user: { id: 'owner-1' } }, error: null });

    const page = await InvitationPage({
      params: Promise.resolve({ slug: 'aarav-meera' }),
      searchParams: Promise.resolve({ from: 'edit' }),
    });

    expect(page.props.publishHref).toBe('/publish?invitationId=invite-1');
    expect(page.props.closeHref).toBe('/create?edit=invite-1');
  });
});
