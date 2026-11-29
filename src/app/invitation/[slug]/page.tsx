import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';
import { CalendarDays, Heart, MapPin, Music2, Sparkles } from 'lucide-react';
import Layout from '@/components/Layout';
import { supabase } from '@/lib/supabase';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export const dynamic = 'force-dynamic';

const words: Record<string, { invited: string; story: string; storyTitle: string; events: string; blessings: string; place: string; family: string; together: string; draft: string; explore: string; map: string; made: string }> = {
  English: { invited: 'YOU ARE INVITED', story: 'OUR STORY', storyTitle: 'A story written together.', events: 'THE CELEBRATIONS', blessings: 'BLESSINGS & GOOD WISHES', place: 'CELEBRATION VENUE', family: 'TOGETHER WITH OUR FAMILIES', together: 'are getting married', draft: 'PRIVATE PREVIEW', explore: 'EXPLORE THE INVITATION', map: 'OPEN IN GOOGLE MAPS', made: 'MADE WITH LOVE' },
  Hindi: { invited: 'आप सादर आमंत्रित हैं', story: 'हमारी कहानी', storyTitle: 'एक साथ लिखी गई कहानी।', events: 'शुभ अवसर', blessings: 'शुभकामनाएँ और आशीर्वाद', place: 'विवाह स्थल', family: 'हमारे परिवारों के साथ', together: 'विवाह के पावन बंधन में बंध रहे हैं', draft: 'निजी पूर्वावलोकन', explore: 'निमंत्रण देखें', map: 'गूगल मैप्स में देखें', made: 'प्रेम से बनाया गया' },
  Kannada: { invited: 'ನಿಮಗೆ ಆತ್ಮೀಯ ಆಹ್ವಾನ', story: 'ನಮ್ಮ ಕಥೆ', storyTitle: 'ಒಟ್ಟಾಗಿ ಬರೆದ ಕಥೆ.', events: 'ಶುಭ ಸಮಾರಂಭಗಳು', blessings: 'ಶುಭ ಹಾರೈಕೆಗಳು ಮತ್ತು ಆಶೀರ್ವಾದ', place: 'ಸಮಾರಂಭದ ಸ್ಥಳ', family: 'ನಮ್ಮ ಕುಟುಂಬಗಳೊಂದಿಗೆ', together: 'ವಿವಾಹವಾಗುತ್ತಿದ್ದಾರೆ', draft: 'ಖಾಸಗಿ ಮುನ್ನೋಟ', explore: 'ಆಮಂತ್ರಣವನ್ನು ನೋಡಿ', map: 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ನೋಡಿ', made: 'ಪ್ರೀತಿಯಿಂದ ರಚಿಸಲಾಗಿದೆ' },
  Tamil: { invited: 'உங்களை அன்புடன் அழைக்கிறோம்', story: 'எங்கள் கதை', storyTitle: 'ஒன்றாக எழுதிய கதை.', events: 'திருமண நிகழ்வுகள்', blessings: 'வாழ்த்துகளும் ஆசிகளும்', place: 'திருமண இடம்', family: 'எங்கள் குடும்பத்தினருடன்', together: 'திருமணம் செய்கிறார்கள்', draft: 'தனிப்பட்ட முன்னோட்டம்', explore: 'அழைப்பிதழைப் பாருங்கள்', map: 'கூகுள் மேப்ஸில் திறக்கவும்', made: 'அன்புடன் உருவாக்கப்பட்டது' },
  Telugu: { invited: 'మీకు హృదయపూర్వక ఆహ్వానం', story: 'మా కథ', storyTitle: 'కలిసి రాసిన కథ.', events: 'శుభ వేడుకలు', blessings: 'శుభాకాంక్షలు మరియు ఆశీర్వాదాలు', place: 'వేడుక వేదిక', family: 'మా కుటుంబాల సమక్షంలో', together: 'వివాహ బంధంతో ఒక్కటవుతున్నారు', draft: 'వ్యక్తిగత ప్రివ్యూ', explore: 'ఆహ్వానాన్ని చూడండి', map: 'గూగుల్ మ్యాప్స్‌లో తెరవండి', made: 'ప్రేమతో రూపొందించబడింది' },
  Malayalam: { invited: 'സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു', story: 'ഞങ്ങളുടെ കഥ', storyTitle: 'ഒരുമിച്ച് എഴുതിയ കഥ.', events: 'വിവാഹ ആഘോഷങ്ങൾ', blessings: 'ആശംസകളും അനുഗ്രഹങ്ങളും', place: 'വേദി', family: 'ഞങ്ങളുടെ കുടുംബങ്ങളോടൊപ്പം', together: 'വിവാഹിതരാകുന്നു', draft: 'സ്വകാര്യ പ്രിവ്യൂ', explore: 'ക്ഷണക്കത്ത് കാണുക', map: 'ഗൂഗിൾ മാപ്സിൽ തുറക്കുക', made: 'സ്നേഹത്തോടെ ഒരുക്കിയത്' },
};

const commonEventTranslations: Record<string, Record<string, string>> = {
  'haldi ceremony': { Hindi: 'हल्दी समारोह', Kannada: 'ಹಳದಿ ಶಾಸ್ತ್ರ', Tamil: 'மஞ்சள் சடங்கு', Telugu: 'పసుపు వేడుక', Malayalam: 'മഞ്ഞൾ ചടങ്ങ്' },
  'sangeet night': { Hindi: 'संगीत संध्या', Kannada: 'ಸಂಗೀತ ಸಂಜೆ', Tamil: 'இசை இரவு', Telugu: 'సంగీత వేడుక', Malayalam: 'സംഗീത രാത്രി' },
  'wedding ceremony': { Hindi: 'विवाह समारोह', Kannada: 'ಮದುವೆ ಸಮಾರಂಭ', Tamil: 'திருமண விழா', Telugu: 'వివాహ వేడుక', Malayalam: 'വിവാഹ ചടങ്ങ്' },
};

function parseObject(value: string | null) {
  if (!value) return {} as Record<string, string>;
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' ? parsed as Record<string, string> : {};
  } catch {
    return {} as Record<string, string>;
  }
}

