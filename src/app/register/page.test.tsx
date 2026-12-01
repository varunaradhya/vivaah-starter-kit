/** @jest-environment jsdom */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import RegisterPage from './page';

const mockReplace = jest.fn();
const mockRefresh = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push: jest.fn(), replace: mockReplace, refresh: mockRefresh }) }));

function response(body: unknown, status = 200) {
  return { ok: status >= 200 && status < 300, status, json: async () => body } as Response;
}

describe('email and password registration', () => {
  const originalFetch = global.fetch;
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
    window.history.replaceState({}, '', '/register?intent=save');
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.restoreAllMocks();
    window.history.replaceState({}, '', '/');
  });

  it('creates an account, saves the local draft, and opens the dashboard', async () => {
    localStorage.setItem('vivaah-pending-invitation', JSON.stringify({
      bride: 'Nisha Rao', groom: 'Arjun Das', date: '2027-02-12', city: 'Mysuru', theme: 'elephant', language: 'Hindi',
    }));
    const fetchMock = jest.fn()
      .mockResolvedValueOnce(response({ hasSession: true }))
      .mockResolvedValueOnce(response({ invitation: { id: 'invite-1' } }, 201));
    global.fetch = fetchMock;
    render(<RegisterPage />);

    expect(screen.queryByLabelText(/mobile number|verification code/i)).not.toBeInTheDocument();
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'nisha@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wedding-pass-123' } });
    fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'wedding-pass-123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }));

    await waitFor(() => expect(mockReplace).toHaveBeenCalledWith('/dashboard'));
    expect(fetchMock).toHaveBeenNthCalledWith(1, '/api/auth/signup', expect.objectContaining({
      method: 'POST', body: JSON.stringify({ email: 'nisha@example.com', password: 'wedding-pass-123' }),
    }));
    expect(fetchMock).toHaveBeenNthCalledWith(2, '/api/invitations', expect.objectContaining({ method: 'POST', body: expect.stringContaining('Nisha Rao') }));
    expect(localStorage.getItem('vivaah-pending-invitation')).toBeNull();
    expect(mockRefresh).toHaveBeenCalled();
  });

  it('keeps the draft and tells a new user to confirm their email', async () => {
    localStorage.setItem('vivaah-pending-invitation', JSON.stringify({ bride: 'Nisha Rao' }));
    global.fetch = jest.fn().mockResolvedValue(response({ hasSession: false, message: 'Check your email to confirm your account.' }));
    render(<RegisterPage />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'nisha@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wedding-pass-123' } });
    fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: 'wedding-pass-123' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
    expect(await screen.findByRole('status')).toHaveTextContent(/confirm your account/i);
    expect(localStorage.getItem('vivaah-pending-invitation')).toContain('Nisha Rao');
    expect(mockReplace).not.toHaveBeenCalled();
  });
});
