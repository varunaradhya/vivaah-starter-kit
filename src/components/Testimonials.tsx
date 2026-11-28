import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface Testimonial {
  name: string;
  quote: string;
  avatar: string; // URL to avatar image (placeholder)
}

const testimonials: Testimonial[] = [
  {
    name: 'Riya & Arjun',
    quote: 'Vivaah made our invitation look like a royal story. Our guests loved it!',
    avatar: '/images/avatar1.jpg',
  },
  {
    name: 'Sneha & Karan',
    quote: 'The live‑preview helped us perfect every detail before publishing.',
    avatar: '/images/avatar2.jpg',
  },
  {
    name: 'Anita & Rohit',
    quote: 'Simple, elegant and mobile‑first. Perfect for our families.',
    avatar: '/images/avatar3.jpg',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const prev = () => setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  const { name, quote, avatar } = testimonials[index];

  return (
    <section className="bg-background py-20 px-6" id="testimonials">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="serif text-4xl md:text-5xl">What our couples say</h2>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            aria-label="Previous testimonial"
            onClick={prev}
            className="rounded-full bg-[#e8ddd1] p-2 hover:bg-[#d4c5b2]"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex flex-col items-center gap-4">
            <img
              src={avatar}
              alt={name}
              className="h-16 w-16 rounded-full border-2 border-rose object-cover"
            />
            <p className="text-lg italic text-[#75645c]">“{quote}”</p>
            <p className="font-medium text-[#30231f]">{name}</p>
          </div>
          <button
            aria-label="Next testimonial"
            onClick={next}
            className="rounded-full bg-[#e8ddd1] p-2 hover:bg-[#d4c5b2]"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
