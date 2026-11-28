import Layout from '@/components/Layout';

export default function FAQPage() {
  const items = [
    {
      q: 'What does the publishing fee include?',
      a: 'A unique, SEO‑friendly URL, custom domain support (later), guest‑book, music, gallery & analytics.',
    },
    {
      q: 'Can I edit after publishing?',
      a: 'Yes – you can update event details, gallery, and text anytime from the dashboard.',
    },
    {
      q: 'Is my data safe?',
      a: 'All data is stored in Supabase with Row‑Level Security and encrypted at rest.',
    },
    {
      q: 'Do you support Indian languages?',
      a: 'All major Indian languages are supported via the AI translation engine.',
    },
  ];
  return (
    <Layout title="FAQ – Vivaah">
      <section className="mx-auto max-w-2xl py-12">
        <h1 className="serif text-4xl text-center mb-8">Frequently asked questions</h1>
        {items.map(({ q, a }) => (
          <details key={q} className="mb-6 rounded border border-[#e5d8cb] bg-white/70 p-4">
            <summary className="font-medium text-rose cursor-pointer">{q}</summary>
            <p className="mt-2 text-[#75645c]">{a}</p>
          </details>
        ))}
      </section>
    </Layout>
  );
}
