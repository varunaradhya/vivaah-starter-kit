import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vivaah — Digital Wedding Invitations',
  description: 'Create a beautiful digital wedding invitation in minutes with Vivaah.',
  robots: process.env.VERCEL_ENV === 'preview' ? { index: false, follow: false } : { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
