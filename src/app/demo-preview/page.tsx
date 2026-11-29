'use client';

import Link from 'next/link';
import { CSSProperties, FormEvent, useEffect, useRef, useState } from 'react';

const base = 'https://getshaadilink.in';
const themeMusic: Record<ThemeId, string> = {
  jaipur: '/audio/theme-music/main_shayar_to_nahin.mp3',
  diya: '/audio/theme-music/janam_janam_ka_saath_hai.mp3',
  lotus: '/audio/theme-music/gaata_rahe_mera_dil.mp3',
  elephant: '/audio/theme-music/pal_pal_dil_ke_paas.mp3',
  thread: '/audio/theme-music/ek_pyar_ka_nagma_hai.mp3',
  garland: '/audio/theme-music/aaja_sanam_madhur_chandni.mp3',
};
const photos = [
  `${base}/samples/couple_realistic.png`,
  `${base}/samples/couple1.jpg`,
  `${base}/samples/couple2.jpg`,
  `${base}/samples/mandap.jpg`,
];
const events = [
  ['🌿', 'Mehendi Ceremony', 'Dec 11, 2026 · 02:00 PM', 'Henna artistry, botanical scent, and afternoon light.'],
  ['🌼', 'Haldi Ceremony', 'Dec 11, 2026 · 10:00 AM', 'Golden hues, saffron paste, and laughter in the morning air.'],
  ['🔔', 'Wedding Ceremony', 'Dec 12, 2026 · 06:30 PM', 'Sacred vows, sounds of Shehnai, and family blessings under the stars.'],
];
type ThemeId = 'jaipur' | 'diya' | 'lotus' | 'elephant' | 'thread' | 'garland';
type DemoSample = { id: ThemeId; names: [string, string]; date: string; city: string; venue: string; cover: string; accent: string; ink: string; glass: string; wash: string; paper: string; paperLine: string };
const samples: Record<ThemeId, DemoSample> = {
  jaipur: { id:'jaipur', names: ['Karan', 'Aditi'], date: 'DECEMBER 8, 2026', city: 'UDAIPUR', venue: 'Royal Palace Resort', cover: `${base}/samples/couple1.jpg`, accent:'#8a3a1a', ink:'#fff9ef', glass:'rgba(87,38,25,.23)', wash:'rgba(112,44,31,.1)', paper:'#fff6ee', paperLine:'#efd3c4' },
  diya: { id:'diya', names: ['Kabir', 'Riya'], date: 'DECEMBER 12, 2026', city: 'MUMBAI', venue: 'Taj Palace', cover: `${base}/samples/couple2.jpg`, accent:'#d49b35', ink:'#fff7e5', glass:'rgba(9,4,21,.38)', wash:'rgba(9,4,21,.58)', paper:'#f7f1ff', paperLine:'#d9cce8' },
  lotus: { id:'lotus', names: ['Dev', 'Ishika'], date: 'NOVEMBER 18, 2026', city: 'BANGALORE', venue: 'Lalit Mandir', cover: `${base}/samples/couple_realistic.png`, accent:'#8a3a1a', ink:'#653b2c', glass:'rgba(255,250,244,.32)', wash:'rgba(245,238,226,.18)', paper:'#faf8f5', paperLine:'#e8e0d5' },
  elephant: { id:'elephant', names: ['Aditi', 'Karan'], date: 'DECEMBER 11, 2026', city: 'UDAIPUR', venue: 'Royal Palace Resort', cover: `${base}/samples/couple_realistic.png`, accent:'#986b41', ink:'#68462e', glass:'rgba(255,250,242,.32)', wash:'rgba(84,53,31,.13)', paper:'#faf6f0', paperLine:'#e5d6c4' },
  thread: { id:'thread', names: ['Vikram', 'Pooja'], date: 'DECEMBER 14, 2026', city: 'HYDERABAD', venue: 'Grand Lawn', cover: `${base}/samples/flowers.jpg`, accent:'#ad2828', ink:'#702622', glass:'rgba(255,247,242,.34)', wash:'rgba(129,25,27,.12)', paper:'#fff5f2', paperLine:'#f0d5cd' },
  garland: { id:'garland', names: ['Siddharth', 'Neha'], date: 'DECEMBER 20, 2026', city: 'PUNE', venue: 'Hyatt Regency', cover: `${base}/samples/flowers.jpg`, accent:'#df741a', ink:'#634324', glass:'rgba(248,255,244,.32)', wash:'rgba(19,76,43,.2)', paper:'#f4f9ef', paperLine:'#d7e2ce' },
};

