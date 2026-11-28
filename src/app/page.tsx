'use client';

import { useState } from 'react';
import Link from 'next/link';
import Layout from '@/components/Layout';

const languages = ['English', 'ಕನ್ನಡ', 'हिन्दी', 'தமிழ்', 'తెలుగు', 'മലയാളം'];
const templateNames = ['ROYAL', 'MIDNIGHT', 'TEMPLE', 'MARIGOLD'];
const faqs = [
  ['How do I create my wedding invitation?', 'Add your couple details, wedding events and a few personal touches in the invitation builder. Preview it live, then publish when it feels just right.'],
  ['Can I share the invitation on WhatsApp?', 'Yes. Your invitation gets a shareable link that opens beautifully on phones and can be sent through WhatsApp, email or any messaging app.'],
  ['Can guests see event locations and timings?', 'Add each function with its date, time and venue. Guests can open the location directly in maps from your invitation.'],
  ['Can I edit my card after publishing?', 'You can manage your invitation and update its details from your account.'],
];

export default function Home() {
  const [language, setLanguage] = useState('English');
  const [theme, setTheme] = useState('ROYAL');
  const [step, setStep] = useState(0);
  const [bride, setBride] = useState('Aarav');
  const [groom, setGroom] = useState('Meera');
  const [date, setDate] = useState('2027-02-12');
  const [city, setCity] = useState('Bengaluru, India');
  const [story, setStory] = useState('');
  const [event, setEvent] = useState('Wedding Ceremony');
  const [eventDate, setEventDate] = useState('12 February 2027');
  const dateLabel = date ? new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) : 'Your wedding date';

  return (
    <Layout title="GetShaadiLink — Digital Wedding Invitations">
      <main className="shaadi-page">
        <section className="hero-section">
          <div className="content-width hero-grid">
            <div className="hero-copy">
              <div className="hero-badge"><span>✦</span> INDIA&apos;S FAVOURITE DIGITAL WEDDING INVITATION</div>
              <h1 className="hero-title">Create a Beautiful Digital Wedding Card <span className="gold-serif">in 2 Minutes</span> for Free</h1>
              <p className="hero-description">Your wedding deserves more than a message. Create a stunning, shareable wedding invitation that brings your story, celebrations and loved ones together.</p>
              <div className="language-row"><span className="language-label">Choose your language</span>{languages.map((item) => <button key={item} onClick={() => setLanguage(item)} className={`language-chip ${language === item ? 'active' : ''}`}>{item}</button>)}</div>
              <div className="hero-checks"><span><b className="check-dot">✓</b> Create your card for free</span><span><b className="check-dot">✓</b> Beautiful on every phone</span><span><b className="check-dot">✓</b> Share with one simple link</span><span><b className="check-dot">✓</b> No app download needed</span></div>
              <div className="hero-actions"><a className="button-gold" href="#create-card">Create your free card <span>→</span></a><a className="button-outline" href="#how-it-works">Watch interactive demo <span>▶</span></a></div>
            </div>
            <div className="hero-visual" aria-label="Live wedding invitation preview">
              <div className="hero-glow" /><span className="preview-hint">A LITTLE PREVIEW OF YOUR BIG DAY</span>
              <span className="floating-chip top">✦ MADE FOR YOUR STORY</span>
              <div className="phone-shell"><div className="phone-screen"><div className="phone-notch"/><div className="phone-bar"><span>9:41</span><span>••• ▰</span></div>
                <div className={`invite-art invite-${theme.toLowerCase()}`}><div className="invite-arch"/><div className="invite-stars">✦ ✧ ✦</div><div className="invite-text"><small>TOGETHER WITH THEIR FAMILIES</small><strong>{bride || 'Aarav'}</strong><span>&amp;</span><strong>{groom || 'Meera'}</strong></div><div className="invite-date">SAVE THE DATE · {dateLabel.toUpperCase()}</div></div>
                <a className="phone-cta" href="#create-card">YOU ARE INVITED</a>
              </div></div>
              <span className="floating-chip bottom">♥ YOUR MOMENTS, BEAUTIFULLY TOLD</span>
              <div className="template-switcher">{templateNames.map((name) => <button className={theme === name ? 'active' : ''} key={name} onClick={() => setTheme(name)}>{name}</button>)}</div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="process-section section-space">
          <div className="content-width"><div style={{textAlign:'center'}}><span className="section-kicker">A SIMPLE LITTLE JOURNEY</span><h2 className="section-heading">Your wedding card, <span className="gold-text">three easy steps</span></h2><p className="section-copy">Thoughtfully made for busy couples. Start with the essentials, add your celebrations, and share your story with everyone you love.</p></div>
            <div className="process-grid">{[['01','Add your details','Tell us your names, wedding date and the little details that make your day yours.'],['02','Add your celebrations','Bring every function to life with dates, timings, venues and directions.'],['03','Share your invitation','Preview your card, make it yours and send one beautiful link to every guest.']].map(([n,t,d])=><article className="process-card" key={n}><span className="process-number">{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
          </div>
        </section>

        <section id="create-card" className="builder-section section-space">
          <div className="content-width"><div style={{textAlign:'center'}}><span className="section-kicker">LET&apos;S MAKE SOMETHING BEAUTIFUL</span><h2 className="section-heading">Create your <span className="gold-text">wedding invitation</span></h2><p className="section-copy">It starts with a few details. Your live preview updates as you make it yours.</p></div>
            <div className="builder-layout">
              <div className="builder-panel"><div className="builder-panel-header"><h3>Your invitation details</h3><p>Start with the essentials. You can add more details and make changes at any time.</p><div className="builder-tabs">{['1  BASIC DETAILS','2  TIMELINE','3  LOVE STORY'].map((label,i)=><button key={label} className={step===i?'active':''} onClick={()=>setStep(i)}>{label}</button>)}</div></div>
                <div className="builder-form">
                  {step===0 && <><div className="builder-fields-2"><div className="builder-field"><label htmlFor="bride-name">Partner one&apos;s name</label><input id="bride-name" value={bride} onChange={e=>setBride(e.target.value)} placeholder="e.g. Aarav"/></div><div className="builder-field"><label htmlFor="groom-name">Partner two&apos;s name</label><input id="groom-name" value={groom} onChange={e=>setGroom(e.target.value)} placeholder="e.g. Meera"/></div></div><div className="builder-fields-2"><div className="builder-field"><label htmlFor="wedding-date">Wedding date</label><input id="wedding-date" type="date" value={date} onChange={e=>setDate(e.target.value)}/></div><div className="builder-field"><label htmlFor="wedding-city">City</label><input id="wedding-city" value={city} onChange={e=>setCity(e.target.value)} placeholder="City, country"/></div></div><div className="builder-field"><label htmlFor="venue">Wedding venue</label><input id="venue" placeholder="Venue name and address"/></div><div className="builder-field"><label htmlFor="card-link">Choose your invitation link</label><div style={{display:'flex',alignItems:'center',gap:8}}><span className="muted" style={{fontSize:11}}>getshaadilink.in/</span><input id="card-link" placeholder="your-special-day"/></div></div></>}
                  {step===1 && <><div className="builder-field"><label htmlFor="event-name">Celebration name</label><input id="event-name" value={event} onChange={e=>setEvent(e.target.value)} placeholder="Wedding Ceremony"/></div><div className="builder-fields-2"><div className="builder-field"><label htmlFor="event-date">Date and time</label><input id="event-date" value={eventDate} onChange={e=>setEventDate(e.target.value)}/></div><div className="builder-field"><label htmlFor="event-venue">Venue</label><input id="event-venue" placeholder="Venue or location"/></div></div><button className="button-outline" type="button" style={{color:'#665b70',borderColor:'#ddd5ca'}}>＋ Add another function</button></>}
                  {step===2 && <><div className="builder-field"><label htmlFor="love-story">A little about your story</label><textarea id="love-story" rows={5} value={story} onChange={e=>setStory(e.target.value)} placeholder="How did you meet? What makes your story yours?"/></div><p style={{color:'#847d89',fontSize:11,lineHeight:1.7}}>Add a note for your guests, a favourite memory, or the words you want them to remember.</p></>}
                  <div className="accordion-stack"><details className="builder-details"><summary>＋ Family details &amp; invitation message</summary><div className="builder-details-body"><div className="builder-fields-2"><div className="builder-field"><label>Partner one&apos;s family</label><input placeholder="Parents and family"/></div><div className="builder-field"><label>Partner two&apos;s family</label><input placeholder="Parents and family"/></div></div></div></details><details className="builder-details"><summary>＋ Add a cover photo, music or album</summary><div className="builder-details-body"><div className="upload-box">♡ &nbsp; Choose a cover photo <br/> JPG or PNG · up to 10 MB</div><label className="builder-field"><span style={{display:'block',marginBottom:7}}>Photo album link</span><input placeholder="https://"/></label></div></details><details className="builder-details"><summary>＋ Language, theme &amp; more options</summary><div className="builder-details-body"><div className="choice-row">{languages.map(x=><button type="button" className={`choice-pill ${language===x?'selected':''}`} key={x} onClick={()=>setLanguage(x)}>{x}</button>)}</div><div className="builder-field" style={{marginTop:16}}><label>UPI gifting ID (optional)</label><input placeholder="yourname@upi"/></div></div></details></div>
                  <div className="builder-panel-footer"><button className="step-back" type="button" onClick={()=>setStep(Math.max(0,step-1))}>← Back</button>{step<2?<button className="button-gold" type="button" onClick={()=>setStep(step+1)}>Continue <span>→</span></button>:<Link className="button-gold" href="/register">Save my invitation <span>→</span></Link>}</div>
                </div>
              </div>
              <aside className="preview-panel"><div className="live-label"><span className="live-indicator"/> YOUR LIVE PREVIEW</div><div className="live-preview-card"><div className="live-preview-art"><div className="live-preview-arch"/><div className="live-preview-copy"><small>TOGETHER WITH THEIR FAMILIES</small><strong>{bride||'Partner one'}<em>&amp;</em>{groom||'Partner two'}</strong><p>{dateLabel.toUpperCase()}<br/>{city.toUpperCase()}</p></div></div><div className="preview-timeline"><span>{event||'Wedding ceremony'}</span><span>{eventDate||'Date to be announced'}</span></div></div><p className="muted" style={{fontSize:11,lineHeight:1.7}}>This is just a preview. Your guests will see your finished invitation when you publish it.</p></aside>
            </div>
          </div>
        </section>

        <section className="testimonial-section section-space"><div className="content-width"><div style={{textAlign:'center'}}><span className="section-kicker">LOVE NOTES FROM OUR COUPLES</span><h2 className="section-heading">Their day. Their story. <span className="gold-text">Their words.</span></h2></div><div className="testimonial-grid">{[['★★★★★','“We wanted something personal that both our families could share. The card was ready in minutes and looked beautiful on every phone.”','Ananya & Rohan · Bengaluru'],['★★★★★','“Our grandparents loved that the invitation opened right away. The event timings and map made everything so easy for our guests.”','Sneha & Karthik · Mysuru'],['★★★★★','“It felt like us. We added our story, the functions and a photo, and shared one link with everyone.”','Diya & Arjun · Chennai']].map(([stars,quote,names])=><article className="testimonial-card" key={names}><strong>{stars}</strong><p>{quote}</p><small>{names}</small></article>)}</div></div></section>

        <section className="section-space"><div className="content-width"><div style={{textAlign:'center'}}><span className="section-kicker">ALL THE LITTLE THINGS, INCLUDED</span><h2 className="section-heading">Everything your guests <span className="gold-text">need to know</span></h2><p className="section-copy">One thoughtful place for your wedding details, your family and every celebration.</p></div><div className="features-strip">{['Made for mobile','Share on WhatsApp','Event timeline','Map directions'].map(x=><span key={x}>✦ &nbsp;{x}</span>)}</div><div className="feature-grid">{[['⌖','Every venue, easy to find','Add map directions so guests know exactly where to celebrate with you.'],['♫','A soundtrack for your day','Set the feeling with music your guests can enjoy as they open your card.'],['♡','A story that feels like yours','Share your journey, favourite photos and the moments that brought you here.'],['文','Welcome everyone','Create a warm invitation for family and friends in the language they love.'],['▧','Every celebration together','Bring your wedding functions, timings and venues into one clear timeline.'],['✧','A little something extra','Add an album link or a UPI ID for guests who want to send their blessings.']].map(([icon,title,body])=><article className="feature-card" key={title}><div className="icon">{icon}</div><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>

        <section id="designs" className="testimonial-section section-space"><div className="content-width"><div style={{textAlign:'center'}}><span className="section-kicker">FIND THE ONE THAT FEELS LIKE YOU</span><h2 className="section-heading">A beautiful beginning, <span className="gold-text">your way</span></h2><p className="section-copy">Choose a style for your day. Make it your own with your names, photos and story.</p></div><div className="template-grid">{[['Royal Heirloom','A timeless arch, warm gold details and a celebration that feels wonderfully yours.','', '✦'],['Midnight Bloom','Deep evening colours, soft light and a little magic beneath the stars.','dark','✺'],['Garden Ceremony','Fresh greens, delicate florals and an invitation full of life.','green','❋']].map(([name,desc,tone,mark],i)=><article className="theme-card" key={name}><div className="theme-card-inner"><div className="mini-phone"><div className={`mini-phone-screen ${tone}`}><small>TOGETHER WITH THEIR FAMILIES</small><div style={{fontSize:20,marginTop:16,color:'#b58d4e'}}>{mark}</div><strong>Aarav<br/><span>&amp;</span><br/>Meera</strong><small>ARE GETTING MARRIED</small><div className="mini-photo"/></div></div><h3>{name}</h3><p>{desc}</p><div className="theme-price"><strong>₹999</strong><del>₹1,999</del><span className="save-tag">50% OFF</span></div><Link className="button-gold" href="/register">Choose this design →</Link><Link className="button-outline" href="#create-card">Preview this design</Link></div></article>)}</div></div></section>

        <section className="section-space"><div className="content-width"><div style={{textAlign:'center'}}><span className="section-kicker">A FEW THINGS YOU MIGHT BE WONDERING</span><h2 className="section-heading">The details, <span className="gold-text">made simple</span></h2></div><div className="faq-grid">{faqs.map(([q,a])=><details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div><div className="final-cta"><span className="section-kicker">YOUR STORY IS WORTH SHARING</span><h2 className="section-heading">Let&apos;s make your day <span className="gold-text">a little more you.</span></h2><p className="section-copy">Start your invitation for free. Share it when you&apos;re ready.</p><a className="button-gold" style={{marginTop:24}} href="#create-card">Create your free card →</a></div></div></section>
      </main>
    </Layout>
  );
}
