/** @jest-environment jsdom */
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Home from './page';
import DemoPreviewPage from './demo-preview/page';

const mockPush = jest.fn();
jest.mock('next/navigation', () => ({ useRouter: () => ({ push: mockPush, replace: jest.fn(), refresh: jest.fn() }) }));

afterEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/');
  jest.restoreAllMocks();
});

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

  it('opens a personalized preview without asking the visitor to sign in', () => {
    render(<Home />);
    fireEvent.change(screen.getByLabelText("BRIDE'S FIRST NAME *"), { target: { value: 'Nisha Rao' } });
    fireEvent.change(screen.getByLabelText("GROOM'S FIRST NAME *"), { target: { value: 'Arjun Das' } });
    fireEvent.click(screen.getByText(/FAMILY DETAILS & LANGUAGE SCRIPT/));
    fireEvent.change(screen.getByLabelText("BRIDE'S PARENTS"), { target: { value: 'Meera and Rajesh Rao' } });
    fireEvent.change(screen.getByLabelText('LANGUAGE SCRIPT'), { target: { value: 'Hindi' } });
    fireEvent.click(screen.getByRole('button', { name: /3 LOVE STORY/ }));
    fireEvent.change(screen.getByLabelText('TELL US HOW YOUR STORY BEGAN'), { target: { value: 'We met at university.' } });
    fireEvent.click(screen.getByRole('button', { name: 'PREVIEW YOUR INVITATION' }));
    expect(mockPush).toHaveBeenCalledWith('/demo-preview?custom=1');
    expect(JSON.parse(localStorage.getItem('vivaah-pending-invitation') || '{}')).toMatchObject({ bride: 'Nisha Rao', groom: 'Arjun Das', language: 'Hindi', brideParents: 'Meera and Rajesh Rao', story: 'We met at university.' });
  });

  it('advances the reviews and expands FAQ answers', () => {
    render(<Home />);
    fireEvent.click(screen.getByRole('button', { name: 'Next review' }));
    expect(document.querySelector('.ref-review-track')).toHaveStyle({ transform: 'translateX(-292px)' });
    const faq = screen.getByText('What does the ₹499 payment include?').closest('details');
    fireEvent.click(screen.getByText('What does the ₹499 payment include?'));
    expect(faq).toHaveAttribute('open');
  });
});

