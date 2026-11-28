import Link from 'next/link';
import type { ReactNode } from 'react';

export default function Layout({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <div className="app-shell" data-page-title={title}>
      <header className="site-header">
        <div className="site-header-inner">
          <Link href="/" className="brand-mark" aria-label="GetShaadiLink home">
            <span className="brand-symbol" aria-hidden="true">✦</span>
            <span>GET<span className="brand-gold">SHAADI</span>LINK</span>
          </Link>
          <Link className="manage-card-link" href="/login">↗ <span>Manage Card</span></Link>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <Link href="/" className="brand-mark"><span className="brand-symbol" aria-hidden="true">✦</span><span>GET<span className="brand-gold">SHAADI</span>LINK</span></Link>
        <p>Beautiful invitations for moments that matter.</p>
        <div className="footer-links">
          <Link href="/pricing">Pricing</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/login">Manage card</Link>
        </div>
        <small>© {new Date().getFullYear()} GetShaadiLink · Made with love in Bengaluru, India</small>
      </footer>
    </div>
  );
}
