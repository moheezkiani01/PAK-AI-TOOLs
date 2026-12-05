import type { Metadata, Viewport } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { TabBar } from '@/components/TabBar';
import { WhatsAppFab } from '@/components/WhatsAppFab';
import { CurrencyProvider } from '@/components/CurrencyContext';
import { JsonLd } from '@/components/JsonLd';
import { getSiteSchema } from '@/lib/schema';
import { SITE } from '@/lib/site.config';

/* Futurepedia exact fonts: Inter for body, Plus Jakarta Sans for headings. */
const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#567beb',
  colorScheme: 'light dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: {
    default: 'AI Tools & Subscriptions in Pakistan | PakAITools',
    template: '%s | PakAITools',
  },
  description:
    'Buy AI tools, design apps, VPNs and streaming plans in Pakistan with PKR pricing. Pay by JazzCash, EasyPaisa, SadaPay, NayaPay, UBL (bank transfer) and Binance (international). Fast delivery.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-96.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'en_PK',
    siteName: SITE.name,
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'PakAITools: AI tools and subscriptions in Pakistan, priced in PKR' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-default.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteSchema = getSiteSchema();

  return (
    <html lang="en-PK" suppressHydrationWarning className={`${inter.variable} ${plusJakarta.variable}`}>
      <head>
        <JsonLd schema={siteSchema} />
        {/* Theme before paint: saved choice wins, otherwise the visitor's system setting (light/dark). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('pat_theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`,
          }}
        />
      </head>
      <body className="antialiased flex flex-col min-h-screen">
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <CurrencyProvider>
          <Header />
          <main id="main" className="flex-1 max-w-[1376px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-3 md:pt-4 pb-4 md:pb-6">
            {children}
          </main>
          <Footer />
          <TabBar />
          <WhatsAppFab />
        </CurrencyProvider>
      </body>
    </html>
  );
}
