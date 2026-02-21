import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://blog-app.vercel.app'),
  title: {
    default: 'Blog App - Share Your Stories',
    template: '%s | Blog App',
  },
  description:
    'A modern blog application built with Next.js, featuring rich text editing, SEO optimization, and a beautiful user interface.',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://blog-app.vercel.app',
    siteName: 'Blog App',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
        width: 1200,
        height: 630,
        alt: 'Blog App',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@blogapp',
    images: [
      {
        url: 'https://bolt.new/static/og_default.png',
        alt: 'Blog App',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
