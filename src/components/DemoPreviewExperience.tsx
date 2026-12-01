'use client';

import Link from 'next/link';
import { CSSProperties, FormEvent, PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import InvitationThemeScene from '@/components/InvitationThemeScene';
import { getThemeExperienceCopy } from '@/lib/invitationThemeExperience';

const themeArtwork: Record<ThemeId, string> = {
  jaipur: '/themes/original/mandap.jpg',
  diya: '/themes/original/couple_realistic.jpeg',
  lotus: '/themes/original/flowers.jpg',
  elephant: '/themes/original/royal-elephant.svg',
  thread: '/themes/original/couple2.jpg',
  garland: '/themes/original/flowers.jpg',
};
const photos = [
  '/themes/original/couple_realistic.jpeg',
  '/themes/original/couple1.jpg',
  '/themes/original/couple2.jpg',
  '/themes/original/mandap.jpg',
  '/themes/original/flowers.jpg',
];
const themeMusic: Record<ThemeId, string> = {
  jaipur: '/audio/theme-music/main_shayar_to_nahin.mp3',
  diya: '/audio/theme-music/janam_janam_ka_saath_hai.mp3',
  lotus: '/audio/theme-music/aaja_sanam_madhur_chandni.mp3',
  elephant: '/audio/theme-music/gaata_rahe_mera_dil.mp3',
  thread: '/audio/theme-music/ek_pyar_ka_nagma_hai.mp3',
  garland: '/audio/theme-music/pal_pal_dil_ke_paas.mp3',
};
type PreviewEvent = [string, string, string, string];
const events: PreviewEvent[] = [
  ['🌿', 'Mehendi Ceremony', 'Dec 11, 2026 · 02:00 PM', 'Henna artistry, botanical scent, and afternoon light.'],
  ['🌼', 'Haldi Ceremony', 'Dec 11, 2026 · 10:00 AM', 'Golden hues, saffron paste, and laughter in the morning air.'],
  ['🔔', 'Wedding Ceremony', 'Dec 12, 2026 · 06:30 PM', 'Sacred vows, sounds of Shehnai, and family blessings under the stars.'],
];
const eventTitleTranslations: Record<string, Record<string, string>> = {
  Hindi: { 'mehendi ceremony':'मेहंदी समारोह', 'haldi ceremony':'हल्दी समारोह', haldi:'हल्दी', 'sangeet night':'संगीत संध्या', sangeet:'संगीत', 'wedding ceremony':'विवाह समारोह', wedding:'विवाह', reception:'स्वागत समारोह' },
  Kannada: { 'mehendi ceremony':'ಮೆಹೆಂದಿ ಸಮಾರಂಭ', 'haldi ceremony':'ಹಲ್ದಿ ಸಮಾರಂಭ', haldi:'ಹಲ್ದಿ', 'sangeet night':'ಸಂಗೀತ ಸಂಜೆ', sangeet:'ಸಂಗೀತ', 'wedding ceremony':'ಮದುವೆ ಸಮಾರಂಭ', wedding:'ಮದುವೆ', reception:'ಸ್ವಾಗತ ಸಮಾರಂಭ' },
  Tamil: { 'mehendi ceremony':'மருதாணி விழா', 'haldi ceremony':'மஞ்சள் விழா', haldi:'மஞ்சள்', 'sangeet night':'சங்கீத் இரவு', sangeet:'சங்கீத்', 'wedding ceremony':'திருமண விழா', wedding:'திருமணம்', reception:'வரவேற்பு' },
  Telugu: { 'mehendi ceremony':'మెహందీ వేడుక', 'haldi ceremony':'హల్దీ వేడుక', haldi:'హల్దీ', 'sangeet night':'సంగీత్ వేడుక', sangeet:'సంగీత్', 'wedding ceremony':'వివాహ వేడుక', wedding:'వివాహం', reception:'స్వాగత వేడుక' },
  Malayalam: { 'mehendi ceremony':'മൈലാഞ്ചി ചടങ്ങ്', 'haldi ceremony':'മഞ്ഞൾ ചടങ്ങ്', haldi:'മഞ്ഞൾ', 'sangeet night':'സംഗീത് ചടങ്ങ്', sangeet:'സംഗീത്', 'wedding ceremony':'വിവാഹ ചടങ്ങ്', wedding:'വിവാഹം', reception:'സ്വാഗത ചടങ്ങ്' },
};
type ThemeId = 'jaipur' | 'diya' | 'lotus' | 'elephant' | 'thread' | 'garland';
type PreviewCopy = {
  invited:string; weds:string; days:string; hours:string; minutes:string; seconds:string;
  story:string; events:string; brideParents:string; groomParents:string; greeting:string;
  defaultGreeting:string; defaultStory:string; previewBadge:string; saveInvitation:string; closePreview:string;
  coverOpen:string; coverOpening:string; scrollExplore:string; addCalendar:string; meetCouple:string;
  royalUnion:string; canopy:string; romance:string; sacredMoment:string; madeForEachOther:string;
  popPhoto:string; gallery:string; venue:string; map:string; blessingsTitle:string; leaveBlessing:string;
  blessingIntro:string; yourName:string; yourMessage:string; publicNote:string; shagun:string;
  submitBlessing:string; blessingAdded:string; ledger:string; copyLink:string; linkCopied:string;
  whatsapp:string; bestWishes:string; footer:string; eventSamples:PreviewEvent[];
};
type DemoBlessing = {name:string;message:string;sampleIndex?:number};
const pendingBlessingCopy: Record<string, string> = {
  English: 'Thank you. Your blessing was sent to the couple for approval.',
  Hindi: 'धन्यवाद। आपकी शुभकामना स्वीकृति के लिए जोड़े को भेज दी गई है।',
  Kannada: 'ಧನ್ಯವಾದಗಳು. ನಿಮ್ಮ ಶುಭಾಶಯವನ್ನು ಅನುಮೋದನೆಗಾಗಿ ಜೋಡಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
  Tamil: 'நன்றி. உங்கள் வாழ்த்து ஒப்புதலுக்காக மணமக்களுக்கு அனுப்பப்பட்டது.',
  Telugu: 'ధన్యవాదాలు. మీ శుభాకాంక్ష జంట ఆమోదం కోసం పంపబడింది.',
  Malayalam: 'നന്ദി. നിങ്ങളുടെ ആശംസ അംഗീകാരത്തിനായി വധൂവരന്മാർക്ക് അയച്ചു.',
};
const upiPayCopy: Record<string, string> = {
  English: 'Continue with UPI',
  Hindi: 'UPI से भुगतान करें',
  Kannada: 'UPI ಮೂಲಕ ಪಾವತಿಸಿ',
  Tamil: 'UPI மூலம் செலுத்தவும்',
  Telugu: 'UPI ద్వారా చెల్లించండి',
  Malayalam: 'UPI വഴി പണമടയ്ക്കുക',
};
type DemoSample = { id: ThemeId; names: [string, string]; date: string; city: string; venue: string; cover: string; accent: string; ink: string; glass: string; wash: string; paper: string; paperLine: string };
type InvitationPreviewData = {
  id: string; slug: string; template: string | null; bride_name: string | null; groom_name: string | null;
  event_date: string | null; location: string | null; status: string | null; parents_info: string | null;
  timeline: unknown; gallery: string[] | null; cover_photo_url: string | null; music_url: string | null; upi_id: string | null;
};
const samples: Record<ThemeId, DemoSample> = {
  jaipur: { id:'jaipur', names: ['Karan', 'Aditi'], date: 'DECEMBER 8, 2026', city: 'UDAIPUR', venue: 'Royal Palace Resort', cover: themeArtwork.jaipur, accent:'#8a3a1a', ink:'#fff9ef', glass:'rgba(87,38,25,.23)', wash:'rgba(112,44,31,.1)', paper:'#fff6ee', paperLine:'#efd3c4' },
  diya: { id:'diya', names: ['Kabir', 'Riya'], date: 'DECEMBER 12, 2026', city: 'MUMBAI', venue: 'Taj Palace', cover: themeArtwork.diya, accent:'#d49b35', ink:'#fff7e5', glass:'rgba(9,4,21,.38)', wash:'rgba(9,4,21,.58)', paper:'#f7f1ff', paperLine:'#d9cce8' },
  lotus: { id:'lotus', names: ['Dev', 'Ishika'], date: 'NOVEMBER 18, 2026', city: 'BANGALORE', venue: 'Lalit Mandir', cover: themeArtwork.lotus, accent:'#8a3a1a', ink:'#653b2c', glass:'rgba(255,250,244,.32)', wash:'rgba(245,238,226,.18)', paper:'#faf8f5', paperLine:'#e8e0d5' },
  elephant: { id:'elephant', names: ['Aditi', 'Karan'], date: 'DECEMBER 11, 2026', city: 'UDAIPUR', venue: 'Royal Palace Resort', cover: themeArtwork.elephant, accent:'#986b41', ink:'#68462e', glass:'rgba(255,250,242,.32)', wash:'rgba(84,53,31,.13)', paper:'#faf6f0', paperLine:'#e5d6c4' },
  thread: { id:'thread', names: ['Vikram', 'Pooja'], date: 'DECEMBER 14, 2026', city: 'HYDERABAD', venue: 'Grand Lawn', cover: themeArtwork.thread, accent:'#ad2828', ink:'#702622', glass:'rgba(255,247,242,.34)', wash:'rgba(129,25,27,.12)', paper:'#fff5f2', paperLine:'#f0d5cd' },
  garland: { id:'garland', names: ['Siddharth', 'Neha'], date: 'DECEMBER 20, 2026', city: 'PUNE', venue: 'Hyatt Regency', cover: themeArtwork.garland, accent:'#df741a', ink:'#634324', glass:'rgba(248,255,244,.32)', wash:'rgba(19,76,43,.2)', paper:'#f4f9ef', paperLine:'#d7e2ce' },
};

export default function DemoPreviewExperience({ initialInvitation, closeHref = '/', publishHref }: { initialInvitation?: InvitationPreviewData; closeHref?: string; publishHref?: string }) {
  const [sample, setSample] = useState(samples.elephant);
  const [language, setLanguage] = useState('English');
  const [customStory, setCustomStory] = useState('');
  const [brideParents, setBrideParents] = useState('');
  const [groomParents, setGroomParents] = useState('');
  const [greeting, setGreeting] = useState('With the blessings of the divine and the love of our families');
  const [customEvents, setCustomEvents] = useState<string[]>([]);
  const [entered, setEntered] = useState(false);
  const [coverVisible, setCoverVisible] = useState(true);
  const [paperStage, setPaperStage] = useState(false);
  const [opening, setOpening] = useState(false);
  const [bellPull, setBellPull] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [blessingName, setBlessingName] = useState('');
  const [blessingMessage, setBlessingMessage] = useState('');
  const [venueAddress, setVenueAddress] = useState('');
  const [invitationMusic, setInvitationMusic] = useState('');
  const [upiId, setUpiId] = useState('');
  const [shagunAmount, setShagunAmount] = useState('');
  const [invitationPhotos, setInvitationPhotos] = useState<string[]>([]);
  const [blessings, setBlessings] = useState<DemoBlessing[]>([]);
  const [blessingError, setBlessingError] = useState('');
  const [submittingBlessing, setSubmittingBlessing] = useState(false);
  const [sent, setSent] = useState(false);
  const musicAudio = useRef<HTMLAudioElement | null>(null);
  const openingTimer = useRef<number | null>(null);
  const openingLock = useRef(false);
  const bellDrag = useRef<{ pointerId: number; startY: number } | null>(null);
  const [countdown, setCountdown] = useState([12, 7, 27, 30]);
  const themePhotos = (invitationPhotos.length ? invitationPhotos : [sample.cover, ...photos.filter((photo) => photo !== sample.cover)]).slice(0, 8);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (initialInvitation) {
      const themeId = initialInvitation.template && initialInvitation.template in samples ? initialInvitation.template as ThemeId : 'elephant';
      const selected = samples[themeId];
      const rawDate = initialInvitation.event_date ?? '';
      const parsedDate = rawDate ? new Date(`${rawDate.slice(0, 10)}T12:00:00`) : null;
      const display = parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()
        : selected.date;
      const location = initialInvitation.location ?? '';
      let details: Record<string, unknown> = {};
      try { details = initialInvitation.parents_info ? JSON.parse(initialInvitation.parents_info) as Record<string, unknown> : {}; } catch { details = {}; }
      setSample({ ...selected, names: [initialInvitation.bride_name || 'Bride', initialInvitation.groom_name || 'Groom'], date: display, city: location.split(',').at(-1)?.trim().toUpperCase() || selected.city, venue: location.split(',')[0]?.trim() || selected.venue, cover: initialInvitation.cover_photo_url || selected.cover });
      if (typeof details.language === 'string') setLanguage(details.language);
      if (typeof details.story === 'string') setCustomStory(details.story);
      if (typeof details.brideParents === 'string') setBrideParents(details.brideParents);
      if (typeof details.groomParents === 'string') setGroomParents(details.groomParents);
      if (typeof details.greeting === 'string') setGreeting(details.greeting);
      if (location) setVenueAddress(location);
      if (initialInvitation.music_url) setInvitationMusic(initialInvitation.music_url);
      if (initialInvitation.upi_id) setUpiId(initialInvitation.upi_id);
      if (Array.isArray(initialInvitation.gallery)) setInvitationPhotos(initialInvitation.gallery.filter((url): url is string => typeof url === 'string' && /^https?:\/\//i.test(url)));
      if (Array.isArray(initialInvitation.timeline)) setCustomEvents(initialInvitation.timeline.flatMap((event) => typeof event === 'string' ? [event] : event && typeof event === 'object' && typeof (event as Record<string, unknown>).title === 'string' ? [(event as Record<string, unknown>).title as string] : []));
      return;
    }
    const selectedTheme = params.get('theme');
    const theme = selectedTheme && selectedTheme in samples ? samples[selectedTheme as ThemeId] : samples.elephant;
    setSample(theme);
    if (params.get('custom') !== '1') return;
    try {
      const saved = localStorage.getItem('vivaah-pending-invitation');
      if (!saved) return;
      const draft = JSON.parse(saved) as Record<string, unknown>;
      const names: [string, string] = [
        typeof draft.bride === 'string' && draft.bride.trim() ? draft.bride.trim() : theme.names[0],
        typeof draft.groom === 'string' && draft.groom.trim() ? draft.groom.trim() : theme.names[1],
      ];
      const rawDate = typeof draft.date === 'string' ? draft.date : '';
      const parsedDate = rawDate ? new Date(`${rawDate}T12:00:00`) : null;
      const date = parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).toUpperCase()
        : theme.date;
      const themeId = typeof draft.theme === 'string' && draft.theme in samples ? draft.theme as ThemeId : theme.id;
      const selected = samples[themeId];
      setSample({
        ...selected,
        names,
        date,
        city: typeof draft.city === 'string' && draft.city.trim() ? draft.city.trim().toUpperCase() : selected.city,
        venue: typeof draft.venue === 'string' && draft.venue.trim() ? draft.venue.trim() : selected.venue,
      });
      if (typeof draft.language === 'string') setLanguage(draft.language);
      if (typeof draft.story === 'string') setCustomStory(draft.story);
      if (typeof draft.brideParents === 'string') setBrideParents(draft.brideParents);
      if (typeof draft.groomParents === 'string') setGroomParents(draft.groomParents);
      if (typeof draft.greeting === 'string' && draft.greeting.trim()) setGreeting(draft.greeting.trim());
      if (typeof draft.mapAddress === 'string') setVenueAddress(draft.mapAddress);
      if (typeof draft.upiId === 'string') setUpiId(draft.upiId);
      if (Array.isArray(draft.timeline)) setCustomEvents(draft.timeline.filter((value): value is string => typeof value === 'string' && value.trim().length > 0));
    } catch {
      localStorage.removeItem('vivaah-pending-invitation');
    }
  }, [initialInvitation]);

  useEffect(() => {
    if (!initialInvitation) {
      setBlessings([
        { name: 'Uncle Suresh & Family', message: 'Congratulations Aditi and Karan! Wishing you both a lifetime of absolute joy and prosperity! 🌸', sampleIndex:0 },
        { name: 'Rohit & Shruti (Friends)', message: 'Can’t wait to dance at the Sangeet! Super happy for you both, Karan and Aditi! 🕺💃', sampleIndex:1 },
      ]);
      return;
    }
    setBlessings([]);
    let cancelled = false;
    void fetch(`/api/guestbook?slug=${encodeURIComponent(initialInvitation.slug)}`, { cache: 'no-store' })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || 'Could not load blessings.');
        if (!cancelled) setBlessings(Array.isArray(result.blessings) ? result.blessings.map((item: { guest_name: string; message: string }) => ({ name: item.guest_name, message: item.message })) : []);
      })
      .catch((error) => { if (!cancelled) setBlessingError(error instanceof Error ? error.message : 'Could not load blessings.'); });
    return () => { cancelled = true; };
  }, [initialInvitation?.slug]);

  useEffect(() => {
    if (!entered) return;
    const cards = document.querySelectorAll<HTMLElement>('.demo-invitation .demo-reveal');
    if (!('IntersectionObserver' in window)) {
      cards.forEach((card) => card.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold:0.12, rootMargin:'0px 0px -8% 0px' });
    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, [entered, sample.id]);

  useEffect(() => {
    const updateStage = () => {
      const scrollY = window.scrollY;
      document.querySelector<HTMLElement>('.demo-page')?.style.setProperty('--demo-scroll-offset', `${Math.min(150, scrollY * 0.12)}px`);
      setPaperStage(scrollY > window.innerHeight * 0.72);
    };
    updateStage();
    window.addEventListener('scroll', updateStage, { passive: true });
    window.addEventListener('resize', updateStage);
    return () => {
      window.removeEventListener('scroll', updateStage);
      window.removeEventListener('resize', updateStage);
    };
  }, []);

  useEffect(() => {
    const weddingDate = new Date(`${sample.date} 10:30:00`).getTime();
    const updateCountdown = () => {
      const remaining = Math.max(0, weddingDate - Date.now());
      setCountdown([
        Math.floor(remaining / 86_400_000),
        Math.floor((remaining / 3_600_000) % 24),
        Math.floor((remaining / 60_000) % 60),
        Math.floor((remaining / 1000) % 60),
      ]);
    };
    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, [sample.date]);

  useEffect(() => () => {
    if (openingTimer.current) window.clearTimeout(openingTimer.current);
    musicAudio.current?.pause();
  }, []);

  async function playReferenceMusic() {
    const audio = musicAudio.current;
    if (!audio || !audio.src) return;
    audio.volume = 0.72;
    try {
      await audio.play();
      setMusicOn(true);
    } catch {
      setMusicOn(false);
    }
  }

  async function toggleMusic() {
    if (musicOn) {
      musicAudio.current?.pause();
      setMusicOn(false);
      return;
    }
    await playReferenceMusic();
  }

  function handleBellPointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (sample.id !== 'thread' || openingLock.current) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    bellDrag.current = { pointerId: event.pointerId, startY: event.clientY };
  }

  function handleBellPointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    const drag = bellDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const pull = Math.max(0, Math.min(76, event.clientY - drag.startY));
    setBellPull(pull);
    if (pull >= 58) void openInvitation();
  }

  function finishBellPointer(event: ReactPointerEvent<HTMLButtonElement>) {
    const drag = bellDrag.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const pull = Math.max(0, event.clientY - drag.startY);
    bellDrag.current = null;
    if (pull >= 42) void openInvitation();
    else setBellPull(0);
  }

  async function openInvitation() {
    if (openingLock.current) return;
    openingLock.current = true;
    setOpening(true);
    void playReferenceMusic();
    const reducedMotion = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Let each cover's theme-specific ritual read before the invitation arrives.
    openingTimer.current = window.setTimeout(() => {
      setEntered(true);
      openingTimer.current = window.setTimeout(() => {
        setOpening(false);
        setCoverVisible(false);
        setBellPull(0);
        openingLock.current = false;
      }, reducedMotion ? 40 : 1050);
    }, reducedMotion ? 40 : 1250);
  }

  async function copyInvitation() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function submitBlessing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!blessingName.trim() || !blessingMessage.trim()) return;
    setBlessingError(''); setSubmittingBlessing(true);
    if (initialInvitation) {
      const formData = new FormData(event.currentTarget);
      try {
        const response = await fetch('/api/guestbook', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: initialInvitation.slug, guestName: blessingName.trim(), message: blessingMessage.trim(), website: formData.get('website') }) });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(result.error || 'Your blessing could not be submitted.');
      } catch (error) {
        setBlessingError(error instanceof Error ? error.message : 'Your blessing could not be submitted.'); setSubmittingBlessing(false);
        return;
      }
    } else {
      setBlessings((current) => [{ name: blessingName.trim(), message: blessingMessage.trim() }, ...current]);
    }
    setBlessingName('');
    setBlessingMessage('');
    setSent(true);
    setSubmittingBlessing(false);
    window.setTimeout(() => setSent(false), 2400);
  }

  const [bride, groom] = sample.names;
  const translated: Record<string, PreviewCopy> = {
    English: { invited:"YOU'RE INVITED", weds:'WEDS', days:'DAYS', hours:'HRS', minutes:'MIN', seconds:'SEC', story:'OUR STORY', events:'OUR EVENTS', brideParents:"BRIDE'S PARENTS", groomParents:"GROOM'S PARENTS", greeting:'GREETINGS & BLESSINGS', defaultGreeting:'With the blessings of our families', defaultStory:'We first met on a beautiful afternoon, sharing a quiet moment and a smile. What began as an accidental meeting soon blossomed into a wonderful journey of shared dreams, laughter, and support. Today, we are taking our most beautiful step forward, together.', previewBadge:'FREE LIVE PREVIEW — NO LOGIN REQUIRED', saveInvitation:'SAVE YOUR INVITATION · SIGN IN TO SAVE', closePreview:'Close Preview', coverOpen:'🚪 OPEN PALACE DOORS', coverOpening:'✦ UNVEILING INVITATION...', scrollExplore:'SCROLL TO EXPLORE ↓', addCalendar:'🗓️ ADD TO CALENDAR', meetCouple:'MEET THE COUPLE', royalUnion:'💖 ROYAL UNION', canopy:'SCROLL TO WALK UNDER CANOPY', romance:'HOPELESS ROMANTICS · SOUL MATES · BEST FRIENDS · FOREVER & ALWAYS', sacredMoment:'OUR SACRED MOMENT', madeForEachOther:'Made for Each Other', popPhoto:'SCROLL TO POP PHOTO OUT OF FRAME', gallery:'OUR GALLERY', venue:'VENUE', map:'📍 OPEN IN GOOGLE MAPS', blessingsTitle:'BLESSINGS & SHAGUN', leaveBlessing:'Leave a Heartfelt Blessing', blessingIntro:'Write your loving wishes for our happy journey. Your greetings will appear on the blessings wall below!', yourName:'YOUR NAME', yourMessage:'YOUR BLESSING MESSAGE', publicNote:'Your wish and name will be displayed publicly on this invitation wall.', shagun:'🎁 ADD AN OPTIONAL SHAGUN GIFT', submitBlessing:'✨ SUBMIT BLESSING TO WALL', blessingAdded:'Your blessing was added to the preview wall.', ledger:'📜 BLESSINGS LEDGER', copyLink:'COPY LINK', linkCopied:'LINK COPIED ✓', whatsapp:'WHATSAPP INVITE', bestWishes:'WITH BEST WISHES 🙏', footer:'Beautiful wedding invitations made with ❤️ by', eventSamples:events },
    Hindi: { invited:'आप आमंत्रित हैं', weds:'विवाह', days:'दिन', hours:'घंटे', minutes:'मिनट', seconds:'सेकंड', story:'हमारी कहानी', events:'हमारे कार्यक्रम', brideParents:'वधू के माता-पिता', groomParents:'वर के माता-पिता', greeting:'शुभकामनाएँ और आशीर्वाद', defaultGreeting:'हमारे परिवारों के आशीर्वाद से', defaultStory:'हम पहली बार एक खूबसूरत दोपहर में मिले थे। एक शांत पल और मुस्कान से शुरू हुई यह मुलाकात साझा सपनों, हँसी और साथ की एक सुंदर यात्रा बन गई। आज हम साथ मिलकर अपने जीवन का सबसे खूबसूरत कदम उठा रहे हैं।', previewBadge:'मुफ़्त लाइव प्रीव्यू — लॉगिन ज़रूरी नहीं', saveInvitation:'निमंत्रण सहेजें · सहेजने के लिए साइन इन करें', closePreview:'प्रीव्यू बंद करें', coverOpen:'🚪 निमंत्रण खोलें', coverOpening:'✦ निमंत्रण खुल रहा है...', scrollExplore:'आगे देखने के लिए नीचे स्क्रॉल करें ↓', addCalendar:'🗓️ कैलेंडर में जोड़ें', meetCouple:'जोड़े से मिलें', royalUnion:'💖 शुभ मिलन', canopy:'मंडप तक पहुँचने के लिए स्क्रॉल करें', romance:'सच्चा प्यार · जीवनसाथी · सबसे अच्छे दोस्त · हमेशा साथ', sacredMoment:'हमारा पवित्र पल', madeForEachOther:'एक-दूसरे के लिए बने', popPhoto:'तस्वीर देखने के लिए स्क्रॉल करें', gallery:'हमारी तस्वीरें', venue:'विवाह स्थल', map:'📍 गूगल मैप्स में खोलें', blessingsTitle:'आशीर्वाद और शगुन', leaveBlessing:'दिल से शुभकामना दें', blessingIntro:'हमारी नई यात्रा के लिए अपनी शुभकामनाएँ लिखें। आपका संदेश नीचे दिखाई देगा!', yourName:'आपका नाम', yourMessage:'आपका शुभकामना संदेश', publicNote:'आपका नाम और संदेश इस निमंत्रण पर सभी को दिखाई देगा।', shagun:'🎁 वैकल्पिक शगुन भेंट जोड़ें', submitBlessing:'✨ शुभकामना भेजें', blessingAdded:'आपकी शुभकामना प्रीव्यू में जोड़ दी गई।', ledger:'📜 शुभकामना पुस्तिका', copyLink:'लिंक कॉपी करें', linkCopied:'लिंक कॉपी हो गया ✓', whatsapp:'व्हाट्सऐप पर भेजें', bestWishes:'ढेरों शुभकामनाओं के साथ 🙏', footer:'❤️ से बने सुंदर विवाह निमंत्रण', eventSamples:[['🌿','मेहंदी समारोह','11 दिसंबर · दोपहर 02:00','मेहंदी की खुशबू, फूलों की सजावट और दोपहर की रौनक।'],['🌼','हल्दी समारोह','11 दिसंबर · सुबह 10:00','हल्दी के रंग, केसर की खुशबू और परिवार की हँसी।'],['🔔','विवाह समारोह','12 दिसंबर · शाम 06:30','शहनाई की धुन और परिवार के आशीर्वाद के बीच पवित्र वचन।']] },
    Kannada: { invited:'ನಿಮಗೆ ಆಹ್ವಾನ', weds:'ವಿವಾಹ', days:'ದಿನಗಳು', hours:'ಗಂಟೆ', minutes:'ನಿಮಿಷ', seconds:'ಸೆಕೆಂಡ್', story:'ನಮ್ಮ ಕಥೆ', events:'ನಮ್ಮ ಕಾರ್ಯಕ್ರಮಗಳು', brideParents:'ವಧುವಿನ ಪೋಷಕರು', groomParents:'ವರನ ಪೋಷಕರು', greeting:'ಶುಭಾಶಯಗಳು ಮತ್ತು ಆಶೀರ್ವಾದ', defaultGreeting:'ನಮ್ಮ ಕುಟುಂಬಗಳ ಆಶೀರ್ವಾದದೊಂದಿಗೆ', defaultStory:'ಒಂದು ಸುಂದರ ಮಧ್ಯಾಹ್ನ ನಾವು ಮೊದಲ ಬಾರಿ ಭೇಟಿಯಾದೆವು. ಒಂದು ನಗು ಮತ್ತು ಮೌನ ಕ್ಷಣದಿಂದ ಆರಂಭವಾದ ಪರಿಚಯವು ಹಂಚಿಕೊಂಡ ಕನಸುಗಳು, ನಗು ಮತ್ತು ಬೆಂಬಲದ ಸುಂದರ ಪಯಣವಾಯಿತು. ಇಂದು ನಮ್ಮ ಜೀವನದ ಅತ್ಯಂತ ಸುಂದರ ಹೆಜ್ಜೆಯನ್ನು ಒಟ್ಟಾಗಿ ಇಡುತ್ತಿದ್ದೇವೆ.', previewBadge:'ಉಚಿತ ಲೈವ್ ಪೂರ್ವವೀಕ್ಷಣೆ — ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ', saveInvitation:'ನಿಮ್ಮ ಆಹ್ವಾನವನ್ನು ಉಳಿಸಿ · ಉಳಿಸಲು ಸೈನ್ ಇನ್ ಮಾಡಿ', closePreview:'ಪೂರ್ವವೀಕ್ಷಣೆ ಮುಚ್ಚಿ', coverOpen:'🚪 ಆಹ್ವಾನ ತೆರೆಯಿರಿ', coverOpening:'✦ ಆಹ್ವಾನ ತೆರೆಯುತ್ತಿದೆ...', scrollExplore:'ಮುಂದೆ ನೋಡಲು ಕೆಳಗೆ ಸ್ಕ್ರೋಲ್ ಮಾಡಿ ↓', addCalendar:'🗓️ ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ', meetCouple:'ಜೋಡಿಯನ್ನು ಭೇಟಿಯಾಗಿ', royalUnion:'💖 ಶುಭ ಸಂಗಮ', canopy:'ಮಂಟಪದವರೆಗೆ ನೋಡಲು ಸ್ಕ್ರೋಲ್ ಮಾಡಿ', romance:'ನಿಜವಾದ ಪ್ರೀತಿ · ಜೀವನ ಸಂಗಾತಿಗಳು · ಆತ್ಮೀಯ ಸ್ನೇಹಿತರು · ಸದಾ ಜೊತೆಯಲ್ಲಿ', sacredMoment:'ನಮ್ಮ ಪವಿತ್ರ ಕ್ಷಣ', madeForEachOther:'ಒಬ್ಬರಿಗೊಬ್ಬರು ನಿರ್ಮಿತರು', popPhoto:'ಚಿತ್ರವನ್ನು ನೋಡಲು ಸ್ಕ್ರೋಲ್ ಮಾಡಿ', gallery:'ನಮ್ಮ ಚಿತ್ರಗಳು', venue:'ಮದುವೆಯ ಸ್ಥಳ', map:'📍 ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ', blessingsTitle:'ಆಶೀರ್ವಾದಗಳು ಮತ್ತು ಶುಭ ಉಡುಗೊರೆ', leaveBlessing:'ಹೃದಯಪೂರ್ವಕ ಶುಭಾಶಯ ತಿಳಿಸಿ', blessingIntro:'ನಮ್ಮ ಹೊಸ ಪಯಣಕ್ಕೆ ನಿಮ್ಮ ಪ್ರೀತಿಯ ಹಾರೈಕೆಗಳನ್ನು ಬರೆಯಿರಿ. ನಿಮ್ಮ ಸಂದೇಶ ಕೆಳಗೆ ಕಾಣಿಸುತ್ತದೆ!', yourName:'ನಿಮ್ಮ ಹೆಸರು', yourMessage:'ನಿಮ್ಮ ಶುಭಾಶಯ ಸಂದೇಶ', publicNote:'ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಸಂದೇಶ ಈ ಆಹ್ವಾನದಲ್ಲಿ ಎಲ್ಲರಿಗೂ ಕಾಣಿಸುತ್ತದೆ.', shagun:'🎁 ಐಚ್ಛಿಕ ಶುಭ ಉಡುಗೊರೆ ಸೇರಿಸಿ', submitBlessing:'✨ ಶುಭಾಶಯ ಕಳುಹಿಸಿ', blessingAdded:'ನಿಮ್ಮ ಶುಭಾಶಯವನ್ನು ಪೂರ್ವವೀಕ್ಷಣೆಗೆ ಸೇರಿಸಲಾಗಿದೆ.', ledger:'📜 ಶುಭಾಶಯಗಳ ಪಟ್ಟಿ', copyLink:'ಲಿಂಕ್ ನಕಲಿಸಿ', linkCopied:'ಲಿಂಕ್ ನಕಲಿಸಲಾಗಿದೆ ✓', whatsapp:'ವಾಟ್ಸಾಪ್ ಆಹ್ವಾನ', bestWishes:'ಶುಭಾಶಯಗಳೊಂದಿಗೆ 🙏', footer:'❤️ ಪ್ರೀತಿಯಿಂದ ರೂಪಿಸಿದ ಸುಂದರ ಮದುವೆ ಆಹ್ವಾನಗಳು', eventSamples:[['🌿','ಮೆಹೆಂದಿ ಸಮಾರಂಭ','11 ಡಿಸೆಂಬರ್ · ಮಧ್ಯಾಹ್ನ 02:00','ಮೆಹೆಂದಿಯ ಸೊಗಡು, ಹೂವಿನ ಅಲಂಕಾರ ಮತ್ತು ಸಂತಸದ ಮಧ್ಯಾಹ್ನ.'],['🌼','ಹಲ್ದಿ ಸಮಾರಂಭ','11 ಡಿಸೆಂಬರ್ · ಬೆಳಿಗ್ಗೆ 10:00','ಹಲ್ದಿಯ ಬಣ್ಣ, ಕೇಸರಿಯ ಪರಿಮಳ ಮತ್ತು ಕುಟುಂಬದ ನಗು.'],['🔔','ಮದುವೆ ಸಮಾರಂಭ','12 ಡಿಸೆಂಬರ್ · ಸಂಜೆ 06:30','ಶೆಹನಾಯಿ ನಾದ ಮತ್ತು ಕುಟುಂಬದ ಆಶೀರ್ವಾದದ ನಡುವೆ ಪವಿತ್ರ ವಚನಗಳು.']] },
    Tamil: { invited:'உங்களுக்கு அழைப்பு', weds:'திருமணம்', days:'நாட்கள்', hours:'மணி', minutes:'நிமிடம்', seconds:'விநாடி', story:'எங்கள் கதை', events:'எங்கள் நிகழ்வுகள்', brideParents:'மணமகளின் பெற்றோர்', groomParents:'மணமகனின் பெற்றோர்', greeting:'வாழ்த்துகளும் ஆசீர்வாதங்களும்', defaultGreeting:'எங்கள் குடும்பங்களின் ஆசீர்வாதத்துடன்', defaultStory:'ஒரு அழகான மதியத்தில் நாங்கள் முதன்முதலில் சந்தித்தோம். ஒரு புன்னகையுடன் தொடங்கிய அந்த சந்திப்பு, பகிர்ந்த கனவுகள், சிரிப்பு, துணை ஆகியவற்றின் அழகான பயணமாக மலர்ந்தது. இன்று எங்கள் வாழ்வின் மிக அழகான அடியை ஒன்றாக எடுத்து வைக்கிறோம்.', previewBadge:'இலவச நேரடி முன்னோட்டம் — உள்நுழைவு தேவையில்லை', saveInvitation:'அழைப்பைச் சேமிக்கவும் · சேமிக்க உள்நுழையவும்', closePreview:'முன்னோட்டத்தை மூடவும்', coverOpen:'🚪 அழைப்பைத் திறக்கவும்', coverOpening:'✦ அழைப்பு திறக்கப்படுகிறது...', scrollExplore:'மேலும் பார்க்க கீழே நகர்த்தவும் ↓', addCalendar:'🗓️ நாட்காட்டியில் சேர்க்கவும்', meetCouple:'மணமக்களைச் சந்திக்கவும்', royalUnion:'💖 இனிய இணைவு', canopy:'மண்டபம் வரை பார்க்க கீழே நகர்த்தவும்', romance:'உண்மையான காதல் · வாழ்க்கைத் துணை · சிறந்த நண்பர்கள் · என்றும் ஒன்றாக', sacredMoment:'எங்கள் புனித தருணம்', madeForEachOther:'ஒருவருக்கொருவர் உருவானவர்கள்', popPhoto:'படத்தைப் பார்க்க கீழே நகர்த்தவும்', gallery:'எங்கள் படங்கள்', venue:'திருமண இடம்', map:'📍 கூகுள் வரைபடத்தில் திறக்கவும்', blessingsTitle:'வாழ்த்துகளும் அன்பளிப்பும்', leaveBlessing:'மனமார்ந்த வாழ்த்தை எழுதுங்கள்', blessingIntro:'எங்கள் புதிய பயணத்திற்கு உங்கள் அன்பான வாழ்த்துகளை எழுதுங்கள். உங்கள் செய்தி கீழே தோன்றும்!', yourName:'உங்கள் பெயர்', yourMessage:'உங்கள் வாழ்த்து செய்தி', publicNote:'உங்கள் பெயரும் வாழ்த்தும் இந்த அழைப்பில் அனைவருக்கும் தெரியும்.', shagun:'🎁 விருப்பமான அன்பளிப்பைச் சேர்க்கவும்', submitBlessing:'✨ வாழ்த்தை அனுப்பவும்', blessingAdded:'உங்கள் வாழ்த்து முன்னோட்டத்தில் சேர்க்கப்பட்டது.', ledger:'📜 வாழ்த்துப் பதிவேடு', copyLink:'இணைப்பை நகலெடுக்கவும்', linkCopied:'இணைப்பு நகலெடுக்கப்பட்டது ✓', whatsapp:'வாட்ஸ்அப் அழைப்பு', bestWishes:'மனமார்ந்த வாழ்த்துகளுடன் 🙏', footer:'❤️ அன்புடன் உருவாக்கப்பட்ட அழகான திருமண அழைப்புகள்', eventSamples:[['🌿','மருதாணி விழா','டிசம்பர் 11 · பிற்பகல் 02:00','மருதாணி மணம், மலர் அலங்காரம், மகிழ்ச்சியான பிற்பகல்.'],['🌼','மஞ்சள் விழா','டிசம்பர் 11 · காலை 10:00','மஞ்சளின் நிறம், குங்குமப்பூ மணம், குடும்பத்தின் சிரிப்பு.'],['🔔','திருமண விழா','டிசம்பர் 12 · மாலை 06:30','நாதஸ்வர இசையிலும் குடும்ப ஆசீர்வாதங்களிலும் புனித உறுதிமொழிகள்.']] },
    Telugu: { invited:'మీకు ఆహ్వానం', weds:'వివాహం', days:'రోజులు', hours:'గంటలు', minutes:'నిమిషాలు', seconds:'సెకన్లు', story:'మా కథ', events:'మా వేడుకలు', brideParents:'వధువు తల్లిదండ్రులు', groomParents:'వరుడి తల్లిదండ్రులు', greeting:'శుభాకాంక్షలు మరియు ఆశీర్వాదాలు', defaultGreeting:'మా కుటుంబాల ఆశీర్వాదాలతో', defaultStory:'ఒక అందమైన మధ్యాహ్నం మేము తొలిసారి కలుసుకున్నాము. ఒక చిరునవ్వుతో మొదలైన పరిచయం, పంచుకున్న కలలు, నవ్వులు, తోడ్పాటుతో అందమైన ప్రయాణంగా మారింది. ఈ రోజు మా జీవితంలో అత్యంత అందమైన అడుగును కలిసి వేస్తున్నాము.', previewBadge:'ఉచిత ప్రత్యక్ష ప్రివ్యూ — లాగిన్ అవసరం లేదు', saveInvitation:'మీ ఆహ్వానాన్ని సేవ్ చేయండి · సేవ్ చేయడానికి సైన్ ఇన్ చేయండి', closePreview:'ప్రివ్యూను మూసివేయండి', coverOpen:'🚪 ఆహ్వానాన్ని తెరవండి', coverOpening:'✦ ఆహ్వానం తెరుచుకుంటోంది...', scrollExplore:'మరింత చూడటానికి కిందికి స్క్రోల్ చేయండి ↓', addCalendar:'🗓️ క్యాలెండర్‌కు జోడించండి', meetCouple:'వధూవరులను కలవండి', royalUnion:'💖 శుభ కలయిక', canopy:'మండపం వరకు చూడటానికి స్క్రోల్ చేయండి', romance:'నిజమైన ప్రేమ · జీవిత భాగస్వాములు · మంచి స్నేహితులు · ఎల్లప్పుడూ కలిసి', sacredMoment:'మా పవిత్ర క్షణం', madeForEachOther:'ఒకరికొకరు తగినవారు', popPhoto:'ఫోటోను చూడటానికి స్క్రోల్ చేయండి', gallery:'మా చిత్రాలు', venue:'వివాహ వేదిక', map:'📍 గూగుల్ మ్యాప్స్‌లో తెరవండి', blessingsTitle:'ఆశీర్వాదాలు మరియు శగున్', leaveBlessing:'మనస్ఫూర్తిగా శుభాకాంక్షలు రాయండి', blessingIntro:'మా కొత్త ప్రయాణానికి మీ ప్రేమపూర్వక శుభాకాంక్షలు రాయండి. మీ సందేశం కింద కనిపిస్తుంది!', yourName:'మీ పేరు', yourMessage:'మీ శుభాకాంక్షల సందేశం', publicNote:'మీ పేరు, సందేశం ఈ ఆహ్వానంలో అందరికీ కనిపిస్తాయి.', shagun:'🎁 ఐచ్ఛిక శగున్ కానుకను జోడించండి', submitBlessing:'✨ శుభాకాంక్షలను పంపండి', blessingAdded:'మీ శుభాకాంక్ష ప్రివ్యూలో చేర్చబడింది.', ledger:'📜 శుభాకాంక్షల పుస్తకం', copyLink:'లింక్‌ను కాపీ చేయండి', linkCopied:'లింక్ కాపీ అయింది ✓', whatsapp:'వాట్సాప్ ఆహ్వానం', bestWishes:'శుభాకాంక్షలతో 🙏', footer:'❤️ ప్రేమతో రూపొందించిన అందమైన వివాహ ఆహ్వానాలు', eventSamples:[['🌿','మెహందీ వేడుక','డిసెంబర్ 11 · మధ్యాహ్నం 02:00','మెహందీ పరిమళం, పూల అలంకరణ, ఆనందభరిత మధ్యాహ్నం.'],['🌼','హల్దీ వేడుక','డిసెంబర్ 11 · ఉదయం 10:00','హల్దీ రంగులు, కుంకుమపువ్వు వాసన, కుటుంబ సభ్యుల నవ్వులు.'],['🔔','వివాహ వేడుక','డిసెంబర్ 12 · సాయంత్రం 06:30','షెహనాయి స్వరాలు, కుటుంబ ఆశీర్వాదాల మధ్య పవిత్ర ప్రమాణాలు.']] },
    Malayalam: { invited:'നിങ്ങൾക്ക് ക്ഷണം', weds:'വിവാഹം', days:'ദിവസങ്ങൾ', hours:'മണിക്കൂർ', minutes:'മിനിറ്റ്', seconds:'സെക്കൻഡ്', story:'ഞങ്ങളുടെ കഥ', events:'ഞങ്ങളുടെ ആഘോഷങ്ങൾ', brideParents:'വധുവിന്റെ മാതാപിതാക്കൾ', groomParents:'വരന്റെ മാതാപിതാക്കൾ', greeting:'ആശംസകളും അനുഗ്രഹങ്ങളും', defaultGreeting:'ഞങ്ങളുടെ കുടുംബങ്ങളുടെ അനുഗ്രഹത്തോടെ', defaultStory:'മനോഹരമായ ഒരു ഉച്ചതിരിഞ്ഞാണ് ഞങ്ങൾ ആദ്യം കണ്ടുമുട്ടിയത്. ഒരു പുഞ്ചിരിയോടെ തുടങ്ങിയ ആ പരിചയം പങ്കിട്ട സ്വപ്നങ്ങളും ചിരിയും പിന്തുണയും നിറഞ്ഞ മനോഹരമായ യാത്രയായി. ഇന്ന് ജീവിതത്തിലെ ഏറ്റവും മനോഹരമായ ചുവട് ഞങ്ങൾ ഒരുമിച്ച് വെക്കുന്നു.', previewBadge:'സൗജന്യ തത്സമയ പ്രിവ്യൂ — ലോഗിൻ ആവശ്യമില്ല', saveInvitation:'ക്ഷണം സേവ് ചെയ്യുക · സേവ് ചെയ്യാൻ സൈൻ ഇൻ ചെയ്യുക', closePreview:'പ്രിവ്യൂ അടയ്ക്കുക', coverOpen:'🚪 ക്ഷണം തുറക്കുക', coverOpening:'✦ ക്ഷണം തുറക്കുന്നു...', scrollExplore:'കൂടുതൽ കാണാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യുക ↓', addCalendar:'🗓️ കലണ്ടറിൽ ചേർക്കുക', meetCouple:'വധൂവരന്മാരെ പരിചയപ്പെടുക', royalUnion:'💖 മംഗളസംഗമം', canopy:'മണ്ഡപം കാണാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യുക', romance:'യഥാർത്ഥ പ്രണയം · ജീവിതപങ്കാളികൾ · ഉറ്റ സുഹൃത്തുകൾ · എന്നും ഒരുമിച്ച്', sacredMoment:'ഞങ്ങളുടെ പുണ്യനിമിഷം', madeForEachOther:'പരസ്പരം ചേർന്നവർ', popPhoto:'ചിത്രം കാണാൻ താഴേക്ക് സ്ക്രോൾ ചെയ്യുക', gallery:'ഞങ്ങളുടെ ചിത്രങ്ങൾ', venue:'വിവാഹ വേദി', map:'📍 ഗൂഗിൾ മാപ്പിൽ തുറക്കുക', blessingsTitle:'ആശംസകളും ശഗുനും', leaveBlessing:'ഹൃദയം നിറഞ്ഞ ആശംസ എഴുതുക', blessingIntro:'ഞങ്ങളുടെ പുതിയ യാത്രയ്ക്ക് സ്നേഹപൂർവ്വമായ ആശംസകൾ എഴുതൂ. നിങ്ങളുടെ സന്ദേശം താഴെ കാണാം!', yourName:'നിങ്ങളുടെ പേര്', yourMessage:'നിങ്ങളുടെ ആശംസാ സന്ദേശം', publicNote:'നിങ്ങളുടെ പേരും ആശംസയും ഈ ക്ഷണത്തിൽ എല്ലാവർക്കും കാണാം.', shagun:'🎁 ഐച്ഛിക ശഗുൻ സമ്മാനം ചേർക്കുക', submitBlessing:'✨ ആശംസ അയയ്ക്കുക', blessingAdded:'നിങ്ങളുടെ ആശംസ പ്രിവ്യൂവിൽ ചേർത്തു.', ledger:'📜 ആശംസകളുടെ കുറിപ്പുപുസ്തകം', copyLink:'ലിങ്ക് പകർത്തുക', linkCopied:'ലിങ്ക് പകർത്തി ✓', whatsapp:'വാട്സ്ആപ്പ് ക്ഷണം', bestWishes:'ആശംസകളോടെ 🙏', footer:'❤️ സ്നേഹത്തോടെ ഒരുക്കിയ മനോഹര വിവാഹ ക്ഷണങ്ങൾ', eventSamples:[['🌿','മൈലാഞ്ചി ചടങ്ങ്','ഡിസംബർ 11 · ഉച്ചകഴിഞ്ഞ് 02:00','മൈലാഞ്ചിയുടെ മണവും പൂക്കളും സന്തോഷം നിറഞ്ഞ ഉച്ചയും.'],['🌼','മഞ്ഞൾ ചടങ്ങ്','ഡിസംബർ 11 · രാവിലെ 10:00','മഞ്ഞളിന്റെ നിറവും കുങ്കുമപ്പൂവിന്റെ മണവും കുടുംബത്തിന്റെ ചിരിയും.'],['🔔','വിവാഹ ചടങ്ങ്','ഡിസംബർ 12 · വൈകിട്ട് 06:30','നാദസ്വരത്തിന്റെയും കുടുംബാനുഗ്രഹങ്ങളുടെയും നടുവിൽ പവിത്രമായ വാഗ്ദാനങ്ങൾ.']] },
  };
  const copy = translated[language] ?? translated.English;
  const themeExperience = getThemeExperienceCopy(sample.id, language);
  const musicLabels = ({ English:['Play wedding music','Pause wedding music'], Hindi:['शादी का संगीत चलाएँ','संगीत रोकें'], Kannada:['ಮದುವೆ ಸಂಗೀತ ಪ್ಲೇ ಮಾಡಿ','ಸಂಗೀತ ವಿರಾಮಗೊಳಿಸಿ'], Tamil:['திருமண இசையை இயக்கவும்','இசையை நிறுத்தவும்'], Telugu:['వివాహ సంగీతాన్ని ప్లే చేయండి','సంగీతాన్ని ఆపండి'], Malayalam:['വിവാഹ സംഗീതം പ്ലേ ചെയ്യുക','സംഗീതം നിർത്തുക'] } as Record<string,[string,string]>)[language] ?? ['Play wedding music','Pause wedding music'];
  const galleryLabels = ({ English:['Previous photo','Next photo'], Hindi:['पिछली तस्वीर','अगली तस्वीर'], Kannada:['ಹಿಂದಿನ ಚಿತ್ರ','ಮುಂದಿನ ಚಿತ್ರ'], Tamil:['முந்தைய படம்','அடுத்த படம்'], Telugu:['మునుపటి చిత్రం','తదుపరి చిత్రం'], Malayalam:['മുമ്പത്തെ ചിത്രം','അടുത്ത ചിത്രം'] } as Record<string,[string,string]>)[language] ?? ['Previous photo','Next photo'];
  const localizedEvents = customEvents.length
    ? customEvents.map((title, index) => [events[index % events.length][0], eventTitleTranslations[language]?.[title.trim().toLowerCase()] ?? title, '', ''] as PreviewEvent)
    : copy.eventSamples;
  const visibleBlessings = language === 'English' ? blessings : blessings.filter((blessing) => blessing.sampleIndex === undefined);
  const defaultGreeting = ['With the blessings of the divine and the love of our families', 'Together with our families'].includes(greeting);
  const displayGreeting = defaultGreeting ? copy.defaultGreeting : greeting;
  const displayStory = customStory || copy.defaultStory;
  const shareText = encodeURIComponent(`${copy.invited}: ${bride} & ${groom}`);
  const locale = ({ English:'en-IN', Hindi:'hi-IN', Kannada:'kn-IN', Tamil:'ta-IN', Telugu:'te-IN', Malayalam:'ml-IN' } as Record<string,string>)[language] ?? 'en-IN';
  const parsedDisplayDate = new Date(sample.date);
  const displayDate = Number.isNaN(parsedDisplayDate.getTime()) ? sample.date : new Intl.DateTimeFormat(locale, { day:'numeric', month:'long', year:'numeric' }).format(parsedDisplayDate);
  const mapAddress = venueAddress || `${sample.venue}, ${sample.city}`;
  const upiPayHref = upiId && Number(shagunAmount) > 0
    ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(`${bride} & ${groom}`)}&am=${encodeURIComponent(shagunAmount)}&cu=INR&tn=${encodeURIComponent('Wedding shagun')}`
    : '';

  return (
    <main className={`demo-page ${entered ? 'demo-entered' : ''} ${paperStage ? 'demo-paper-stage' : ''} ${opening ? 'demo-opening' : ''}`} data-theme={sample.id} style={{ '--demo-accent':sample.accent, '--demo-ink':sample.ink, '--demo-glass':sample.glass, '--demo-wash':sample.wash, '--demo-paper':sample.paper, '--demo-paper-line':sample.paperLine, '--demo-scene': `url("${sample.cover}")` } as CSSProperties}>
      <div className="demo-preview-bar"><span>💡 &nbsp; {copy.previewBadge} · {samples[sample.id] ? sample.id.toUpperCase() : 'INVITATION'}</span><div className="demo-preview-actions">{publishHref && <Link href={publishHref} className="demo-publish-link">PUBLISH &amp; PAY · ₹499</Link>}<Link href={initialInvitation ? `/create?edit=${encodeURIComponent(initialInvitation.id)}` : '/register?intent=save'} className="demo-save-link" title={copy.saveInvitation}>{initialInvitation ? 'EDIT INVITATION' : copy.saveInvitation}</Link><Link href={closeHref} className="demo-close">✕ {copy.closePreview}</Link></div></div>
      <audio ref={musicAudio} src={invitationMusic || themeMusic[sample.id]} preload="none" loop />
      <div className={`demo-petal-rain petals-${sample.id}`} aria-hidden="true">
        {Array.from({ length: 24 }, (_, index) => <i key={index} style={{ '--petal-left': `${(index * 47 + 9) % 100}%`, '--petal-delay': `${-((index * 1.73) % 19)}s`, '--petal-duration': `${13 + ((index * 7) % 12)}s`, '--petal-drift': `${((index * 37) % 150) - 75}px`, '--petal-scale': `${0.62 + ((index * 13) % 60) / 100}` } as CSSProperties} />)}
      </div>

      {coverVisible && <section className="demo-cover-wrap" aria-label="Wedding invitation cover preview">
        <div className="demo-cover-card">
          <div className="demo-cover-photo" style={{ backgroundImage: `linear-gradient(180deg,var(--demo-wash),var(--demo-wash)),url(${sample.cover})` }} />
          <div className={`demo-cover-ceremony ceremony-${sample.id}`} aria-hidden="true">
            {sample.id === 'jaipur' && <div className="demo-palace-doors"><span className="demo-palace-door left"/><span className="demo-palace-door right"/></div>}
            {sample.id === 'diya' && <div className="demo-diya-motif"><i/><span>🪔</span></div>}
            {sample.id === 'lotus' && <div className="demo-lotus-motif">{Array.from({length:8},(_,index)=><i key={index}/>)}</div>}
            {sample.id === 'elephant' && <div className="demo-elephant-motif"><span>🐘</span></div>}
            {sample.id === 'thread' && <div className="demo-thread-motif"><i/><i/><span>∞</span></div>}
            {sample.id === 'garland' && <div className="demo-garland-motif"><span/><span/><span/><span/><span/></div>}
          </div>
          <div className="demo-cover-glass">
            <div className="demo-cover-kicker">✦ {copy.invited} ✦</div>
            <h1>{bride}</h1><span className="demo-weds">{copy.weds}</span><h1>{groom}</h1>
            <div className="demo-countdown" aria-label="Wedding countdown">{countdown.map((value,index)=><span key={index}><b>{String(value).padStart(index===0?3:2,'0')}</b><small>{[copy.days,copy.hours,copy.minutes,copy.seconds][index]}</small></span>).flatMap((item,index)=>index===countdown.length-1?[item]:[item,<i key={`sep-${index}`}>:</i>])}</div>
            <button
              className={`demo-enter-button ${sample.id === 'thread' ? 'demo-enter-button--thread' : ''}`}
              disabled={opening}
              aria-label={sample.id === 'thread' ? themeExperience.bellHelp : themeExperience.action}
              style={{ '--bell-pull': `${bellPull}px` } as CSSProperties}
              onPointerDown={sample.id === 'thread' ? handleBellPointerDown : undefined}
              onPointerMove={sample.id === 'thread' ? handleBellPointerMove : undefined}
              onPointerUp={sample.id === 'thread' ? finishBellPointer : undefined}
              onPointerCancel={sample.id === 'thread' ? finishBellPointer : undefined}
              onClick={() => void openInvitation()}
            >
              <span className="demo-enter-icon" aria-hidden="true">{sample.id === 'thread' ? '🔔' : sample.id === 'diya' ? '✦' : sample.id === 'lotus' ? '❀' : sample.id === 'garland' ? '✿' : sample.id === 'elephant' ? '♜' : '⌑'}</span>
              <span>{opening ? themeExperience.opening : themeExperience.action}</span>
            </button>
          </div>
          <div className="demo-cover-bottom">📍 {displayDate} &nbsp; • &nbsp; {sample.city}</div>
        </div>
        <div className="demo-watermark">✦ VIVAAH</div>
      </section>}
      {entered && <div className="demo-invitation">
        <section className="demo-welcome-card demo-reveal">
          <span className="demo-ornament">囍</span>
          <h1>{bride} <i>{copy.weds}</i> {groom}</h1>
          <p>“ {displayGreeting} ”</p>
          <a href="#demo-events">{copy.scrollExplore}</a>
        </section>

        <section className="demo-paper-card demo-lagna demo-reveal">
          <span className="demo-section-eyebrow">{copy.greeting}</span>
          <h2>{displayGreeting}</h2>
          <div className="demo-divider">✦ &nbsp; ॐ &nbsp; ✦</div>
          {(brideParents || groomParents) && <><p><b>{copy.brideParents}:</b><br/>{brideParents}</p><p><b>{copy.groomParents}:</b><br/>{groomParents}</p></>}
          <p><b>{copy.greeting}:</b><br/>{displayGreeting}</p>
        </section>

        <section id="demo-events" className="demo-paper-card demo-event-card demo-reveal">
          <span className="demo-section-eyebrow">{copy.events}</span>
          {localizedEvents.map(([icon, title, time, description]) => <article className="demo-event" key={title}>
            <span className="demo-event-icon">{icon}</span>
            <div><h3>{title}</h3>{time && <b>{time}</b>}{description && <p>{description}</p>}
              <a href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${title} — ${bride} & ${groom}`)}&details=${encodeURIComponent(`${title} at ${sample.venue}, ${mapAddress}`)}&location=${encodeURIComponent(mapAddress)}`} target="_blank" rel="noreferrer">{copy.addCalendar}</a>
            </div>
          </article>)}
        </section>

        <section className="demo-paper-card demo-story-card demo-reveal"><span className="demo-section-eyebrow">{copy.story}</span><p>“ {displayStory} ”</p></section>

        <section className={`demo-paper-card demo-couple-card demo-reveal demo-couple-card--${sample.id}`}>
          <span className="demo-section-eyebrow">{copy.meetCouple}</span>
          <div className={`demo-theme-scene demo-theme-scene--${sample.id}`} aria-hidden="true"><InvitationThemeScene themeId={sample.id} stage="scene"/></div>
          <div className="demo-couple-photos"><figure><img src={themePhotos[1]} alt={bride}/><figcaption>{bride}</figcaption></figure><figure><img src={themePhotos[2]} alt={groom}/><figcaption>{groom}</figcaption></figure></div>
          <b className="demo-together">{themeExperience.union}</b>
          <p className="demo-romance">{themeExperience.scrollCue}<br/>{copy.romance}</p>
        </section>

        <section className="demo-paper-card demo-sacred-card demo-reveal"><span className="demo-section-eyebrow">{copy.sacredMoment}</span><div className="demo-sacred-image"><img src={themePhotos[0]} alt={copy.sacredMoment}/><span>{copy.madeForEachOther}</span></div><p>{copy.popPhoto}</p></section>

        <section className="demo-paper-card demo-gallery-card demo-reveal"><span className="demo-section-eyebrow">{copy.gallery}</span><div className="demo-gallery-frame"><button aria-label={galleryLabels[0]} onClick={() => setPhotoIndex((index) => (index + themePhotos.length - 1) % themePhotos.length)}>‹</button><img src={themePhotos[photoIndex]} alt={`${copy.gallery} ${photoIndex + 1}`}/><button aria-label={galleryLabels[1]} onClick={() => setPhotoIndex((index) => (index + 1) % themePhotos.length)}>›</button></div><div className="demo-gallery-dots">{themePhotos.map((_, index) => <button key={index} aria-label={`${copy.gallery} ${index + 1}`} className={photoIndex === index ? 'active' : ''} onClick={() => setPhotoIndex(index)} />)}</div></section>

        <section className="demo-paper-card demo-venue-card demo-reveal"><span className="demo-section-eyebrow">{copy.venue}</span><h2>{sample.venue}</h2><p>{mapAddress}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapAddress)}`} target="_blank" rel="noreferrer">{copy.map}</a></section>

        <section id="demo-blessings" className="demo-paper-card demo-blessings-card demo-reveal"><span className="demo-section-eyebrow">{copy.blessingsTitle}</span><h2>{copy.leaveBlessing}</h2><p>{copy.blessingIntro}</p>
          <form onSubmit={submitBlessing} className="demo-blessing-form"><label htmlFor="demo-name">{copy.yourName}</label><input id="demo-name" value={blessingName} onChange={(event) => setBlessingName(event.target.value)} required maxLength={80} placeholder={copy.yourName}/><label htmlFor="demo-message">{copy.yourMessage}</label><textarea id="demo-message" rows={4} value={blessingMessage} onChange={(event) => setBlessingMessage(event.target.value)} required maxLength={1200} placeholder={copy.yourMessage}/><label className="demo-honeypot" aria-hidden="true">Leave this field blank<input name="website" tabIndex={-1} autoComplete="off"/></label><small>⚠️ {copy.publicNote}</small>{upiId && <><label htmlFor="demo-shagun">{copy.shagun}</label><div className="demo-shagun"><span>₹</span><input id="demo-shagun" type="number" min="1" step="1" value={shagunAmount} onChange={(event) => setShagunAmount(event.target.value)} placeholder="0"/></div>{upiPayHref && <a className="demo-upi-pay" href={upiPayHref}>{upiPayCopy[language] || upiPayCopy.English}</a>}</>}{blessingError&&<p role="alert" className="demo-error">{blessingError}</p>}<button disabled={submittingBlessing} className="demo-submit-blessing">{submittingBlessing ? 'Submitting…' : copy.submitBlessing}</button>{sent&&<div className="demo-success" role="status">{initialInvitation ? pendingBlessingCopy[language] || pendingBlessingCopy.English : copy.blessingAdded}</div>}</form>
          <h3 className="demo-ledger-title">{copy.ledger} &nbsp;({visibleBlessings.length})</h3><div className="demo-ledger">{visibleBlessings.map((blessing, index) => <article key={`${blessing.name}-${index}`}><b>{blessing.name}</b><p>{blessing.message}</p></article>)}</div>
        </section>
        <footer className="demo-footer demo-reveal">{bride.toUpperCase()} &amp; {groom.toUpperCase()} &nbsp; {copy.bestWishes}<br/><span>{copy.footer} <Link href="/">Vivaah</Link></span></footer>
      </div>}

      <div className="demo-floating-controls"><button aria-label={musicOn ? musicLabels[1] : musicLabels[0]} aria-pressed={musicOn} title={musicOn ? musicLabels[1] : musicLabels[0]} onClick={() => void toggleMusic()}>{musicOn ? '♫' : '♪'}</button><a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noreferrer">{copy.whatsapp}</a><button onClick={() => void copyInvitation()}>{copied ? copy.linkCopied : copy.copyLink}</button></div>
      <div className="demo-music-bars" aria-hidden="true">{[0,1,2,3,4].map((bar)=><i key={bar} className={musicOn?'playing':''}/>)}</div>
    </main>
  );
}
