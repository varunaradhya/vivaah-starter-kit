import Link from 'next/link';
import { ReactNode } from 'react';
import { colors } from '@/lib/brand';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Layout({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <html lang="en">
      <head>
        <title>{title ?? 'Vivaah'}</title>
        <meta name="description" content="Elegant Indian wedding invitations" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-background font-sans text-[#30231f]">
        {/* Header – shared navigation */}
        <header className="border-b border-[#e8ddd1] bg-white/70 flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/" className="serif text-3xl">
              vivaah<span className="text-rose">.</span>
            </Link>
            <LanguageSwitcher />
          </div>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <Link href="#experience" className="hover:text-rose">
              Experience
            </Link>
            <Link href="#designs" className="hover:text-rose">
              Designs
            </Link>
            <Link href="/pricing" className="hover:text-rose">
              Pricing
            </Link>
            <Link href="/faq" className="hover:text-rose">
              FAQ
            </Link>
            <Link href="/contact" className="hover:text-rose">
              Contact
            </Link>
          </nav>
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <Link href="/" className="serif text-3xl">
              vivaah<span className="text-rose">.</span>
            </Link>
            <nav className="hidden items-center gap-8 text-sm md:flex">
              <Link href="#experience" className="hover:text-rose">
                Experience
              </Link>
              <Link href="#designs" className="hover:text-rose">
                Designs
              </Link>
              <Link href="/pricing" className="hover:text-rose">
                Pricing
              </Link>
              <Link href="/faq" className="hover:text-rose">
                FAQ
              </Link>
              <Link href="/contact" className="hover:text-rose">
                Contact
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        {/* Footer – same as original */}
        <footer className="border-t border-[#e4d7c9] px-6 py-10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-[#8b776c] md:flex-row">
            <span className="serif text-2xl text-[#30231f]">vivaah.</span>
            <span>Made for moments that matter. © {new Date().getFullYear()} Vivaah</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
