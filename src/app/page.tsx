import Layout from '@/components/Layout';
import Link from 'next/link';
import { ArrowRight, Sparkles, Music2, MapPin, Gift, Heart, Languages, Check } from 'lucide-react';
import InvitationForm from '@/components/InvitationForm';
import TemplateCarousel from '@/components/TemplateCarousel';
import HowItWorks from '@/components/HowItWorks';

const features = [
  { icon: Sparkles, title: 'Your story, beautifully told', body: 'Turn a few simple notes into a heartfelt love story with AI.' },
  { icon: Heart, title: 'Invitations with personality', body: 'Choose a design that feels like you and make it your own.' },
  { icon: Languages, title: 'Made for every family', body: 'Welcome guests in English and Indian regional languages.' },
  { icon: Music2, title: 'A little wedding magic', body: 'Add music, motion and delightful interactive details.' },
  { icon: MapPin, title: 'Every guest finds the way', body: 'Add event venues with one-tap map directions.' },
  { icon: Gift, title: 'Blessings, near or far', body: 'Share optional UPI gifting details with your guests.' },
];

const themes = [
  { name: 'The Royal Edit', tone: 'from-[#ead8bd] to-[#b88d65]', tag: 'Regal · Timeless' },
  { name: 'Garden Romance', tone: 'from-[#e8d8d2] to-[#b98783]', tag: 'Floral · Dreamy' },
  { name: 'Modern Heirloom', tone: 'from-[#e9e0ce] to-[#9e9b78]', tag: 'Minimal · Elegant' },
];

