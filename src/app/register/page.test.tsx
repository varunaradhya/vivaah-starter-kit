/** @jest-environment jsdom */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import RegisterPage from './page';

const mockReplace = jest.fn();
const mockRefresh = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn(), replace: mockReplace, refresh: mockRefresh }) }));

function response(body: unknown, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response;
}

describe('registration through phone OTP', () => {
  const originalFetch = global.fetch;
  beforeEach(() => {
    jest.clearAllMocks();
    sessionStorage.clear();
    window.history.replaceState({}, '', '/register?intent=save');
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
    window.history.replaceState({}, '', '/');
  });

  it('sends a code, verifies it, saves the pending invitation, and opens the dashboard', async () => {
    sessionStorage.setItem('vivaah-pending-invitation', JSON.stringify({
      bride: 'Nisha Rao', groom: 'Arjun Das', date: '2027-02-12', city: 'Mysuru', theme: 'elephant', language: 'Hindi',
    }));
    const fetchMock = jest.fn()
      .mockResolvedValueOnce(response({ message: 'SMS sent' }))
      .mockResolvedValueOnce(response({ message: 'OK' }))
      .mockResolvedValueOnce(response({ invitation: { id: 'invite-1' } }, 201));
    global.fetch = fetchMock;
    render(<RegisterPage />);

    fireEvent.change(screen.getByLabelText('Mobile number'), { target: { value: '+919876543210' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send verification code' }));
    await screen.findByText(/Enter the 6-digit code sent to/);
    fireEvent.change(screen.getByLabelText('Verification code'), { target: { value: '123456' } });
    fireEvent.click(screen.getByRole('button', { name: 'Verify code & create account' }));

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/dashboard'));
    expect(mockRefresh).toHaveBeenCalled();
    expect(fetchMock).toHaveBeenNthCalledWith(3, '/api/invitations', expect.objectContaining({
      method: 'POST',
      body: expect.stringContaining('Nisha Rao'),
    }));
    expect(sessionStorage.getItem('vivaah-pending-invitation')).toBeNull();
  });
});
