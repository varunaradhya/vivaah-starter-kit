import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vivaah — Wedding invitations, beautifully yours',
  description: 'Create a beautiful, interactive digital wedding invitation for your special day.',
};

import Head from 'next/head';

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="font-sans">
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>
      <body>{children}</body>
    </html>
  );
}
