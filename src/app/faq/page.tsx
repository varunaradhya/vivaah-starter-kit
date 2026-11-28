import Layout from '@/components/Layout';

const items = [
  ['How do I create my wedding invitation?', 'Add your couple details, wedding events and a few personal touches in the invitation builder. Preview it live, then publish when it feels just right.'],
  ['Can I share the invitation on WhatsApp?', 'Yes. Your invitation gets a shareable link that opens beautifully on phones and can be sent through WhatsApp, email or any messaging app.'],
  ['Can guests see event locations and timings?', 'Add each function with its date, time and venue. Guests can open the location directly in maps from your invitation.'],
  ['Can I edit my card after publishing?', 'You can manage your invitation and update its details from your account.'],
  ['Do you support Indian languages?', 'Choose from English and Indian language options when you create your invitation.'],
  ['What does the publishing fee include?', 'Your one-time publishing fee includes a shareable page with your wedding details, timeline and personal touches.'],
];

export default function FAQPage() {
  return <Layout title="FAQs – GetShaadiLink"><main className="shaadi-page section-space"><section className="content-width" style={{maxWidth:900,textAlign:'center'}}><span className="section-kicker">WE&apos;RE HERE TO HELP</span><h1 className="section-heading">Frequently asked <span className="gold-text">questions</span></h1><p className="section-copy">A few answers to help you get started with your wedding invitation.</p><div className="faq-grid">{items.map(([q,a])=><details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section></main></Layout>;
}
