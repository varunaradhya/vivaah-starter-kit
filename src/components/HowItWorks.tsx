import { Check } from 'lucide-react';

const steps = [
  { title: 'Choose a template', description: 'Pick one of six premium designs tailored for Indian weddings.' },
  { title: 'Add your details', description: 'Enter names, date, venue, photos, music and more.' },
  { title: 'Publish & share', description: 'Pay ₹499 once and get a beautiful live link for guests.' },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24" id="how-it-works">
      <h2 className="serif text-center text-4xl md:text-5xl mb-12">How it works</h2>
      <div className="grid gap-8 md:grid-cols-3">
        {steps.map((s, i) => (
          <div key={i} className="flex flex-col items-center text-center p-6 border border-[#d9c6ad] rounded-lg">
            <Check className="text-rose" size={36} />
            <h3 className="serif text-2xl mt-4 mb-2">{s.title}</h3>
            <p className="text-[#75645c]">{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
