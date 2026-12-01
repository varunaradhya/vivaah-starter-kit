import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

export default function Layout({ children, title }: { children: ReactNode; title?: string }) {
  const onDashboard = title?.toLowerCase().startsWith('dashboard');
  return (
    <div className="app-shell" data-page-title={title}>
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="brand-mark" aria-label="GetShaadiLink home">
            <Image src="https://getshaadilink.in/logo_transparent.png" alt="" width={28} height={28} unoptimized />
            <span>GET <span className="brand-gold">SHAADI</span> LINK</span>
          </Link>
          <Link className="manage-card-link" href={onDashboard ? '/dashboard' : '/login'}><span aria-hidden="true">{onDashboard ? '✦' : '🔑'}</span> {onDashboard ? 'My Studio' : 'Manage Card'}</Link>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-sparkles" aria-hidden="true">🌸　✦　🌸</div>
        <Link href="/" className="brand-mark footer-brand" aria-label="GetShaadiLink home">
          <Image src="https://getshaadilink.in/logo_transparent.png" alt="" width={32} height={32} unoptimized />
          <span>GET <span className="brand-gold">SHAADI</span> LINK</span>
        </Link>
        <p>Premium Interactive Digital Wedding Invitations</p>
        <a className="footer-instagram" href="https://instagram.com/getshaadilink.in" target="_blank" rel="noreferrer">FOLLOW US ON INSTAGRAM</a>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/pricing">Pricing Details</Link><i>•</i><Link href="/faq">Terms &amp; FAQs</Link><i>•</i><Link href="/faq">Privacy Policy</Link><i>•</i><Link href="/pricing">Refund/Cancellation</Link><i>•</i><a href="mailto:hello@getshaadilink.in">Contact Us</a>
        </nav>
        <small>© {new Date().getFullYear()} SHAADILINK · GETSHAADILINK.IN · MADE WITH ❤️ IN BENGALURU 🇮🇳</small>
      </footer>
    </div>
  );
}
