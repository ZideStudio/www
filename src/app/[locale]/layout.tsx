// app/layout.tsx

import { Footer } from '@components/Footer';
import { MotionProvider } from '@components/MotionProvider';
import Navbar from '@components/NavBar';
import { ScrollBar } from '@components/ScrollBar';
import ScrollToTop from '@components/ScrollToTop';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import { Bebas_Neue } from 'next/font/google';
import localFont from 'next/font/local';
import { notFound } from 'next/navigation';
import 'primeicons/primeicons.css';
import { Toaster } from 'react-hot-toast';
import defaultTailwindColors from 'tailwindcss/colors';
import { tailwindColors } from '../../constants/tailwindColors';
import { locales } from '../../i18n/config';
import { SITE_URL } from '../../utils/seo';
import '../globals.css';

const spaceGrotesk = localFont({
  src: '../../fonts/SpaceGrotesk-Variable.ttf',
  variable: '--font-space-grotesk',
  weight: '300 700',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  variable: '--font-bebas-neue',
  weight: '400',
  subsets: ['latin'],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  if (!hasLocale(locales, locale)) {
    return {};
  }

  const t = await getTranslations({ locale, namespace: 'seo.home' });

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: 'Zide', template: '%s | Zide' },
    description: t('description'),
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!hasLocale(locales, locale)) {
    notFound();
  }

  // Enable static rendering and set the locale context
  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <meta name="google-site-verification" content="oSycr6s-tbcxcGBjTexUhsgH0NinsvxBXBhOokbBPRk" />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7960999043141760" crossOrigin="anonymous" />
      </head>
      <body className={`${spaceGrotesk.variable} ${bebasNeue.variable} antialiased`}>
        <NextIntlClientProvider messages={messages} locale={locale}>
          <Toaster
            toastOptions={{
              style: {
                border: '10px',
                background: tailwindColors.toast,
                color: defaultTailwindColors.white,
              },
            }}
          />
          <MotionProvider>
            <ScrollBar />
            <Navbar />
            {children}
            <Footer />
            <ScrollToTop />
          </MotionProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
