import Layout from '@/components/Layout';

export default function PricingPage() {
  return (
    <Layout title="Pricing – Vivaah">
      <section className="mx-auto max-w-md rounded-3xl border border-[#d9c6ad] bg-white/70 p-9 text-center">
        <h1 className="serif text-6xl text-rose">₹499</h1>
        <p className="mt-2 text-sm text-[#8b776c]">
          One‑time invitation publishing fee (configurable via admin later)
        </p>
        <ul className="mt-7 space-y-3 text-left text-sm">
          {[
            'Create & preview before publishing',
            'Personalised wedding page',
            'Shareable custom link',
            'Edit after publishing',
            'Guest‑friendly mobile experience',
          ].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <svg className="h-4 w-4 text-rose" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 6L9 17l-5-5" />
              </svg>
              {item}
            </li>
          ))}
        </ul>
        <a href="/create" className="mt-8 inline-block rounded-full bg-primary px-6 py-4 text-white hover:bg-rose">
          Start creating
        </a>
      </section>
    </Layout>
  );
}
