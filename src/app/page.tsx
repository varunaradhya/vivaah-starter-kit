'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';

const base = 'https://getshaadilink.in';
const languages = [
  ['🇬🇧 English', 'English'], ['ಕನ್ನಡ', 'Kannada'], ['हिंदी', 'Hindi'],
  ['தமிழ்', 'Tamil'], ['తెలుగు', 'Telugu'], ['മലയാളം', 'Malayalam'],
];
const themes = [
  { id:'jaipur', tag:'ROYAL', title:'Royal Palace', subtitle:'Soft pastels and palace architecture, made for royalty.', names:['Karan','Aditi'], place:'UDAIPUR, RAJASTHAN', date:'DECEMBER 8, 2026', story:'They met during a beautiful winter evening. What began as a simple friendship soon bloomed into a deep, everlasting love.', images:['/samples/couple1.jpg','/samples/couple2.jpg'], events:['Haldi Rasam','Sangeet Night','Shubh Vivah'], symbol:'🏵️' },
  { id:'diya', tag:'MIDNIGHT', title:'Midnight Diya', subtitle:'A grand night celebration with deep tones and regal lights.', names:['Kabir','Riya'], place:'TAJ PALACE, MUMBAI', date:'DECEMBER 12, 2026', story:'A beautiful journey that started with a simple, unexpected meeting. Years of shared dreams, laughter, and support later, they decided to start their forever.', images:['/samples/couple2.jpg','/samples/mandap.jpg'], events:['Haldi Ceremony','Sangeet Night','Wedding Ceremony'], symbol:'🪔' },
  { id:'lotus', tag:'TEMPLE', title:'Temple Lotus', subtitle:'Minimal, refined, and quietly luxurious temple gates.', names:['Dev','Ishika'], place:'LALIT MANDIR, BANGALORE', date:'NOVEMBER 18, 2026', story:'Woven together with trust, laughter, and endless conversations under temple arches. Five years of shared dreams culminate here.', images:['/samples/couple_realistic.png','/samples/flowers.jpg'], events:['Haldi Ceremony','Sangeet Night','Wedding Ceremony'], symbol:'🪷' },
  { id:'elephant', tag:'ROYAL', title:'Royal Elephant', subtitle:'Carved sandstone windows, lush marigolds, and peacocks.', names:['Arjun','Priyanka'], place:'FORT HERITAGE, JAIPUR', date:'DECEMBER 28, 2026', story:'Under the starlit sky of Rajasthan, surrounded by heritage domes and music, they promised each other a lifetime of adventures.', images:['/samples/couple1.jpg','/samples/mandap.jpg'], events:['Haldi Rasam','Sangeet Night','Shubh Vivah'], symbol:'🦚' },
  { id:'thread', tag:'SACRED', title:'Sacred Knot', subtitle:'Classic red and yellow cotton tassels with swinging bells.', names:['Vikram','Pooja'], place:'GRAND LAWN, HYDERABAD', date:'DECEMBER 14, 2026', story:'A bond woven with laughter, trust, and beautiful cotton threads of friendship. Together we choose to embark on our greatest adventure.', images:['/samples/flowers.jpg','/samples/couple2.jpg'], events:['Haldi Ceremony','Sangeet Night','Sacred Union'], symbol:'🔔' },
  { id:'garland', tag:'MARIGOLD', title:'Marigold Garland', subtitle:'Lush orange-yellow flowers, mango leaves, and paper diyas.', names:['Siddharth','Neha'], place:'HYATT REGENCY, PUNE', date:'DECEMBER 20, 2026', story:'Two souls, one beautiful journey. Together under marigold garlands we share our vow of laughter, partnership, and forever love.', images:['/samples/flowers.jpg','/samples/couple1.jpg'], events:['Haldi Ceremony','Sangeet Night','Vivah Sanskar'], symbol:'🌸' },
];
const reviews = [
  ['Rohan & Priya','Delhi','Sent the link to 300+ guests on WhatsApp. Everyone loved the music and directions.'],
  ['Ananya & Karthik','Bengaluru','Super easy to make on phone. Took less than 10 mins to set up.'],
  ['Siddharth & Meera','Mumbai','The Google Maps location was so helpful. No one called asking for directions.'],
  ['Aditya & Pooja','Pune','The opening animation looks very grand on mobile. Best digital card.'],
  ['Vikram & Neha','Hyderabad','Clean design and loaded fast on 4G. Friends asked where I made this.'],
  ['Rahul & Sneha','Jaipur','Photo gallery and countdown looked beautiful. Got so many compliments.'],
  ['Arjun & Divya','Chennai','No printing hassle, just shared the link. Smooth experience.'],
  ['Harsh & Riya','Ahmedabad','Changed our sangeet timing later and it updated instantly. Very handy!'],
  ['Manish & Kavya','Chandigarh','Shared in our family WhatsApp group, got instant warm replies.'],
  ['Suresh & Anita','Kolkata','Digital Shagun QR was very convenient for relatives out of town.'],
  ['Varun & Pooja','Lucknow','Venue map and timings in one link made it so simple for guests.'],
  ['Deepak & Ishita','Surat','Modern and classy. Way better than sending a PDF card.'],
  ['Karan & Aditi','Indore','My grandparents loved reading the invite in Hindi. Very nice touch.'],
  ['Gautam & Ritu','Kochi','Simple, fast, and worked smoothly on all our relatives’ phones.'],
  ['Prateek & Shweta','Bhopal','Loved the traditional music when tapping to open the card!'],
  ['Aman & Tanya','Gurugram','Made it while in a cab, live in 5 minutes. Amazing service.'],
  ['Kunal & Simran','Nagpur','All our cousins loved writing blessings directly on the live wall.'],
  ['Rohit & Neha','Patna','Best wedding invite tool. Saved so much time and effort.'],
];
const faqs = [
  ['Is it really free to build and preview my invitation?', 'Yes. Build your entire card, add your details, and preview it for free. The one-time ₹999 activation fee is only due when you are ready to publish your live link.'],
  ['What does the ₹999 payment include?', 'Your payment activates a shareable wedding link with lifetime hosting, unlimited edits, your photo gallery, RSVP registry, music, venue maps, guestbook and UPI Shagun.'],
  ['Can I edit my card after paying?', 'Yes. Update the wedding details, change themes, add gallery links and edit your timeline any time. There are no renewal fees.'],
  ['How do guests receive the invitation?', 'Share your personal invitation link through WhatsApp, Instagram, SMS or any messaging app. Guests open it in their browser without installing an app.'],
  ['What is the AI Love Story feature?', 'Write your story in simple words and the AI assistant can polish it into a cinematic narrative, with regional language support.'],
  ['How does the UPI Shagun gift system work?', 'Add your UPI ID so guests can send their blessings directly from your invitation. Guests choose an amount and pay using their UPI app.'],
  ['What if I need to change the wedding date?', 'You can update the date and all your other invitation details whenever you need to, even after sharing the live link.'],
  ['Is my personal information safe?', 'Your invitation details are used to create your wedding page. Account access is protected so you can return and manage your card.'],
];
const features = [
  ['🎵','Bollywood Instrumentals','Select from popular romantic Bollywood instrumental melodies to play in the background.'],
  ['🚪','Interactive Covers','Guests interact with elegant opening templates like arched doors, tasselled strings, or lighting lamps.'],
  ['📍','Google Maps Integration','Embed exact venue locations so guests can navigate directly using Google Maps with one tap.'],
  ['🎁','UPI Shagun Gift System','Receive monetary blessings directly to your account. Guests enter custom amounts to generate secure UPI QR codes.'],
  ['📜','Blessing Guestbook Wall','A live wedding guestbook wall where guests submit love notes that post dynamically.'],
  ['🔑','One-Time Pay, Lifetime Edits','Pay once. Update timings, parent details, change cover templates, or add drive links at any time for free.'],
];
const ticker = ['★ 4.9 STAR RATING','💍 116+ INVITATIONS CREATED','🎵 BOLLYWOOD INSTRUMENTAL MUSIC','🆓 100% FREE TO BUILD & PREVIEW','📍 GOOGLE MAPS INTEGRATION','💸 ₹999 ONE-TIME — NO RENEWALS','✏️ UNLIMITED LIFETIME EDITS','📜 LIVE GUESTBOOK BLESSINGS WALL','🎁 UPI SHAGUN GIFT SYSTEM'];

