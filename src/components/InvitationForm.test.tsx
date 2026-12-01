/** @jest-environment jsdom */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import InvitationForm from './InvitationForm';
import { useUser } from '@/hooks/useUser';

jest.mock('@/hooks/useUser', () => ({ useUser: jest.fn() }));
jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn() }) }));
jest.mock('@/components/TimelineEditor', () => () => null);
jest.mock('@/components/ParentsInfo', () => () => null);
jest.mock('@/components/PhotoUpload', () => () => null);
jest.mock('@/components/GalleryUploader', () => () => null);
jest.mock('@/components/MusicPicker', () => () => null);
jest.mock('@/components/UPISettings', () => () => null);

const mockUseUser = useUser as jest.MockedFunction<typeof useUser>;
const originalFetch = global.fetch;

describe('invitation editor', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseUser.mockReturnValue({ user: { id: 'owner-1' } as never, loading: false });
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ invitations: [{
        id: 'invite-1', slug: 'meera-aarav', status: 'draft', template: 'elephant',
        bride_name: 'Meera', groom_name: 'Aarav', event_date: '2027-02-12', location: 'Bengaluru', timeline: [],
      }] }),
    }) as typeof fetch;
  });

  afterAll(() => { global.fetch = originalFetch; });

  it('loads saved details, exposes all six themes, Home, preview, and publish actions', async () => {
    render(<InvitationForm initialInvitationId="invite-1" />);

    await waitFor(() => expect(screen.getByLabelText("Bride's name")).toHaveValue('Meera'));
    expect(screen.getByLabelText("Groom's name")).toHaveValue('Aarav');
    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/');
    expect(screen.getAllByRole('link', { name: /preview/i })).toHaveLength(2);
    expect(screen.getAllByRole('button', { name: /publish & pay/i })).toHaveLength(2);
    for (const theme of ['Jaipur Palace Arch', 'Midnight Diya', 'Lotus Mandala', 'Royal Elephant', 'Mangal Sutra Thread', 'Floral Garland']) {
      expect(screen.getByRole('radio', { name: new RegExp(theme, 'i') })).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole('radio', { name: /Lotus Mandala/i }));
    expect(screen.getByRole('radio', { name: /Lotus Mandala/i })).toHaveAttribute('aria-checked', 'true');
    expect(screen.getByText('LIVE PREVIEW · Lotus Mandala')).toBeInTheDocument();
  });
});
