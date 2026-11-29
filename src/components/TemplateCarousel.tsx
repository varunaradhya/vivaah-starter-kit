import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

// Placeholder template data – replace with real designs later
const templates = [
  { name: 'Royal Palace', slug: 'royal-palace', bg: 'bg-[#e8d8c5]' },
  { name: 'Midnight Diya', slug: 'midnight-diya', bg: 'bg-[#2c1a4d] text-white' },
  { name: 'Temple Lotus', slug: 'temple-lotus', bg: 'bg-[#f2e9df]' },
  { name: 'Royal Elephant', slug: 'royal-elephant', bg: 'bg-[#fbf7f1]' },
  { name: 'Sacred Knot', slug: 'sacred-knot', bg: 'bg-[#e9e0ce]' },
  { name: 'Marigold Garland', slug: 'marigold-garland', bg: 'bg-[#fff7e6]' },
];

export default function TemplateCarousel() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24" id="templates">
      <h2 className="serif text-center text-4xl md:text-5xl mb-8">Choose a template</h2>
      <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6">
        {templates.map((t) => (
          <div
            key={t.slug}
            className={`flex-shrink-0 w-64 rounded-lg border border-[#d9c6ad] ${t.bg} p-6`}
          >
            <div className="h-40 bg-white/30 rounded mb-4 flex items-center justify-center">
              <span className="text-lg font-medium text-[#30231f]">{t.name}</span>
            </div>
            <h3 className="serif text-xl text-[#30231f] mb-2">{t.name}</h3>
            <p className="text-sm text-[#75645c]">Preview of the {t.name} invitation.</p>
            <Link href={`/?template=${t.slug}#form-container`} className="mt-4 inline-block rounded-full bg-[#30231f] px-4 py-2 text-white hover:bg-rose">
              Select <ArrowRight className="inline" size={14} />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
