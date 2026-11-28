/** @jest-environment jsdom */
import { fireEvent, render, screen } from '@testing-library/react';
import Home from './page';
import DemoPreviewPage from './demo-preview/page';

describe('GetShaadiLink homepage interactions', () => {
  it('updates the language, hero theme, and live creator preview', () => {
    render(<Home />);
    fireEvent.click(screen.getByRole('button', { name: 'ಕನ್ನಡ' }));
    expect(screen.getByRole('button', { name: 'ಕನ್ನಡ' })).toHaveClass('selected');

    fireEvent.click(document.querySelector('.ref-theme-tags button') as HTMLButtonElement);
    expect(document.querySelector('.ref-phone')).toHaveClass('theme-jaipur');
    expect(document.querySelector('.ref-live-card')).toHaveClass('theme-elephant');

    fireEvent.change(screen.getByLabelText("BRIDE'S FIRST NAME *"), { target: { value: 'Test Bride' } });
    fireEvent.change(screen.getByLabelText("GROOM'S FIRST NAME *"), { target: { value: 'Test Groom' } });
    expect(document.querySelector('.ref-live-card-copy')?.textContent).toContain('Test Bride');
    expect(document.querySelector('.ref-live-card-copy')?.textContent).toContain('Test Groom');
  });

  it('supports builder tabs, timeline add/remove, and card demo links', () => {
    render(<Home />);
    expect(screen.getByRole('link', { name: /WATCH INTERACTIVE DEMO/ })).toHaveAttribute('href', '/demo-preview');
    expect(screen.getAllByRole('link', { name: /SEE LIVE SAMPLE CARD/ })[0]).toHaveAttribute('href', '/demo-preview');
    expect(screen.getAllByRole('link', { name: /Watch demo/ })[0]).toHaveAttribute('href', '/demo-preview?theme=jaipur');

    fireEvent.click(screen.getByRole('button', { name: /2 TIMELINE/ }));
    fireEvent.change(screen.getByLabelText('FUNCTION 1'), { target: { value: 'Mehendi' } });
    expect(document.querySelector('.ref-live-card-details')?.textContent).toContain('Mehendi');
    fireEvent.click(screen.getByRole('button', { name: /ADD ANOTHER FUNCTION/ }));
    expect(screen.getByLabelText('FUNCTION 4')).toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: /Remove function/ })[0]);
    expect(screen.queryByLabelText('FUNCTION 4')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /3 LOVE STORY/ }));
    fireEvent.change(screen.getByLabelText('TELL US HOW YOUR STORY BEGAN'), { target: { value: 'We met at college.' } });
    expect(screen.getByLabelText('TELL US HOW YOUR STORY BEGAN')).toHaveValue('We met at college.');
  });

  it('advances the reviews and expands FAQ answers', () => {
    render(<Home />);
    fireEvent.click(screen.getByRole('button', { name: 'Next review' }));
    expect(document.querySelector('.ref-review-track')).toHaveStyle({ transform: 'translateX(-292px)' });
    const faq = screen.getByText('What does the ₹999 payment include?').closest('details');
    fireEvent.click(screen.getByText('What does the ₹999 payment include?'));
    expect(faq).toHaveAttribute('open');
  });
});

describe('interactive invitation preview', () => {
  it('opens the invitation, advances the gallery, and adds a blessing locally', () => {
    render(<DemoPreviewPage />);
    fireEvent.click(screen.getByRole('button', { name: /ENTER CELEBRATION/ }));
    expect(screen.getByRole('heading', { name: /Aditi WEDS Karan/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Mehendi Ceremony' })).toBeInTheDocument();

    const firstSlide = screen.getByAltText('Couple Moment 1');
    fireEvent.click(screen.getByRole('button', { name: 'Next slide' }));
    expect(screen.queryByAltText('Couple Moment 1')).not.toBeInTheDocument();
    expect(screen.getByAltText('Couple Moment 2')).toBeInTheDocument();
    expect(firstSlide).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('YOUR NAME'), { target: { value: 'Test Guest' } });
    fireEvent.change(screen.getByLabelText('YOUR BLESSING MESSAGE'), { target: { value: 'Wishing you a joyful life together.' } });
    fireEvent.click(screen.getByRole('button', { name: /SUBMIT BLESSING TO WALL/ }));
    expect(screen.getByText('Test Guest')).toBeInTheDocument();
    expect(screen.getByText('Wishing you a joyful life together.')).toBeInTheDocument();
  });

  it('toggles music state and exposes working share actions', () => {
    render(<DemoPreviewPage />);
    fireEvent.click(screen.getByRole('button', { name: 'Play classical background music' }));
    expect(screen.getByRole('button', { name: 'Pause music' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('link', { name: 'WHATSAPP INVITE' })).toHaveAttribute('href', expect.stringContaining('wa.me'));
    expect(screen.getByRole('button', { name: 'COPY LINK' })).toBeEnabled();
    expect(screen.getByRole('link', { name: /Close Preview/ })).toHaveAttribute('href', '/');
  });
});