function displayDate(value: string | null) {
  if (!value) return '';
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}

export default async function InvitationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { data: invitation } = await supabaseAdmin.from('invitations').select('*').eq('slug', slug).maybeSingle();
  if (!invitation) notFound();

  const live = invitation.status === 'paid' || invitation.status === 'published';
  if (!live) {
    const token = (await cookies()).get('sb-access-token')?.value;
    if (!token) notFound();
    const { data: auth, error } = await supabase.auth.getUser(token);
    if (error || auth.user?.id !== invitation.user_id) notFound();
  }

  const details = parseObject(invitation.parents_info);
  const language = typeof details.language === 'string' && words[details.language] ? details.language : 'English';
  const copy = words[language];
  const date = displayDate(invitation.event_date);
  const timeline: Array<{ title: string; date: string; time: string; venue: string; description: string }> = Array.isArray(invitation.timeline) ? invitation.timeline.flatMap((entry: unknown): Array<{ title: string; date: string; time: string; venue: string; description: string }> => {
    if (typeof entry === 'string' && entry.trim()) return [{ title: entry, date: '', time: '', venue: '', description: '' }];
    if (!entry || typeof entry !== 'object') return [];
    const event = entry as Record<string, unknown>;
    if (typeof event.title !== 'string' || !event.title.trim()) return [];
    return [{ title: event.title, date: typeof event.date === 'string' ? event.date : '', time: typeof event.time === 'string' ? event.time : '', venue: typeof event.venue === 'string' ? event.venue : '', description: typeof event.description === 'string' ? event.description : '' }];
  }) : [];
  const localizedEventTitle = (title: string) => commonEventTranslations[title.trim().toLowerCase()]?.[language] ?? title;
  const gallery = Array.isArray(invitation.gallery) ? invitation.gallery.filter((item: unknown): item is string => typeof item === 'string' && /^https?:\/\//i.test(item)) : [];
  const location = typeof invitation.location === 'string' ? invitation.location : '';
  const story = typeof details.story === 'string' ? details.story.trim() : '';
  const greeting = typeof details.greeting === 'string' ? details.greeting.trim() : '';
  const theme = String(invitation.template ?? 'royal').toLowerCase().replace(/[^a-z0-9-]/g, '');
  const background = typeof invitation.cover_photo_url === 'string' && /^https?:\/\//i.test(invitation.cover_photo_url) ? `,url("${invitation.cover_photo_url.replaceAll('"', '%22')}")` : '';

  return (
    <Layout title={`${invitation.bride_name || 'Wedding'} & ${invitation.groom_name || 'Invitation'}`}>
      <main className={`wedding-invitation theme-${theme}`}>
        {!live && <div className="invite-preview-banner"><Sparkles size={14} /> {copy.draft} · ONLY VISIBLE TO YOU</div>}
        <section className="invite-cover" style={{ backgroundImage: `radial-gradient(ellipse at 50% 24%,rgba(210,151,63,.48),transparent 33%),radial-gradient(ellipse at 12% 70%,rgba(118,48,42,.5),transparent 44%),linear-gradient(145deg,#654132,#24172c 56%,#100d1d)${background}` }}>
          <div className="invite-cover-glow" aria-hidden="true" />
          <div className="invite-cover-frame" aria-hidden="true"><span>✦</span><span>❋</span></div>
          <div className="invite-cover-content">
            <p className="invite-kicker">{copy.invited}</p>
            <div className="invite-divider"><span>✧</span></div>
            <p className="invite-family">{copy.family}</p>
            <h1>{invitation.bride_name || 'Bride'}<span>&amp;</span>{invitation.groom_name || 'Groom'}</h1>
            <p className="invite-together">{copy.together}</p>
            {date && <p className="invite-date"><CalendarDays size={15} /> {date}</p>}
            {location && <p className="invite-location"><MapPin size={15} /> {location}</p>}
            <a className="invite-scroll-link" href="#celebration">{copy.explore} <span>↓</span></a>
          </div>
        </section>

        <div className="invite-content">
          {(greeting || details.brideParents || details.groomParents) && <section className="invite-family-note"><Heart size={18} /><p>{!greeting || greeting.toLowerCase() === 'together with our families' ? copy.family : greeting}</p><div><span>{details.brideParents}</span><span>{details.groomParents}</span></div></section>}
          {story && <section className="invite-story" id="celebration"><p className="invite-section-kicker"><Sparkles size={13} /> {copy.story}</p><h2>{copy.storyTitle}</h2><p className="invite-story-copy">{story}</p></section>}
          {timeline.length > 0 && <section className="invite-events" id={story ? undefined : 'celebration'}><p className="invite-section-kicker">✦ {copy.events}</p><div className="invite-event-list">{timeline.map((event, index: number) => <article key={`${event.title}-${index}`}><span className="invite-event-number">0{index + 1}</span><h3>{localizedEventTitle(event.title)}</h3>{(event.date || event.time || event.venue || event.description) && <p>{[event.date, event.time, event.venue, event.description].filter(Boolean).join(' · ')}</p>}<span className="invite-event-flower">✿</span></article>)}</div></section>}
          {gallery.length > 0 && <section className="invite-gallery"><p className="invite-section-kicker">✦ {copy.story}</p><div className="invite-gallery-grid">{gallery.slice(0, 6).map((image: string, index: number) => <img src={image} alt={`Wedding memory ${index + 1}`} key={`${image}-${index}`} />)}</div></section>}
          {location && <section className="invite-venue"><p className="invite-section-kicker"><MapPin size={13} /> {copy.place}</p><h2>{location.split(',')[0]}</h2><p>{location}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location)}`} target="_blank" rel="noreferrer">{copy.map} <span>↗</span></a></section>}
          <footer className="invite-footer"><span>✧</span><p>{copy.blessings}</p><h2>{invitation.bride_name || 'Bride'} &amp; {invitation.groom_name || 'Groom'}</h2><small>{copy.made} · GETSHAADILINK.IN</small></footer>
          {invitation.music_url && <p className="invite-music-note"><Music2 size={13} /> Music selected for this invitation</p>}
        </div>
      </main>
    </Layout>
  );
}
