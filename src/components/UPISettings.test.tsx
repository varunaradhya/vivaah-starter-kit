/** @jest-environment jsdom */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import UPISettings from '@/components/UPISettings';

describe('UPISettings', () => {
  it('saves the UPI ID for its invitation', async () => {
    const fetchMock = jest.fn().mockResolvedValue({ ok: true });
    global.fetch = fetchMock as unknown as typeof fetch;
    render(<UPISettings invitationId="invite-1" />);
    fireEvent.change(screen.getByPlaceholderText('e.g., yourname@upi'), { target: { value: 'couple@upi' } });
    fireEvent.click(screen.getByRole('button', { name: /save upi id/i }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledWith('/api/invitations', expect.objectContaining({
      method: 'PUT',
      body: JSON.stringify({ id: 'invite-1', updates: { upiId: 'couple@upi' } }),
    })));
    delete (global as { fetch?: typeof fetch }).fetch;
  });
});
