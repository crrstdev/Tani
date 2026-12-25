import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SITE_URL } from '@/lib/i18n';
import { getDictionary } from '@/data/translations';

const jakarta = localFont({
  src: './fonts/plus-jakarta-sans-latin.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/jetbrains-mono-latin.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-mono',
  display: 'swap',
});

const defaultDict = getDictionary('id');

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#173D2B',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'TaniBeras.com',
  title: {
    default: defaultDict.meta.homeTitle,
    template: '%s',
  },
  description: defaultDict.meta.homeDescription,
  authors: [{ name: 'TaniBeras.com', url: SITE_URL }],
  creator: 'TaniBeras.com',
  publisher: 'TaniBeras.com',
  category: 'Agriculture & Food',
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'icon',
        url: '/android-chrome-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        rel: 'icon',
        url: '/android-chrome-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-[#171D18] antialiased selection:bg-[#4D8B43]/20 selection:text-[#173D2B]"
      >
        {children}
      </body>
    </html>
  );
}
