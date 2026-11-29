import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, Eye, FilePlus2, MoreHorizontal, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { supabaseAdmin } from '@/lib/supabaseAdmin';

export const revalidate = 0; // Disable static caching

async function getDrafts() {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get('sb-access-token')?.value;
  if (!accessToken) redirect('/login');
  const { data: auth, error: authError } = await supabase.auth.getUser(accessToken);
  if (authError || !auth.user) redirect('/login');
  const { data, error } = await supabaseAdmin.from('invitations').select('*').eq('user_id', auth.user.id).order('created_at', { ascending: false });
  if (error) return { drafts: [], error: 'We could not load your invitations. Check that the Supabase server key and invitation table are configured.' };
  return { drafts: data.map((inv) => ({
    names: `${inv.bride_name || 'Bride'} & ${inv.groom_name || 'Groom'}`,
    date: inv.event_date ?? 'Date to be announced',
    status: inv.status === 'paid' ? 'Paid' : inv.status === 'published' ? 'Published' : 'Draft',
    theme: inv.template ?? 'Vivaah',
    slug: inv.slug,
  })), error: '' };
}


import Layout from '@/components/Layout';

export default async function DashboardPage() {
  const { drafts: draftList, error: draftError } = await getDrafts();
  return (
    <Layout title="Dashboard – Vivaah">
      <main className="min-h-screen bg-[#fbf7f1]">
        {/* Header */}
        <header className="border-b border-[#e8ddd1] bg-white/70">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <Link href="/" className="serif text-3xl">
              vivaah<span className="text-rose">.</span>
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <span className="hidden text-[#8b776c] sm:inline">Welcome to your space</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#ead8c5] serif">V</div>
            </div>
          </div>
        </header>

        {/* Main content */}
        <div className="mx-auto max-w-7xl px-6 py-12">
          {draftError && <p role="alert" className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-950">{draftError}</p>}
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs tracking-[.22em] text-rose">YOUR WEDDING STUDIO</p>
              <h1 className="serif mt-3 text-4xl">Your celebrations, all in one place.</h1>
              <p className="mt-3 text-[#75645c]">Create, personalize and share your wedding invitation.</p>
            </div>
            <Link href="/create" className="rounded-full bg-[#30231f] px-6 py-3 text-sm text-white hover:bg-rose">
              <FilePlus2 className="mr-2 inline" size={16} /> Create invitation
            </Link>
          </div>

          {/* Drafts / Invitations grid */}
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {draftList.map((d, i) => (
              <article key={d.slug} className="overflow-hidden rounded-3xl border border-[#e5d8cb] bg-white/75">
                <div className={`flex h-40 items-center justify-center ${i === 0 ? 'bg-gradient-to-br from-[#ead8bd] to-[#b88d65]' : 'bg-gradient-to-br from-[#e8d8d2] to-[#b98783]'}`}>
                  <div className="text-center text-[#4b352c]">
                    <p className="text-xs tracking-[.25em]">TOGETHER WITH OUR FAMILIES</p>
                    <p className="serif mt-3 text-3xl">{d.names}</p>
                    <p className="mt-2 text-[10px] tracking-[.2em]">{d.date}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="serif text-2xl">{d.names}</h3>
                      <p className="mt-1 text-sm text-[#8b776c]">{d.date} · {d.theme}</p>
                    </div>
                    <span className={`rounded-full px-3 py-1 text-xs ${d.status === 'Published' ? 'bg-[#e7f0e6] text-[#476b49]' : 'bg-[#f4eadb] text-[#8b6848]'}`}>
                      {d.status}
                    </span>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/create" className="rounded-full bg-[#30231f] px-4 py-2.5 text-xs text-white">
                      Edit invitation
                    </Link>
                    <Link href={`/invitation/${d.slug}`} className="rounded-full border border-[#d9c6ad] px-4 py-2.5 text-xs">
                      Preview <Eye className="ml-1 inline" size={13} />
                    </Link>
                    <button className="rounded-full border border-[#d9c6ad] px-3 py-2.5 text-xs" aria-label="More invitation actions">
                      <MoreHorizontal size={15} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
            {draftList.length === 0 && <p className="text-sm text-[#75645c]">You have no invitations yet. Create your first draft to get started.</p>}
          </div>

          {/* AI assistance placeholder */}
          <div className="mt-10 rounded-3xl bg-[#f1e7dc] p-7 md:flex md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-rose">
                <Sparkles size={17} />
                <span className="text-xs tracking-[.2em]">A LITTLE HELP FROM AI</span>
              </div>
              <h3 className="serif mt-3 text-2xl">Let your story find the words.</h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#75645c]">
                Our upcoming story assistant will help polish your love story while keeping your memories and details yours.
              </p>
            </div>
            <Link href="/create" className="mt-5 inline-flex items-center rounded-full border border-[#b58a52] px-5 py-3 text-sm md:mt-0">
              Start a draft <ArrowUpRight className="ml-2" size={15} />
            </Link>
          </div>

        </div>
      </main>
    </Layout>
  );
}

// Simple stat component – may be used in future enhancements
function Stat({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-2xl border border-[#e5d8cb] bg-white/70 p-5">
      <p className="text-sm text-[#8b776c]">{label}</p>
      <p className="serif mt-2 text-4xl">{value}</p>
      <p className="mt-1 text-xs text-[#9b8b80]">{hint}</p>
    </div>
  );
}
