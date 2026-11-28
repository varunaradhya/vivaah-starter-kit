export default async function InvitationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <main className="hero-pattern flex min-h-screen items-center justify-center px-5 py-16">
    <section className="w-full max-w-xl rounded-[220px_220px_24px_24px] border border-[#d9c6ad] bg-[#fbf7f1] px-8 py-20 text-center shadow-2xl">
      <p className="text-xs tracking-[.3em] text-[#a17b54]">YOU ARE INVITED</p>
      <div className="my-8 gold-line"/>
      <h1 className="serif text-5xl">Your celebration awaits</h1>
      <p className="mt-6 text-[#75645c]">Invitation preview for <strong>{slug}</strong></p>
      <div className="my-8 gold-line"/>
      <p className="serif text-2xl text-rose">With love, and togetherness.</p>
    </section>
  </main>;
}