describe('interactive invitation preview', () => {
  const themeTracks = {
    jaipur: '/audio/theme-music/main_shayar_to_nahin.mp3',
    diya: '/audio/theme-music/janam_janam_ka_saath_hai.mp3',
    lotus: '/audio/theme-music/gaata_rahe_mera_dil.mp3',
    elephant: '/audio/theme-music/pal_pal_dil_ke_paas.mp3',
    thread: '/audio/theme-music/ek_pyar_ka_nagma_hai.mp3',
    garland: '/audio/theme-music/aaja_sanam_madhur_chandni.mp3',
  } as const;

  it.each(['jaipur', 'diya', 'lotus', 'elephant', 'thread', 'garland'] as const)('loads the %s cover, falling petals, and its own opening motif', (theme) => {
    window.history.replaceState({}, '', `/demo-preview?theme=${theme}`);
    const { container, unmount } = render(<DemoPreviewPage />);
    const page = container.querySelector('.demo-page');
    expect(page).toHaveAttribute('data-theme', theme);
    expect(page?.querySelector(`.ceremony-${theme}`)).toBeInTheDocument();
    expect(page?.querySelectorAll(`.petals-${theme} i`)).toHaveLength(24);
    expect(container.querySelector('audio')).toHaveAttribute('src', themeTracks[theme]);
    unmount();
    window.history.replaceState({}, '', '/');
  });

  it('opens the invitation, advances the gallery, and adds a blessing locally', async () => {
    window.history.replaceState({}, '', '/');
    const play = jest.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const { container } = render(<DemoPreviewPage />);
    fireEvent.click(screen.getByRole('button', { name: /ENTER THE CELEBRATION/ }));
    expect(container.querySelector('.demo-page')).toHaveClass('demo-opening');
    expect(container.querySelector('.demo-page')).not.toHaveClass('demo-entered');
    await waitFor(() => expect(screen.getByRole('heading', { name: /Aditi WEDS Karan/ })).toBeInTheDocument(), { timeout: 3000 });
    expect(play).toHaveBeenCalled();
    expect(screen.getByRole('heading', { name: /Aditi WEDS Karan/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Mehendi Ceremony' })).toBeInTheDocument();

    const firstSlide = screen.getByAltText('OUR GALLERY 1');
    fireEvent.click(screen.getByRole('button', { name: 'Next photo' }));
    expect(screen.queryByAltText('OUR GALLERY 1')).not.toBeInTheDocument();
    expect(screen.getByAltText('OUR GALLERY 2')).toBeInTheDocument();
    expect(firstSlide).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('YOUR NAME'), { target: { value: 'Test Guest' } });
    fireEvent.change(screen.getByLabelText('YOUR BLESSING MESSAGE'), { target: { value: 'Wishing you a joyful life together.' } });
    fireEvent.click(screen.getByRole('button', { name: /SUBMIT BLESSING TO WALL/ }));
    expect(screen.getByText('Test Guest')).toBeInTheDocument();
    expect(screen.getByText('Wishing you a joyful life together.')).toBeInTheDocument();
    jest.restoreAllMocks();
  });

  it('uses the saved couple, family, story, and language in the custom preview', async () => {
    jest.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    localStorage.setItem('vivaah-pending-invitation', JSON.stringify({
      bride: 'Nisha Rao', groom: 'Arjun Das', date: '2027-02-12', city: 'Mysuru', venue: 'Heritage Hall',
      language: 'Hindi', brideParents: 'Meera and Rajesh Rao', groomParents: 'Lata and Prakash Das',
      greeting: 'Together with our families', story: 'We met at university.', timeline: ['Haldi', 'Wedding Ceremony'], theme: 'elephant',
    }));
    window.history.replaceState({}, '', '/demo-preview?custom=1');
    render(<DemoPreviewPage />);
    expect(await screen.findByText(/मुफ़्त लाइव प्रीव्यू — लॉगिन ज़रूरी नहीं/)).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Nisha Rao' })).toBeInTheDocument());
    expect(screen.getByText(/आप आमंत्रित हैं/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /उत्सव में प्रवेश करें/ }));
    await waitFor(() => expect(screen.getByText('Meera and Rajesh Rao')).toBeInTheDocument(), { timeout:3000 });
    expect(screen.getByText('Lata and Prakash Das')).toBeInTheDocument();
    expect(screen.getByText(/We met at university\./)).toBeInTheDocument();
    expect(screen.getByText('हमारे कार्यक्रम')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'हल्दी' })).toBeInTheDocument();
    expect(screen.getAllByText(/Heritage Hall/).length).toBeGreaterThan(0);
    localStorage.removeItem('vivaah-pending-invitation');
    window.history.replaceState({}, '', '/');
    jest.restoreAllMocks();
  });

  it('plays the selected theme song and supports pausing and sharing', async () => {
    const play = jest.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    const pause = jest.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
    render(<DemoPreviewPage />);
    const audio = document.querySelector('audio');
    expect(audio?.getAttribute('src')).toBe(themeTracks.elephant);
    fireEvent.click(screen.getByRole('button', { name: 'Play wedding music' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Pause wedding music' })).toHaveAttribute('aria-pressed', 'true'));
    expect(play).toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Pause wedding music' }));
    expect(pause).toHaveBeenCalled();
    expect(screen.getByRole('link', { name: 'WHATSAPP INVITE' })).toHaveAttribute('href', expect.stringContaining('wa.me'));
    expect(screen.getByRole('button', { name: 'COPY LINK' })).toBeEnabled();
    expect(screen.getByRole('link', { name: /Close Preview/ })).toHaveAttribute('href', '/');
    jest.restoreAllMocks();
  });
});