export default function Home() {
  return (
    <Layout title="Vivaah – Home">
      <main className="overflow-hidden">
        {/* Hero section */}
        <section className="hero-pattern relative px-6 pb-20 pt-16 md:pb-28 md:pt-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.05fr_.95fr]">
            <div className="max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9c6ad] bg-white/60 px-4 py-2 text-xs tracking-[.16em] text-[#8b6848]">
                <Sparkles size={14} /> A NEW WAY TO INVITE
              </div>
              <h1 className="serif text-5xl leading-[1.08] tracking-tight md:text-7xl">
                The beginning of <em className="font-normal text-rose">forever</em>, beautifully invited.
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-8 text-[#75645c]">
                Create a wedding invitation that feels like your story. Thoughtful details, graceful design and a little bit of magic — all in one link.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link href="/create" className="rounded-full bg-[#30231f] px-7 py-4 text-white shadow-lg shadow-[#30231f]/10 hover:bg-rose">
                  Create your invitation <ArrowRight className="ml-3 inline" size={17} />
                </Link>
                <a href="#designs" className="px-3 py-3 text-sm underline decoration-[#b58a52] underline-offset-4">
                  Explore the designs
                </a>
              </div>
              <div className="mt-12 flex flex-wrap gap-6 text-xs text-[#8b776c]">
                <span><Check className="mr-1 inline text-rose" size={14} /> Free to create</span>
                <span><Check className="mr-1 inline text-rose" size={14} /> Made for mobile</span>
                <span><Check className="mr-1 inline text-rose" size={14} /> Share in one tap</span>
              </div>
            </div>
            {/* Visual mockup */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-5 rounded-[48%] border border-[#d9c6ad]" />
              <div className="relative rounded-[220px_220px_24px_24px] bg-gradient-to-b from-[#e8d8c5] to-[#b98b75] p-3 shadow-2xl shadow-[#654b3c]/20">
                <div className="rounded-[210px_210px_18px_18px] border border-white/70 bg-[#fbf7f1] px-7 pb-12 pt-16 text-center">
                  <div className="serif text-xs tracking-[.3em] text-[#a17b54]">TOGETHER WITH OUR FAMILIES</div>
                  <div className="my-8 gold-line" />
                  <div className="serif text-5xl leading-tight">
                    Aarav <span className="block text-rose">&amp;</span> Meera
                  </div>
                  <p className="mt-7 text-xs tracking-[.25em] text-[#8b776c]">ARE GETTING MARRIED</p>
                  <div className="my-8 gold-line" />
                  <p className="serif text-2xl text-[#8c604f]">Save the date</p>
                  <p className="mt-2 text-sm tracking-[.2em]">12 · 02 · 2027</p>
                  <div className="mt-10 text-3xl text-[#b58a52]">❋</div>
                  <p className="mt-2 text-[10px] tracking-[.22em] text-[#8b776c]">BENGALURU · INDIA</p>
                </div>
              </div>
              <div className="absolute -bottom-5 -left-8 rounded-2xl border border-[#e8d8c5] bg-white/90 px-5 py-3 shadow-xl">
                <span className="serif text-lg">Made with love</span>
                <Heart className="ml-2 inline text-rose" size={15} />
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs tracking-[.25em] text-rose">MORE THAN AN INVITATION</p>
            <h2 className="serif mt-4 text-4xl md:text-5xl">A little world for your big day.</h2>
            <p className="mt-5 leading-7 text-[#75645c]">All the details your loved ones need, wrapped in an experience they’ll remember.</p>
          </div>
          <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, body }) => (
              <div key={title} className="border-t border-[#d9c6ad] pt-6">
                <Icon className="text-rose" size={24} />
                <h3 className="serif mt-5 text-2xl">{title}</h3>
                <p className="mt-3 leading-7 text-[#75645c]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <HowItWorks />
        <TemplateCarousel />
        {/* Designs */}
        <section id="designs" className="bg-[#f2e9df] px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="text-xs tracking-[.25em] text-rose">THE COLLECTION</p>
                <h2 className="serif mt-4 text-4xl md:text-5xl">Find your kind of beautiful.</h2>
              </div>
              <p className="max-w-md leading-7 text-[#75645c]">A considered collection of invitation styles, ready to make your own.</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {themes.map((theme, i) => (
                <div key={theme.name} className="group">
                  <div className={`flex aspect-[4/5] items-center justify-center rounded-t-[180px] bg-gradient-to-br ${theme.tone} p-5 transition duration-500 group-hover:-translate-y-2`}>
                    <div className="flex h-full w-full flex-col items-center justify-center border border-white/70 text-center text-[#4b352c]">
                      <span className="text-3xl">✳</span>
                      <p className="serif mt-8 text-3xl">Aarav</p>
                      <p className="serif text-2xl italic">&amp;</p>
                      <p className="serif text-3xl">Meera</p>
                      <p className="mt-8 text-[9px] tracking-[.3em]">12 FEBRUARY 2027</p>
                    </div>
                  </div>
                  <div className="flex justify-between border-b border-[#d9c6ad] py-4">
                    <div>
                      <h3 className="serif text-xl">{theme.name}</h3>
                      <p className="mt-1 text-xs text-[#8b776c]">{theme.tag}</p>
                    </div>
                    <span className="text-sm text-rose">0{i + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing (kept for SEO, also reachable via /pricing) */}
        <section id="pricing" className="mx-auto max-w-5xl px-6 py-24 text-center">
          <p className="text-xs tracking-[.25em] text-rose">SIMPLE, THOUGHTFUL PRICING</p>
          <h2 className="serif mt-4 text-4xl md:text-5xl">A beautiful beginning, made easy.</h2>
          <div className="mx-auto mt-10 max-w-md rounded-3xl border border-[#d9c6ad] bg-white/70 p-9 shadow-xl shadow-[#654b3c]/5">
            <p className="text-sm text-[#8b776c]">One celebration. One lovely link.</p>
            <p className="serif mt-3 text-6xl text-rose">₹499</p>
            <p className="mt-2 text-sm text-[#8b776c]">One-time invitation publishing fee</p>
            <div className="my-7 gold-line" />
            <ul className="space-y-3 text-left text-sm">
              {[
                'Create and preview before publishing',
                'Personalised wedding invitation page',
                'Shareable custom link',
                'Edit event details after publishing',
                'Guest-friendly mobile experience',
              ].map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <Check className="mr-2 inline text-rose" size={16} />
                  {x}
                </li>
              ))}
            </ul>
            <a href="/create" className="mt-8 block rounded-full bg-[#30231f] px-6 py-4 text-white hover:bg-rose">
              Start creating <ArrowRight className="ml-2 inline" size={16} />
            </a>
          </div>
        </section>

      </main>
    </Layout>
  );
}