export default function Home() {
  const [language, setLanguage] = useState('English');
  const [heroThemeId, setHeroThemeId] = useState('jaipur');
  const [themeId, setThemeId] = useState('elephant');
  const [step, setStep] = useState(0);
  const [reviewStart, setReviewStart] = useState(0);
  const [bride, setBride] = useState('Aditi Sharma');
  const [groom, setGroom] = useState('Karan Singh');
  const [weddingDate, setWeddingDate] = useState('2026-12-11');
  const [city, setCity] = useState('Bengaluru');
  const [slug, setSlug] = useState('aditi-karan-wedding');
  const [venue, setVenue] = useState('');
  const [story, setStory] = useState('');
  const [events, setEvents] = useState(['Haldi Ceremony','Sangeet Night','Wedding Ceremony']);
  const [coverPhoto, setCoverPhoto] = useState('');
  const [demoOpen, setDemoOpen] = useState(false);
  const theme = themes.find((item) => item.id === themeId) ?? themes[1];
  const heroTheme = themes.find((item) => item.id === heroThemeId) ?? themes[0];
  const formattedDate = weddingDate ? new Date(`${weddingDate}T12:00:00`).toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'}) : 'Wedding date';

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  function updateEvent(index: number, value: string) {
    setEvents((current) => current.map((event,indexInList) => index === indexInList ? value : event));
  }

  return (
    <Layout title="GetShaadiLink – Create Free Digital Wedding Invitations">
      <main className="shaadi-page replica-home">
        <section className="ref-hero content-width">
          <div className="ref-hero-copy">
            <div className="ref-badge"><span>✨</span> PREMIUM DIGITAL WEDDING INVITATIONS</div>
            <h1 className="ref-title"><span>Create a Beautiful</span><span className="ref-title-gold">Digital Wedding Card</span><span>in 2 Minutes for Free</span></h1>
            <div className="ref-intro-copy">
              <p>Make a premium mobile-friendly wedding website to share with your guests. It comes with beautiful opening cover animations, traditional background music, Google Maps venue directions, RSVP forms, a live blessings wall, and direct UPI Shagun gift collections.</p>
              <p>It is 100% free to build and preview. You only pay a one-time activation fee of ₹999 when you are ready to publish it. Includes lifetime hosting with unlimited edits so you can change dates or themes anytime for free!</p>
            </div>
            <div className="ref-language-select"><span>READ INFO &amp; STEPS IN:</span><div>{languages.map(([label,name])=><button key={name} className={language===name?'selected':''} onClick={()=>setLanguage(name)}>{label}</button>)}</div></div>
            <div className="ref-benefits">{['100% Free to Build & Preview','Music, RSVP, Venue Maps & UPI','No Ads or Company Branding','Pay ₹999 Once for Lifetime Access'].map((label)=><span key={label}><b>✓</b>{label}</span>)}</div>
            <div className="ref-hero-actions"><a className="ref-primary-button" href="#form-container">CREATE YOUR FREE CARD</a><a className="ref-secondary-button" href="#designs">WATCH INTERACTIVE DEMO</a></div>
          </div>

          <div className="ref-hero-demo" aria-label="Interactive invitation preview">
            <div className="ref-demo-caption">CLICK TEMPLATE TAGS TO PREVIEW SCREENS</div>
            <div className={`ref-phone theme-${heroTheme.id}`}>
              <div className="ref-phone-notch"><span>● 12:00</span><span>◔ ▰</span></div>
              <div className="ref-phone-screen">
                <div className="ref-phone-top">CREATE INVITE</div>
                <div className="ref-phone-scroll">
                  <div className="ref-phone-step"><div className="ref-step-heading"><span>1</span>Add Details</div><label>BRIDE NAME <strong>{bride || 'Bride name'}</strong></label><label>GROOM NAME <strong>{groom || 'Groom name'}</strong></label></div>
                  <div className="ref-phone-step"><div className="ref-step-heading"><span>2</span>Select Theme</div><div className="ref-phone-theme-grid">{themes.slice(0,4).map((item)=><button key={item.id} className={item.id===heroThemeId?'active':''} aria-label={`Preview ${item.title}`} onClick={()=>setHeroThemeId(item.id)} style={{backgroundImage:`linear-gradient(0deg,rgba(15,8,27,.18),transparent),url(${base}${item.images[0]})`}} />)}</div></div>
                  <div className="ref-magic"><span className="ref-spinner"/><b>CREATING MAGIC...</b></div>
                  <div className="ref-mini-invite" style={{backgroundImage:`linear-gradient(0deg,rgba(15,5,22,.76),rgba(15,5,22,.08)),url(${base}${heroTheme.images[0]})`}}><small>{heroTheme.symbol} YOU&apos;RE INVITED ✦</small><strong>{bride.split(' ')[0] || 'Bride'}</strong><em>weds</em><strong>{groom.split(' ')[0] || 'Groom'}</strong><span>{formattedDate}</span><b>OPEN INVITATION</b></div>
                </div>
              </div>
            </div>
            <div className="ref-live-preview">LIVE PREVIEW <span>●</span></div>
            <div className="ref-theme-tags">{themes.map((item)=><button key={item.id} className={heroThemeId===item.id?'active':''} onClick={()=>setHeroThemeId(item.id)}>{item.tag}</button>)}</div>
          </div>
        </section>

        <section id="how-it-works" className="ref-process reveal-on-scroll">
          <div className="ref-section-label">EASY 3-STEP PROCESS</div><h2>How It Works — Get Your Live Card</h2>
          <div className="ref-process-grid">{[
            ['01','Enter Wedding & Venue Details','Enter bride & groom names, date, venue details with full Google Maps address, select your cover animation theme, and upload couple photos.'],
            ['02','Add Functions & Timeline','Add individual functions like Haldi Ceremony, Sangeet Night, or Reception with exact timings, descriptions, and custom symbols.'],
            ['03','Write Love Story & Generate','Write down your raw love story, choose a regional language script, and let Gemini AI enhance it into a beautiful narrative. Hit generate to preview instantly!'],
          ].map(([number,title,copy])=><article className="ref-process-card" key={number}><span className="ref-step-number">{number}</span><h3>{title}</h3><p>{copy}</p><span className="ref-process-arrow" aria-hidden="true">→</span></article>)}</div>
        </section>

        <section id="form-container" className="ref-creator reveal-on-scroll">
          <div className="ref-section-label">✨ WEDDING CARD CREATOR</div>
          <h2>Enter Details &amp; Preview Instantly</h2>
          <p className="ref-section-intro">Fill in your details below. Your beautiful digital wedding invitation website will be ready to preview instantly in real-time.</p>
          <div className="ref-social-proof">🔥 Priya &amp; Rohan from Delhi created their card 12m ago</div>
          <button className="ref-sample-button" onClick={()=>setDemoOpen((open)=>!open)}>👀 &nbsp; SEE LIVE SAMPLE CARD</button>
          {demoOpen&&<div className="ref-sample-message">Here&apos;s how your live card will look: names, ceremony, story, gallery, countdown and guest blessings together in one shareable invitation.</div>}
          <div className="ref-builder-layout">
            <div className="ref-builder">
              <div className="ref-builder-kicker">✦ INDIA&apos;S #1 DIGITAL SHAADI CARD</div>
              <button className="ref-sample-button small" onClick={()=>setDemoOpen((open)=>!open)}>👀 &nbsp; SEE LIVE SAMPLE CARD</button>
              <h3>Design Your Free Wedding Invitation</h3>
              <p className="ref-builder-lede">Enter your wedding details, choose custom themes, and preview your live website in seconds.</p>
              <div className="ref-tabs">{['1 BASIC DETAILS','2 TIMELINE','3 LOVE STORY'].map((label,index)=><button key={label} onClick={()=>setStep(index)} className={step===index?'active':''}>{label}</button>)}</div>

              {step===0&&<div className="ref-form-pane">
                <div className="ref-accordion-title">💍 &nbsp; COUPLE &amp; VENUE DETAILS <b>*REQUIRED</b><small>Names, wedding date, city, webpath &amp; venue location</small></div>
                <div className="ref-form-grid"><Field label="BRIDE'S FIRST NAME *" value={bride} onChange={setBride} placeholder="Aditi Sharma"/><Field label="GROOM'S FIRST NAME *" value={groom} onChange={setGroom} placeholder="Karan Singh"/><Field label="WEDDING DATE *" type="date" value={weddingDate} onChange={setWeddingDate}/><Field label="WEDDING CITY *" value={city} onChange={setCity} placeholder="Bengaluru"/><div className="ref-field full"><label htmlFor="link-slug">CUSTOM WEBPATH LINK *</label><div className="ref-slug"><span>getshaadilink.in/</span><input id="link-slug" value={slug} onChange={(e)=>setSlug(e.target.value)} /></div><small>Guests will open your live invitation at this custom shareable URL.</small></div><Field label="HALL / VENUE NAME" value={venue} onChange={setVenue} placeholder="Wedding venue"/><Field label="GOOGLE MAPS FULL ADDRESS" placeholder="Search or paste a Google Maps address"/></div>
                <details className="ref-accordion" open><summary>📸 &nbsp; COUPLE PHOTOS &amp; MEMORIES <em>Recommended</em><small>Cover portrait photo &amp; gallery slideshow</small></summary><div className="ref-photo-copy">✨ &nbsp; Make your card unforgettable: Upload your favorite portrait photo for the cover! Guests love seeing the couple&apos;s picture when opening the card on WhatsApp.</div><label className="ref-upload-label">1. MAIN COVER PICTURE (PORTRAIT PHOTO)<input type="file" accept="image/*" onChange={(e)=>setCoverPhoto(e.target.files?.[0]?.name??'')}/><span>▧<strong>{coverPhoto||'TAP TO SELECT COVER PHOTO FROM GALLERY'}</strong><small>Best with portrait (vertical) photo · Auto-compressed</small></span></label><label className="ref-upload-label">2. COUPLE PHOTO GALLERY (0/8 PHOTOS)<input type="file" accept="image/*" multiple/><span>▧<strong>TAP TO SELECT PHOTOS FROM PHONE GALLERY</strong><small>Select multiple photos at once · Auto-compressed for fast WhatsApp loading</small></span></label></details>
                <details className="ref-accordion"><summary>👨‍👩‍👧 &nbsp; FAMILY DETAILS &amp; LANGUAGE SCRIPT<small>Parents&apos; names, greetings, religion style &amp; script</small></summary><div className="ref-form-grid"><Field label="BRIDE'S PARENTS" placeholder="Parent names"/><Field label="GROOM'S PARENTS" placeholder="Parent names"/><Field label="INVITATION GREETING" placeholder="Together with our families"/><div className="ref-field"><label>LANGUAGE SCRIPT</label><select value={language} onChange={(e)=>setLanguage(e.target.value)}>{languages.map(([,name])=><option key={name}>{name}</option>)}</select></div></div></details>
                <details className="ref-accordion"><summary>🔒 &nbsp; ACCOUNT ACCESS &amp; PASSCODE <b>*REQUIRED</b><small>Email &amp; edit passcode to unlock &amp; edit later</small></summary><div className="ref-form-grid"><Field label="OWNER EMAIL ADDRESS *" type="email" placeholder="you@example.com"/><Field label="SECRET EDIT PASSCODE *" type="password" placeholder="Choose a passcode"/></div></details>
                <div className="ref-field"><label htmlFor="drive-link">WEDDING PHOTO ALBUM LINK (OPTIONAL)</label><input id="drive-link" placeholder="https://drive.google.com/..."/></div>
                <details className="ref-accordion"><summary>🎨 &nbsp; INTERACTIVE COVER CEREMONY STYLE<small>Choose animated opening template for your guests</small><span className="ref-current-theme">{theme.title.toUpperCase()}</span></summary><div className="ref-theme-picker">{themes.map((item)=><button key={item.id} className={themeId===item.id?'active':''} onClick={()=>setThemeId(item.id)}>{item.symbol} {item.title}</button>)}</div></details>
                <details className="ref-accordion"><summary>🎁 &nbsp; DIGITAL SHAGUN UPI GIFT SYSTEM<small>Allow guests to send monetary blessings directly via UPI QR</small></summary><div className="ref-form-grid"><Field label="YOUR UPI ID" placeholder="name@upi"/><Field label="GIFT MESSAGE" placeholder="Your blessings mean the world to us"/></div></details>
                <button className="ref-continue" onClick={()=>setStep(1)}>CONTINUE: CELEBRATION TIMELINE</button>
              </div>}

              {step===1&&<div className="ref-form-pane"><div className="ref-accordion-title">🎉 &nbsp; CELEBRATION TIMELINE <small>Add each function, its timing, location, and a little description.</small></div>{events.map((event,index)=><div className="ref-event-row" key={index}><div className="ref-form-grid"><Field label={`FUNCTION ${index+1}`} value={event} onChange={(value)=>updateEvent(index,value)} placeholder="Haldi Ceremony"/><Field label="DATE & TIME" type="datetime-local"/><Field label="VENUE" placeholder="Function venue"/><Field label="DESCRIPTION" placeholder="A little note for your guests"/></div><button className="ref-remove-event" onClick={()=>setEvents((items)=>items.filter((_,i)=>i!==index))}>Remove function</button></div>)}<button className="ref-add-event" onClick={()=>setEvents((items)=>[...items,'New Celebration'])}>＋ ADD ANOTHER FUNCTION</button><div className="ref-form-actions"><button className="ref-back" onClick={()=>setStep(0)}>← BACK TO DETAILS</button><button className="ref-continue" onClick={()=>setStep(2)}>CONTINUE: LOVE STORY</button></div></div>}

              {step===2&&<div className="ref-form-pane"><div className="ref-accordion-title">💌 &nbsp; YOUR LOVE STORY <small>Write your story in your own words. Select a language and preview it live.</small></div><div className="ref-field"><label htmlFor="love-story">TELL US HOW YOUR STORY BEGAN</label><textarea id="love-story" rows={7} value={story} onChange={(e)=>setStory(e.target.value)} placeholder="We met, we laughed, and somewhere along the way we knew..."/></div><div className="ref-language-picker">{languages.map(([label,name])=><button key={name} className={language===name?'active':''} onClick={()=>setLanguage(name)}>{label}</button>)}</div><div className="ref-ai-note">✨ Gemini AI can turn your memories into a heartfelt story for your invitation.</div><div className="ref-form-actions"><button className="ref-back" onClick={()=>setStep(1)}>← BACK TO TIMELINE</button><Link className="ref-continue" href="/register">SAVE YOUR FREE CARD</Link></div></div>}
            </div>

            <aside className="ref-live-preview-sticky"><div className="ref-live-label">⚡ LIVE PREVIEW SIMULATOR</div><div className={`ref-live-card theme-${theme.id}`}><div className="ref-live-image" style={{backgroundImage:`linear-gradient(0deg,rgba(11,5,18,.88),rgba(11,5,18,.05)),url(${coverPhoto?undefined:base+theme.images[0]})`}}>{coverPhoto&&<div className="ref-cover-placeholder">🌸</div>}<div className="ref-live-card-copy"><span>{theme.symbol} {theme.title.toUpperCase()}</span><strong>{bride||'Bride'}</strong><em>&amp;</em><strong>{groom||'Groom'}</strong><small>{formattedDate}</small><small>{city.toUpperCase()}</small></div></div><div className="ref-live-card-details"><b>THE CELEBRATIONS</b><div>{events.slice(0,3).map((event,index)=><span key={`${event}-${index}`}>{['💛','💃','🌸'][index%3]} {event||'Celebration'}</span>)}</div></div><div className="ref-countdown"><b>185 DAYS</b><i>:</i><b>12 HOURS</b><i>:</i><b>40 MINS</b></div><button className="ref-guestbook">💌 SEND YOUR BLESSINGS</button></div><p>Changes appear in your preview as you create. Your guests will see the finished invitation after you publish.</p></aside>
          </div>
        </section>

        <section className="ref-reviews reveal-on-scroll"><div className="ref-section-label">💬 REAL COUPLES, REAL LOVE</div><h2>Couples Who Trusted ShaadiLink</h2><button className="ref-drop-review" onClick={()=>setReviewStart((current)=>(current+1)%reviews.length)}>✍️ DROP A REVIEW</button><div className="ref-review-window"><div className="ref-review-track" style={{transform:`translateX(-${reviewStart*292}px)`}}>{reviews.map(([name,place,quote],index)=><article className="ref-review-card" key={name}><div className="ref-review-avatar">{name[0]}</div><div><b>{name}</b><small>{place}</small></div><span className="ref-stars">★★★★★</span><p>“ {quote} ”</p></article>)}</div></div><div className="ref-review-controls"><button aria-label="Previous review" onClick={()=>setReviewStart((current)=>(current+reviews.length-1)%reviews.length)}>←</button><button aria-label="Next review" onClick={()=>setReviewStart((current)=>(current+1)%reviews.length)}>→</button></div></section>

        <div className="ref-ticker" aria-label="GetShaadiLink features"><div className="ref-ticker-track">{[...ticker,...ticker].map((item,index)=><span key={`${item}-${index}`}>{item} ✦</span>)}</div></div>

        <section id="designs" className="ref-themes reveal-on-scroll"><div className="ref-section-label">EVERY DESIGN INCLUDES • INVITATION WEB PAGE • RSVP REGISTRY • PHOTO GALLERY • OWNER DASHBOARD</div><h2>Explore Digital Invitations</h2><p className="ref-section-intro">Choose a visual cover style to begin. Watch the live interactive animations in one click.</p><div className="ref-theme-grid">{themes.map((item,index)=><article className={`ref-theme-card theme-card-${item.id}`} key={item.id}><div className="ref-theme-preview" style={{backgroundImage:`linear-gradient(0deg,rgba(12,5,20,.88),rgba(12,5,20,.12)),url(${base}${item.images[0]})`}}><div className="ref-theme-badge">{item.symbol} {item.tag} <span>{item.names[0]} &amp; {item.names[1]}</span></div><span className="ref-open-invite">✉️ OPEN INVITATION</span><div className="ref-theme-invite-copy"><small>{item.symbol} · SHUBH VIVAH</small><strong>{item.names[0]}</strong><em>weds</em><strong>{item.names[1]}</strong><span>{item.date}<br/>{item.place}</span></div><div className="ref-theme-story"><b>OUR STORY</b><small>How it began...</small><p>{item.story}</p></div><div className="ref-theme-photo-row"><b>MOMENTS</b><img src={`${base}${item.images[0]}`} alt="Couple portrait"/><img src={`${base}${item.images[1]}`} alt="Wedding celebration"/></div><div className="ref-theme-events"><b>THE CELEBRATIONS</b>{item.events.map((event,i)=><span key={event}>{['💛','💃',item.symbol][i]} &nbsp;{event}<small>{['Dec 6 · 10:00 AM','Dec 7 · 7:00 PM','Dec 8 · 11:30 AM'][i]}</small></span>)}</div><div className="ref-theme-countdown"><b>185 DAYS</b><i>:</i><b>12 HOURS</b><i>:</i><b>40 MINS</b></div></div><h3>{item.title}</h3><p>{item.subtitle}</p><div className="ref-theme-price"><span>₹ 1,999</span><b>₹ 999</b><em>SAVE 50%</em></div><button className="ref-customize" onClick={()=>{setThemeId(item.id);document.getElementById('form-container')?.scrollIntoView({behavior:'smooth'});}}>CUSTOMIZE FREE ✦</button><button className="ref-demo" onClick={()=>{setThemeId(item.id);setDemoOpen(true);document.getElementById('form-container')?.scrollIntoView({behavior:'smooth'});}}>▶ Watch demo →</button></article>)}</div></section>

        <section className="ref-features reveal-on-scroll"><div className="ref-section-label">🌸 EVERYTHING INCLUDED IN YOUR CARD</div><h2>Everything Included For ₹999</h2><p className="ref-section-intro">Unlock a premium interactive experience for your guests with a one-time payment. Edit details, change themes, or add Google Drive links anytime for free. ⭐ FAN FAVOURITE 🎵</p><div className="ref-feature-grid">{features.map(([icon,title,copy])=><article key={title} className="ref-feature-card"><span>{icon}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

        <section className="ref-compare reveal-on-scroll"><div className="ref-section-label">📊 SEE THE DIFFERENCE</div><h2>Why Choose ShaadiLink?</h2><p className="ref-section-intro">Compare us with traditional invitation methods. One link, every feature, at a fraction of the cost.</p><div className="ref-compare-wrap"><table><thead><tr><th>FEATURE</th><th>🖨️ PRINTED CARDS</th><th>📸 PHOTO INVITE</th><th>🎬 VIDEO INVITE</th><th>💎 SHAADILINK</th></tr></thead><tbody><tr className="cost-row"><th>Cost per invite vs one-time</th><td>₹50–200</td><td>₹500–2K</td><td>₹3K–10K</td><td>₹999</td></tr>{['AI Love Story','Live Countdown','Venue Map','Background Music','UPI Shagun Gifts','Blessing Guestbook','Interactive Covers','Easy to Share','Regional Languages','Eco-friendly','Lifetime Free Edits'].map((feature)=><tr key={feature}><th>{feature}</th><td>—</td><td>—</td><td>—</td><td className="compare-check">✓</td></tr>)}</tbody></table></div><a className="ref-primary-button" href="#form-container">START FREE →</a></section>

        <section className="ref-faq reveal-on-scroll"><div className="ref-section-label">❓ HAVE QUESTIONS?</div><h2>Frequently Asked Questions</h2><p className="ref-section-intro">Everything you need to know about creating your digital wedding invitation.</p><div className="ref-faq-list">{faqs.map(([question,answer])=><details key={question}><summary>{question}<span>＋</span></summary><p>{answer}</p></details>)}</div><p className="ref-more-help">Still have questions?</p><a href="mailto:hello@getshaadilink.in" className="ref-contact">📩 CONTACT US</a></section>
      </main>
    </Layout>
  );
}

function Field({label,value,onChange,placeholder,type='text'}:{label:string;value?:string;onChange?:(value:string)=>void;placeholder?:string;type?:string}) {
  return <div className="ref-field"><label htmlFor={label.replace(/[^a-z0-9]/gi,'-').toLowerCase()}>{label}</label><input id={label.replace(/[^a-z0-9]/gi,'-').toLowerCase()} type={type} value={value} onChange={onChange?(event)=>onChange(event.target.value):undefined} placeholder={placeholder}/></div>;
}