export default function DemoPreviewPage() {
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
  const [musicOn, setMusicOn] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [blessingName, setBlessingName] = useState('');
  const [blessingMessage, setBlessingMessage] = useState('');
  const [blessings, setBlessings] = useState([
    { name: 'Uncle Suresh & Family', message: 'Congratulations Aditi and Karan! Wishing you both a lifetime of absolute joy and prosperity! 🌸' },
    { name: 'Rohit & Shruti (Friends)', message: 'Can’t wait to dance at the Sangeet! Super happy for you both, Karan and Aditi! 🕺💃' },
  ]);
  const [sent, setSent] = useState(false);
  const musicAudio = useRef<HTMLAudioElement | null>(null);
  const openingTimer = useRef<number | null>(null);
  const [countdown, setCountdown] = useState([12, 7, 27, 30]);
  const themePhotos = [sample.cover, ...photos.filter((photo) => photo !== sample.cover)].slice(0, 4);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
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
      if (Array.isArray(draft.timeline)) setCustomEvents(draft.timeline.filter((value): value is string => typeof value === 'string' && value.trim().length > 0));
    } catch {
      localStorage.removeItem('vivaah-pending-invitation');
    }
  }, []);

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
    const updateStage = () => setPaperStage(window.scrollY > window.innerHeight * 0.72);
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
    if (!audio) return;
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

  async function openPalace() {
    if (opening) return;
    setOpening(true);
    void playReferenceMusic();
    setEntered(true);
    openingTimer.current = window.setTimeout(() => {
      setOpening(false);
      setCoverVisible(false);
    }, 1250);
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

  function submitBlessing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!blessingName.trim() || !blessingMessage.trim()) return;
    setBlessings((current) => [{ name: blessingName.trim(), message: blessingMessage.trim() }, ...current]);
    setBlessingName('');
    setBlessingMessage('');
    setSent(true);
    window.setTimeout(() => setSent(false), 2400);
  }

  const [bride, groom] = sample.names;
  const shareText = encodeURIComponent(`You are invited to celebrate ${bride} & ${groom}’s wedding!`);
  const translated: Record<string, { invited: string; weds: string; days: string; hours: string; minutes: string; seconds: string; story: string; events: string; brideParents: string; groomParents: string; greeting: string }> = {
    English: { invited:"YOU'RE INVITED", weds:'WEDS', days:'DAYS', hours:'HRS', minutes:'MIN', seconds:'SEC', story:'OUR STORY', events:'OUR EVENTS', brideParents:"BRIDE'S PARENTS", groomParents:"GROOM'S PARENTS", greeting:'GREETINGS & BLESSINGS' },
    Hindi: { invited:'आप आमंत्रित हैं', weds:'विवाह', days:'दिन', hours:'घंटे', minutes:'मिनट', seconds:'सेकंड', story:'हमारी कहानी', events:'हमारे कार्यक्रम', brideParents:'वधू के माता-पिता', groomParents:'वर के माता-पिता', greeting:'शुभकामनाएँ और आशीर्वाद' },
    Kannada: { invited:'ನಿಮಗೆ ಆಹ್ವಾನ', weds:'ವಿವಾಹ', days:'ದಿನಗಳು', hours:'ಗಂಟೆ', minutes:'ನಿಮಿಷ', seconds:'ಸೆಕೆಂಡ್', story:'ನಮ್ಮ ಕಥೆ', events:'ನಮ್ಮ ಕಾರ್ಯಕ್ರಮಗಳು', brideParents:'ವಧುವಿನ ಪೋಷಕರು', groomParents:'ವರನ ಪೋಷಕರು', greeting:'ಶುಭಾಶಯಗಳು ಮತ್ತು ಆಶೀರ್ವಾದ' },
    Tamil: { invited:'உங்களுக்கு அழைப்பு', weds:'திருமணம்', days:'நாட்கள்', hours:'மணி', minutes:'நிமிடம்', seconds:'விநாடி', story:'எங்கள் கதை', events:'எங்கள் நிகழ்வுகள்', brideParents:'மணமகளின் பெற்றோர்', groomParents:'மணமகனின் பெற்றோர்', greeting:'வாழ்த்துகளும் ஆசீர்வாதங்களும்' },
    Telugu: { invited:'మీకు ఆహ్వానం', weds:'వివాహం', days:'రోజులు', hours:'గంటలు', minutes:'నిమిషాలు', seconds:'సెకన్లు', story:'మా కథ', events:'మా వేడుకలు', brideParents:'వధువు తల్లిదండ్రులు', groomParents:'వరుడి తల్లిదండ్రులు', greeting:'శుభాకాంక్షలు మరియు ఆశీర్వాదాలు' },
    Malayalam: { invited:'നിങ്ങൾക്ക് ക്ഷണം', weds:'വിവാഹം', days:'ദിവസങ്ങൾ', hours:'മണിക്കൂർ', minutes:'മിനിറ്റ്', seconds:'സെക്കൻഡ്', story:'ഞങ്ങളുടെ കഥ', events:'ഞങ്ങളുടെ ആഘോഷങ്ങൾ', brideParents:'വധുവിന്റെ മാതാപിതാക്കൾ', groomParents:'വരന്റെ മാതാപിതാക്കൾ', greeting:'ആശംസകളും അനുഗ്രഹങ്ങളും' },
  };
  const copy = translated[language] ?? translated.English;

  return (
    <main className={`demo-page ${entered ? 'demo-entered' : ''} ${paperStage ? 'demo-paper-stage' : ''} ${opening ? 'demo-opening' : ''}`} data-theme={sample.id} style={{ '--demo-accent':sample.accent, '--demo-ink':sample.ink, '--demo-glass':sample.glass, '--demo-wash':sample.wash, '--demo-paper':sample.paper, '--demo-paper-line':sample.paperLine, '--demo-scene': `url("${sample.cover}")` } as CSSProperties}>
      <div className="demo-preview-bar"><span>💡 &nbsp; FREE LIVE PREVIEW — NO LOGIN REQUIRED</span><div className="demo-preview-actions"><Link href="/register?intent=save" className="demo-save-link" title="Sign in or create an account to save your invitation">SAVE YOUR INVITATION · SIGN IN TO SAVE</Link><Link href="/" className="demo-close">✕ Close Preview</Link></div></div>
      <audio ref={musicAudio} src={themeMusic[sample.id]} preload="none" loop />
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
            {sample.id === 'garland' && <div className="demo-garland-motif"><span>🌼 🌿 🌼 🌿 🌼</span></div>}
          </div>
          <div className="demo-cover-glass">
            <div className="demo-cover-kicker">✦ {copy.invited} ✦</div>
            <h1>{bride}</h1><span className="demo-weds">{copy.weds}</span><h1>{groom}</h1>
            <div className="demo-countdown" aria-label="Wedding countdown">{countdown.map((value,index)=><span key={index}><b>{String(value).padStart(index===0?3:2,'0')}</b><small>{[copy.days,copy.hours,copy.minutes,copy.seconds][index]}</small></span>).flatMap((item,index)=>index===countdown.length-1?[item]:[item,<i key={`sep-${index}`}>:</i>])}</div>
            <button className="demo-enter-button" disabled={opening} onClick={() => void openPalace()}>{opening ? '✦ UNVEILING INVITATION...' : '🚪 OPEN PALACE DOORS'}</button>
          </div>
          <div className="demo-cover-bottom">📍 {sample.date} &nbsp; • &nbsp; {sample.city}</div>
        </div>
        <div className="demo-watermark">▦ GETSHAADILINK.IN</div>
      </section>}
      {entered && <div className="demo-invitation">
        <section className="demo-welcome-card demo-reveal">
          <span className="demo-ornament">囍</span>
          <h1>{bride} <i>WEDS</i> {groom}</h1>
          <p>“ Two souls, one beautiful journey, a lifetime of love ”</p>
          <a href="#demo-events">SCROLL TO EXPLORE ↓</a>
        </section>

        <section className="demo-paper-card demo-lagna demo-reveal">
          <span className="demo-section-eyebrow">{greeting === 'With the blessings of the divine and the love of our families' ? 'LAGNA PATRIKA' : greeting.toUpperCase()}</span>
          <h2>{greeting}</h2>
          <div className="demo-divider">✦ &nbsp; ॐ &nbsp; ✦</div>
          {(brideParents || groomParents) && <><p><b>{copy.brideParents}:</b><br/>{brideParents}</p><p><b>{copy.groomParents}:</b><br/>{groomParents}</p></>}
          <p><b>{copy.greeting}:</b><br/>{greeting}</p>
        </section>

        <section id="demo-events" className="demo-paper-card demo-event-card demo-reveal">
          <span className="demo-section-eyebrow">{copy.events}</span>
          {(customEvents.length ? customEvents.map((title, index) => [events[index % events.length][0], title, '', ''] as string[]) : events).map(([icon, title, time, description]) => <article className="demo-event" key={title}>
            <span className="demo-event-icon">{icon}</span>
            <div><h3>{title}</h3><b>{time}</b><p>{description}</p>
              <a href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${title} — Aditi & Karan`)}&details=${encodeURIComponent(`Join us in celebrating our wedding event ${title} at Royal Palace Resort, Udaipur.`)}&location=${encodeURIComponent('Royal Palace Resort, Lake Palace Road, Udaipur, Rajasthan 313001')}`} target="_blank" rel="noreferrer">🗓️ ADD TO CALENDAR</a>
            </div>
          </article>)}
        </section>

        <section className="demo-paper-card demo-story-card demo-reveal"><span className="demo-section-eyebrow">{copy.story}</span><p>“ {customStory || 'We first met on a beautiful afternoon, sharing a quiet moment and a smile. What began as an accidental meeting soon blossomed into a wonderful journey of shared dreams, laughter, and support. Today, we are taking our most beautiful step forward, together.'} ”</p></section>

        <section className="demo-paper-card demo-couple-card demo-reveal"><span className="demo-section-eyebrow">MEET THE COUPLE</span><div className="demo-flower-row" aria-hidden="true">🧡 💛 🧡 💛 🧡 💛 🧡 💛 🧡</div><div className="demo-couple-photos"><figure><img src={themePhotos[1]} alt={bride}/><figcaption>{bride}</figcaption></figure><figure><img src={themePhotos[2]} alt={groom}/><figcaption>{groom}</figcaption></figure></div><b className="demo-together">💖 ROYAL UNION</b><p className="demo-romance">SCROLL TO WALK UNDER CANOPY<br/>HOPELESS ROMANTICS · SOUL MATES · BEST FRIENDS · FOREVER &amp; ALWAYS</p></section>

        <section className="demo-paper-card demo-sacred-card demo-reveal"><span className="demo-section-eyebrow">OUR SACRED MOMENT</span><div className="demo-sacred-image"><img src={themePhotos[0]} alt="Couple Sacred Moment"/><span>Made for Each Other</span></div><p>SCROLL TO POP PHOTO OUT OF FRAME</p></section>

        <section className="demo-paper-card demo-gallery-card demo-reveal"><span className="demo-section-eyebrow">OUR GALLERY</span><div className="demo-gallery-frame"><button aria-label="Previous slide" onClick={() => setPhotoIndex((index) => (index + themePhotos.length - 1) % themePhotos.length)}>‹</button><img src={themePhotos[photoIndex]} alt={`Couple Moment ${photoIndex + 1}`}/><button aria-label="Next slide" onClick={() => setPhotoIndex((index) => (index + 1) % themePhotos.length)}>›</button></div><div className="demo-gallery-dots">{themePhotos.map((_, index) => <button key={index} aria-label={`Go to slide ${index + 1}`} className={photoIndex === index ? 'active' : ''} onClick={() => setPhotoIndex(index)} />)}</div></section>

        <section className="demo-paper-card demo-venue-card demo-reveal"><span className="demo-section-eyebrow">VENUE</span><h2>{sample.venue}</h2><p>Lake Palace Road, {sample.city}, Rajasthan 313001</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${sample.venue} ${sample.city} Rajasthan 313001`)}`} target="_blank" rel="noreferrer">📍 OPEN IN GOOGLE MAPS</a></section>

        <section id="demo-blessings" className="demo-paper-card demo-blessings-card demo-reveal"><span className="demo-section-eyebrow">BLESSINGS &amp; SHAGUN</span><h2>Leave a Heartfelt Blessing</h2><p>Write your loving wishes for our happy journey. Your greetings will instantly display on our blessings wall below!</p>
          <form onSubmit={submitBlessing} className="demo-blessing-form"><label htmlFor="demo-name">YOUR NAME</label><input id="demo-name" value={blessingName} onChange={(event) => setBlessingName(event.target.value)} required placeholder="Your name"/><label htmlFor="demo-message">YOUR BLESSING MESSAGE</label><textarea id="demo-message" rows={4} value={blessingMessage} onChange={(event) => setBlessingMessage(event.target.value)} required placeholder="Write a heartfelt wish..."/><small>⚠️ Note: Your wish and name will be displayed publicly on this invitation wall for all guests to see.</small><label htmlFor="demo-shagun">🎁 ADD AN OPTIONAL SHAGUN GIFT</label><div className="demo-shagun"><span>₹</span><input id="demo-shagun" type="number" min="0" step="1" placeholder="0"/></div><button className="demo-submit-blessing">✨ SUBMIT BLESSING TO WALL</button>{sent&&<div className="demo-success" role="status">Your blessing was added to the preview wall.</div>}</form>
          <h3 className="demo-ledger-title">📜 BLESSINGS LEDGER &nbsp;({blessings.length})</h3><div className="demo-ledger">{blessings.map((blessing, index) => <article key={`${blessing.name}-${index}`}><b>{blessing.name}</b><p>{blessing.message}</p></article>)}</div>
        </section>
        <footer className="demo-footer demo-reveal">{bride.toUpperCase()} &amp; {groom.toUpperCase()} &nbsp; WITH BEST WISHES 🙏<br/><span>Beautiful wedding websites crafted with ❤️ by <Link href="/">GetShaadilink.in</Link></span></footer>
      </div>}

      <div className="demo-floating-controls"><button aria-label={musicOn ? 'Pause original wedding music' : 'Play original wedding music'} aria-pressed={musicOn} title={musicOn?'Pause original wedding music':'Play original wedding music'} onClick={() => void toggleMusic()}>{musicOn ? '♫' : '♪'}</button><a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noreferrer">WHATSAPP INVITE</a><button onClick={() => void copyInvitation()}>{copied ? 'LINK COPIED ✓' : 'COPY LINK'}</button></div>
      <div className="demo-music-bars" aria-hidden="true">{[0,1,2,3,4].map((bar)=><i key={bar} className={musicOn?'playing':''}/>)}</div>
    </main>
  );
}
