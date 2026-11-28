'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useRef, useState } from 'react';

const base = 'https://getshaadilink.in';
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
const samples: Record<string, { names: [string, string]; date: string; city: string; venue: string; cover: string }> = {
  jaipur: { names: ['Karan', 'Aditi'], date: 'DECEMBER 8, 2026', city: 'UDAIPUR', venue: 'Royal Palace Resort', cover: `${base}/samples/couple1.jpg` },
  diya: { names: ['Kabir', 'Riya'], date: 'DECEMBER 12, 2026', city: 'MUMBAI', venue: 'Taj Palace', cover: `${base}/samples/couple2.jpg` },
  lotus: { names: ['Dev', 'Ishika'], date: 'NOVEMBER 18, 2026', city: 'BANGALORE', venue: 'Lalit Mandir', cover: `${base}/samples/couple_realistic.png` },
  elephant: { names: ['Aditi', 'Karan'], date: 'DECEMBER 11, 2026', city: 'UDAIPUR', venue: 'Royal Palace Resort', cover: `${base}/samples/couple_realistic.png` },
  thread: { names: ['Vikram', 'Pooja'], date: 'DECEMBER 14, 2026', city: 'HYDERABAD', venue: 'Grand Lawn', cover: `${base}/samples/flowers.jpg` },
  garland: { names: ['Siddharth', 'Neha'], date: 'DECEMBER 20, 2026', city: 'PUNE', venue: 'Hyatt Regency', cover: `${base}/samples/flowers.jpg` },
};

