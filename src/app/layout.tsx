import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import { ToastProvider } from '@/context/ToastContext';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.instagram.com/klawsby.k.26/'),
  title: 'KLAWS BY K | Your next obsession. Luxury Nail Art & Custom Press-Ons',
  description:
    'Premium custom press-on nails and professional physical nail services based in Ulhasnagar & Kalyan, Maharashtra. Classy, glossy and always on point.',
  keywords: [
    'Nail Art',
    'Press-On Nails',
    'KLAWS BY K',
    'Ulhasnagar Nails',
    'Kalyan Nail Studio',
    'Bespoke Nails',
    'Nail Artist India',
  ],
  openGraph: {
    title: 'KLAWS BY K | Your next obsession.',
    description: 'Bespoke press-on nails & professional nail artistry. Classy, glossy and always on point.',
    url: 'https://www.instagram.com/klawsby.k.26/',
    siteName: 'KLAWS BY K',
    images: [
      {
        url: '/images/hero/hero-cherry-bloom.jpg',
        width: 1200,
        height: 1200,
        alt: 'KLAWS BY K Nail Artistry',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#FFFDFB] text-[#33272B] antialiased">
        <ToastProvider>
          <AnnouncementBar />
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </ToastProvider>
        <Script
          id="formsly-embed-ymhvq6mh"
          src="https://app.forms.ly/embed.js"
          strategy="afterInteractive"
          data-formsly-id="ymhvq6mh"
          data-formsly-mode="popover"
          data-formsly-position="right"
          data-formsly-color="#33272B"
          data-formsly-label="Enquire Now"
          data-formsly-pass-params=""
        />
      </body>
    </html>
  );
}

