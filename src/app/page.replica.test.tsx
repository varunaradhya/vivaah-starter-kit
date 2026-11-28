/** @jest-environment jsdom */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Home from './page';
import DemoPreviewPage from './demo-preview/page';

describe('GetShaadiLink homepage interactions', () => {
  it('updates the language, hero theme, and live creator preview', () => {
    render(<Home />);
    const languageExamples: [string, RegExp][] = [
      ['Kannada', /ನಿಮ್ಮ ಅತಿಥಿಗಳೊಂದಿಗೆ/], ['Hindi', /अपने मेहमानों के साथ साझा/],
      ['Tamil', /உங்கள் விருந்தினர்களுடன்/], ['Telugu', /మీ అతిథులతో/],
      ['Malayalam', /നിങ്ങളുടെ അതിഥികളുമായി/], ['English', /Make a premium mobile-friendly wedding website/],
    ];
    for (const [name, expectedText] of languageExamples) {
      fireEvent.click(screen.getByRole('button', { name }));
      expect(screen.getByRole('button', { name })).toHaveClass('selected');
      expect(screen.getByText(expectedText)).toBeInTheDocument();
    }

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
  it.each(['jaipur', 'diya', 'lotus', 'elephant', 'thread', 'garland'] as const)('loads the %s cover and its own opening motif', async (theme) => {
    window.history.replaceState({}, '', `/demo-preview?theme=${theme}`);
    const { container, unmount } = render(<DemoPreviewPage />);
    const page = container.querySelector('.demo-page');
    expect(page).toHaveAttribute('data-theme', theme);
    expect(page?.querySelector(`.ceremony-${theme}`)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /OPEN PALACE DOORS/ }));
    await waitFor(() => expect(page?.querySelectorAll(`.petals-${theme} i`)).toHaveLength(22));
    unmount();
    window.history.replaceState({}, '', '/');
  });

  it('opens the invitation, advances the gallery, and adds a blessing locally', async () => {
    window.history.replaceState({}, '', '/');
    render(<DemoPreviewPage />);
    fireEvent.click(screen.getByRole('button', { name: /OPEN PALACE DOORS/ }));
    await waitFor(() => expect(screen.getByRole('heading', { name: /Aditi WEDS Karan/ })).toBeInTheDocument(), { timeout: 3000 });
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

  it('exposes the original card chime and working share actions', () => {
    render(<DemoPreviewPage />);
    fireEvent.click(screen.getByRole('button', { name: 'Play original card chime' }));
    expect(screen.getByRole('button', { name: /original card chime|Card chime playing/ })).toBeEnabled();
    expect(screen.getByRole('link', { name: 'WHATSAPP INVITE' })).toHaveAttribute('href', expect.stringContaining('wa.me'));
    expect(screen.getByRole('button', { name: 'COPY LINK' })).toBeEnabled();
    expect(screen.getByRole('link', { name: /Close Preview/ })).toHaveAttribute('href', '/');
  });

  it('plays the reference card chime through the browser audio output', async () => {
    const original = Object.getOwnPropertyDescriptor(window, 'AudioContext');
    const destination = {};
    const makeGain = () => ({
      gain: { value: 1, setValueAtTime: jest.fn(), exponentialRampToValueAtTime: jest.fn() },
      connect: jest.fn(() => destination),
      disconnect: jest.fn(),
    });
    const makeOscillator = () => ({
      type: 'sine',
      frequency: { value: 0, setValueAtTime: jest.fn(), linearRampToValueAtTime: jest.fn() },
      detune: { value: 0 },
      connect: jest.fn((target: unknown) => target),
      start: jest.fn(),
      stop: jest.fn(),
      disconnect: jest.fn(),
      onended: null as (() => void) | null,
    });
    const oscillators: ReturnType<typeof makeOscillator>[] = [];
    const audio = {
      currentTime: 2,
      destination,
      resume: jest.fn().mockResolvedValue(undefined),
      close: jest.fn().mockResolvedValue(undefined),
      createGain: jest.fn(makeGain),
      createOscillator: jest.fn(() => { const oscillator = makeOscillator(); oscillators.push(oscillator); return oscillator; }),
    };
    class FakeAudioContext { constructor() { return audio as unknown as FakeAudioContext; } }
    Object.defineProperty(window, 'AudioContext', { configurable: true, writable: true, value: FakeAudioContext });

    render(<DemoPreviewPage />);
    fireEvent.click(screen.getByRole('button', { name: 'Play original card chime' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Card chime playing' })).toHaveAttribute('aria-pressed', 'true'));
    expect(audio.resume).toHaveBeenCalled();
    expect(oscillators).toHaveLength(2);
    expect(oscillators.some((oscillator) => oscillator.start.mock.calls.length > 0)).toBe(true);

    if (original) Object.defineProperty(window, 'AudioContext', original);
    else delete (window as Window & { AudioContext?: typeof AudioContext }).AudioContext;
  });
});