export default function DemoPreviewPage() {
  const [sample, setSample] = useState(samples.elephant);
  const [entered, setEntered] = useState(false);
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
  const audioContext = useRef<AudioContext | null>(null);
  const musicNodes = useRef<OscillatorNode[]>([]);
  const musicOutputNodes = useRef<AudioNode[]>([]);
  const musicTimer = useRef<number | null>(null);
  const openingTimer = useRef<number | null>(null);
  const [countdown, setCountdown] = useState([12, 7, 27, 30]);

  useEffect(() => {
    const theme = new URLSearchParams(window.location.search).get('theme');
    if (theme && samples[theme]) setSample(samples[theme]);
  }, []);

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
    if (musicTimer.current) window.clearInterval(musicTimer.current);
    if (openingTimer.current) window.clearTimeout(openingTimer.current);
    musicNodes.current.forEach((node) => { try { node.stop(); } catch { /* already stopped */ } });
    musicOutputNodes.current.forEach((node) => node.disconnect());
    void audioContext.current?.close();
  }, []);

  async function startMusic() {
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) { setMusicOn(true); return; }
    const context = audioContext.current ?? new AudioContextClass();
    audioContext.current = context;
    await context.resume();
    const master = context.createGain();
    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.gain.exponentialRampToValueAtTime(0.34, context.currentTime + 1.2);
    const warmth = context.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.value = 2400;
    warmth.connect(master).connect(context.destination);
    musicOutputNodes.current = [warmth, master];

    // A soft tanpura-like bed replaces the old staccato, metronomic beeps.
    [146.83, 220, 293.66].forEach((frequency, index) => {
      const drone = context.createOscillator();
      const gain = context.createGain();
      drone.type = index === 0 ? 'sine' : 'triangle';
      drone.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.055 : 0.018;
      drone.connect(gain).connect(warmth);
      drone.start();
      musicNodes.current.push(drone);
      musicOutputNodes.current.push(gain);
    });

    // Slow, breathy phrases leave space between notes and have no drum pulse.
    const phrases = [
      [440, 523.25, 587.33, 659.25, 587.33, 523.25, 493.88],
      [440, 493.88, 523.25, 587.33, 523.25, 493.88, 440],
    ];
    let phraseNumber = 0;
    const playPhrase = () => {
      const phrase = phrases[phraseNumber++ % phrases.length];
      const phraseStart = context.currentTime + 0.08;
      phrase.forEach((frequency, index) => {
        const startAt = phraseStart + index * 1.48;
        const noteLength = 1.9;
        const oscillator = context.createOscillator();
        const envelope = context.createGain();
        const vibrato = context.createOscillator();
        const vibratoDepth = context.createGain();
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, startAt);
        oscillator.frequency.linearRampToValueAtTime(frequency * 1.012, startAt + 0.55);
        oscillator.frequency.linearRampToValueAtTime(frequency, startAt + noteLength);
        vibrato.type = 'sine';
        vibrato.frequency.value = 4.8;
        vibratoDepth.gain.value = 2.5;
        vibrato.connect(vibratoDepth).connect(oscillator.detune);
        envelope.gain.setValueAtTime(0.0001, startAt);
        envelope.gain.exponentialRampToValueAtTime(0.075, startAt + 0.42);
        envelope.gain.setValueAtTime(0.075, startAt + 1.08);
        envelope.gain.exponentialRampToValueAtTime(0.0001, startAt + noteLength);
        oscillator.connect(envelope).connect(warmth);
        oscillator.start(startAt);
        vibrato.start(startAt);
        oscillator.stop(startAt + noteLength + 0.04);
        vibrato.stop(startAt + noteLength + 0.04);
        musicNodes.current.push(oscillator, vibrato);
        oscillator.onended = () => { musicNodes.current = musicNodes.current.filter((node) => node !== oscillator); oscillator.disconnect(); envelope.disconnect(); };
        vibrato.onended = () => { musicNodes.current = musicNodes.current.filter((node) => node !== vibrato); vibrato.disconnect(); vibratoDepth.disconnect(); };
      });
    };

    playPhrase();
    musicTimer.current = window.setInterval(playPhrase, 11_200);
    setMusicOn(true);
  }

  function stopMusic() {
    if (musicTimer.current) window.clearInterval(musicTimer.current);
    musicTimer.current = null;
    musicNodes.current.forEach((node) => { try { node.stop(); } catch { /* already stopped */ } });
    musicNodes.current = [];
    musicOutputNodes.current.forEach((node) => node.disconnect());
    musicOutputNodes.current = [];
    setMusicOn(false);
  }

  async function toggleMusic() {
    if (musicOn) stopMusic();
    else await startMusic();
  }

  async function openPalace() {
    if (opening) return;
    setOpening(true);
    if (!musicOn) await startMusic();
    openingTimer.current = window.setTimeout(() => {
      setEntered(true);
      setOpening(false);
    }, 1150);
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

  return (
    <main className={`demo-page ${entered ? 'demo-entered' : ''} ${paperStage ? 'demo-paper-stage' : ''} ${opening ? 'demo-opening' : ''}`}>
      <div className="demo-preview-bar"><span>💡 &nbsp; LIVE PREVIEW MODE (SAVE 40% ACTIVE)</span><Link href="/" className="demo-close">✕ Close Preview</Link></div>

      {!entered ? <section className="demo-cover-wrap" aria-label="Wedding invitation cover preview">
        <div className="demo-cover-card">
          <div className="demo-cover-photo" style={{ backgroundImage: `linear-gradient(180deg,rgba(28,18,13,.05),rgba(20,12,10,.17) 48%,rgba(33,14,8,.16)),url(${sample.cover})` }} />
          <div className="demo-palace-doors" aria-hidden="true"><span className="demo-palace-door left"/><span className="demo-palace-door right"/></div>
          <div className="demo-cover-glass">
            <div className="demo-cover-kicker">✦ YOU&apos;RE INVITED ✦</div>
            <h1>{bride}</h1><span className="demo-weds">WEDS</span><h1>{groom}</h1>
            <div className="demo-countdown" aria-label="Wedding countdown">{countdown.map((value,index)=><span key={index}><b>{String(value).padStart(index===0?3:2,'0')}</b><small>{['DAYS','HRS','MIN','SEC'][index]}</small></span>).flatMap((item,index)=>index===countdown.length-1?[item]:[item,<i key={`sep-${index}`}>:</i>])}</div>
            <button className="demo-enter-button" disabled={opening} onClick={() => void openPalace()}>{opening ? '✦ UNVEILING INVITATION...' : '🚪 OPEN PALACE DOORS'}</button>
          </div>
          <div className="demo-cover-bottom">📍 {sample.date} &nbsp; • &nbsp; {sample.city}</div>
        </div>
        <div className="demo-watermark">▦ GETSHAADILINK.IN</div>
      </section> : <div className="demo-invitation">
        <section className="demo-welcome-card">
          <span className="demo-ornament">囍</span>
          <h1>{bride} <i>WEDS</i> {groom}</h1>
          <p>“ Two souls, one beautiful journey, a lifetime of love ”</p>
          <a href="#demo-events">SCROLL TO EXPLORE ↓</a>
        </section>

        <section className="demo-paper-card demo-lagna">
          <span className="demo-section-eyebrow">LAGNA PATRIKA</span>
          <h2>With the blessings of the divine<br/>and the love of our families</h2>
          <div className="demo-divider">✦ &nbsp; ॐ &nbsp; ✦</div>
          <p><b>BRIDE&apos;S PARENTS:</b><br/>Smt. Shaila &amp; Sri. Shivakumar Sharma</p>
          <p><b>GROOM&apos;S PARENTS:</b><br/>Smt. Pushpa &amp; Sri. Rajashekar Kapoor</p>
          <p><b>GREETINGS &amp; BLESSINGS:</b><br/>With the blessings of the divine and the love of our families</p>
        </section>

        <section id="demo-events" className="demo-paper-card demo-event-card">
          <span className="demo-section-eyebrow">OUR EVENTS</span>
          {events.map(([icon, title, time, description]) => <article className="demo-event" key={title}>
            <span className="demo-event-icon">{icon}</span>
            <div><h3>{title}</h3><b>{time}</b><p>{description}</p>
              <a href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`${title} — Aditi & Karan`)}&details=${encodeURIComponent(`Join us in celebrating our wedding event ${title} at Royal Palace Resort, Udaipur.`)}&location=${encodeURIComponent('Royal Palace Resort, Lake Palace Road, Udaipur, Rajasthan 313001')}`} target="_blank" rel="noreferrer">🗓️ ADD TO CALENDAR</a>
            </div>
          </article>)}
        </section>

        <section className="demo-paper-card demo-story-card"><span className="demo-section-eyebrow">OUR STORY</span><p>“ We first met on a beautiful afternoon, sharing a quiet moment and a smile. What began as an accidental meeting soon blossomed into a wonderful journey of shared dreams, laughter, and support. Today, we are taking our most beautiful step forward, together. ”</p></section>

        <section className="demo-paper-card demo-couple-card"><span className="demo-section-eyebrow">MEET THE COUPLE</span><div className="demo-flower-row" aria-hidden="true">🧡 💛 🧡 💛 🧡 💛 🧡 💛 🧡</div><div className="demo-couple-photos"><figure><img src={photos[1]} alt="Karan"/><figcaption>Karan</figcaption></figure><figure><img src={photos[2]} alt="Aditi"/><figcaption>Aditi</figcaption></figure></div><b className="demo-together">💖 ROYAL UNION</b><p className="demo-romance">SCROLL TO WALK UNDER CANOPY<br/>HOPELESS ROMANTICS · SOUL MATES · BEST FRIENDS · FOREVER &amp; ALWAYS</p></section>

        <section className="demo-paper-card demo-sacred-card"><span className="demo-section-eyebrow">OUR SACRED MOMENT</span><div className="demo-sacred-image"><img src={photos[0]} alt="Couple Sacred Moment"/><span>Made for Each Other</span></div><p>SCROLL TO POP PHOTO OUT OF FRAME</p></section>

        <section className="demo-paper-card demo-gallery-card"><span className="demo-section-eyebrow">OUR GALLERY</span><div className="demo-gallery-frame"><button aria-label="Previous slide" onClick={() => setPhotoIndex((index) => (index + photos.length - 1) % photos.length)}>‹</button><img src={photos[photoIndex]} alt={`Couple Moment ${photoIndex + 1}`}/><button aria-label="Next slide" onClick={() => setPhotoIndex((index) => (index + 1) % photos.length)}>›</button></div><div className="demo-gallery-dots">{photos.map((_, index) => <button key={index} aria-label={`Go to slide ${index + 1}`} className={photoIndex === index ? 'active' : ''} onClick={() => setPhotoIndex(index)} />)}</div></section>

        <section className="demo-paper-card demo-venue-card"><span className="demo-section-eyebrow">VENUE</span><h2>{sample.venue}</h2><p>Lake Palace Road, {sample.city}, Rajasthan 313001</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${sample.venue} ${sample.city} Rajasthan 313001`)}`} target="_blank" rel="noreferrer">📍 OPEN IN GOOGLE MAPS</a></section>

        <section id="demo-blessings" className="demo-paper-card demo-blessings-card"><span className="demo-section-eyebrow">BLESSINGS &amp; SHAGUN</span><h2>Leave a Heartfelt Blessing</h2><p>Write your loving wishes for our happy journey. Your greetings will instantly display on our blessings wall below!</p>
          <form onSubmit={submitBlessing} className="demo-blessing-form"><label htmlFor="demo-name">YOUR NAME</label><input id="demo-name" value={blessingName} onChange={(event) => setBlessingName(event.target.value)} required placeholder="Your name"/><label htmlFor="demo-message">YOUR BLESSING MESSAGE</label><textarea id="demo-message" rows={4} value={blessingMessage} onChange={(event) => setBlessingMessage(event.target.value)} required placeholder="Write a heartfelt wish..."/><small>⚠️ Note: Your wish and name will be displayed publicly on this invitation wall for all guests to see.</small><label htmlFor="demo-shagun">🎁 ADD AN OPTIONAL SHAGUN GIFT</label><div className="demo-shagun"><span>₹</span><input id="demo-shagun" type="number" min="0" step="1" placeholder="0"/></div><button className="demo-submit-blessing">✨ SUBMIT BLESSING TO WALL</button>{sent&&<div className="demo-success" role="status">Your blessing was added to the preview wall.</div>}</form>
          <h3 className="demo-ledger-title">📜 BLESSINGS LEDGER &nbsp;({blessings.length})</h3><div className="demo-ledger">{blessings.map((blessing, index) => <article key={`${blessing.name}-${index}`}><b>{blessing.name}</b><p>{blessing.message}</p></article>)}</div>
        </section>
        <footer className="demo-footer">ADITI &amp; KARAN &nbsp; WITH BEST WISHES 🙏<br/><span>Beautiful wedding websites crafted with ❤️ by <Link href="/">GetShaadilink.in</Link></span></footer>
      </div>}

      <div className="demo-floating-controls"><button aria-label={musicOn ? 'Pause music' : 'Play wedding music'} aria-pressed={musicOn} title={musicOn?'Pause music':'Play wedding music'} onClick={() => void toggleMusic()}>{musicOn ? '♫' : '♪'}</button><a href={`https://wa.me/?text=${shareText}`} target="_blank" rel="noreferrer">WHATSAPP INVITE</a><button onClick={() => void copyInvitation()}>{copied ? 'LINK COPIED ✓' : 'COPY LINK'}</button></div>
      <div className="demo-music-bars" aria-hidden="true">{[0,1,2,3,4].map((bar)=><i key={bar} className={musicOn?'playing':''}/>)}</div>
    </main>
  );
}
