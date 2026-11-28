/** @jest-environment jsdom */
import { fireEvent, render, screen } from '@testing-library/react';
import Home from './page';

describe('GetShaadiLink landing interactions', () => {
  it('changes language and synchronizes the selected invitation theme', () => {
    render(<Home />);

    fireEvent.click(screen.getByRole('button', { name: 'ಕನ್ನಡ' }));
    expect(screen.getByRole('button', { name: 'ಕನ್ನಡ' })).toHaveClass('selected');

    fireEvent.click(document.querySelector('.ref-theme-tags button') as HTMLButtonElement);
    expect(document.querySelector('.ref-phone')).toHaveClass('theme-jaipur');
    expect(document.querySelector('.ref-live-card')).toHaveClass('theme-elephant');
    expect(screen.getByText('Royal Palace')).toBeInTheDocument();
  });

  it('updates the live preview and moves through the creator steps', () => {
    render(<Home />);

    fireEvent.change(screen.getByLabelText("BRIDE'S FIRST NAME *"), { target: { value: 'Test Bride' } });
    fireEvent.change(screen.getByLabelText("GROOM'S FIRST NAME *"), { target: { value: 'Test Groom' } });
    expect(document.querySelector('.ref-live-card-copy')?.textContent).toContain('Test Bride');
    expect(document.querySelector('.ref-live-card-copy')?.textContent).toContain('Test Groom');

    fireEvent.click(screen.getByRole('button', { name: /2 TIMELINE/ }));
    fireEvent.change(screen.getByLabelText('FUNCTION 1'), { target: { value: 'Mehendi' } });
    expect(document.querySelector('.ref-live-card-details')?.textContent).toContain('Mehendi');
    fireEvent.click(screen.getByRole('button', { name: /ADD ANOTHER FUNCTION/ }));
    expect(screen.getByLabelText('FUNCTION 4')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /3 LOVE STORY/ }));
    fireEvent.change(screen.getByLabelText('TELL US HOW YOUR STORY BEGAN'), { target: { value: 'We met at college.' } });
    expect(screen.getByLabelText('TELL US HOW YOUR STORY BEGAN')).toHaveValue('We met at college.');
  });

  it('opens the sample card, advances reviews, and expands FAQ answers', () => {
    render(<Home />);

    fireEvent.click(screen.getAllByRole('button', { name: /SEE LIVE SAMPLE CARD/ })[0]);
    expect(screen.getByText(/Here's how your live card will look/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Next review' }));
    expect(document.querySelector('.ref-review-track')).toHaveStyle({ transform: 'translateX(-292px)' });

    const faq = screen.getByText('What does the ₹999 payment include?').closest('details');
    expect(faq).not.toHaveAttribute('open');
    fireEvent.click(screen.getByText('What does the ₹999 payment include?'));
    expect(faq).toHaveAttribute('open');
  });
});
