import type { Locale } from '@/i18n/config';
import { locales } from '@/i18n/config';
import type { Metadata } from 'next';

export const SITE_URL = 'https://zide.fr';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og/zide_banner.png`;

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  en: 'en_US',
  fr: 'fr_FR',
};

export const getLocalizedUrl = (locale: Locale, path = '') => `${SITE_URL}/${locale}${path}`;

export const getLanguageAlternates = (path = '') => ({
  ...Object.fromEntries(locales.map((locale) => [locale, getLocalizedUrl(locale, path)])),
  'x-default': getLocalizedUrl('en', path),
});

type PageMetadataOptions = {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  image?: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
  publishedTime?: Date;
  modifiedTime?: Date;
};

export const buildPageMetadata = ({
  locale,
  path = '',
  title,
  description,
  image = DEFAULT_OG_IMAGE,
  noIndex,
  absoluteTitle,
  publishedTime,
  modifiedTime,
}: PageMetadataOptions): Metadata => {
  const url = getLocalizedUrl(locale, path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    robots: noIndex ? { index: false, follow: true } : undefined,
    alternates: {
      canonical: url,
      languages: getLanguageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Zide',
      images: [{ url: image, alt: title }],
      locale: OPEN_GRAPH_LOCALES[locale],
      alternateLocale: locales.filter((other) => other !== locale).map((other) => OPEN_GRAPH_LOCALES[other]),
      ...(publishedTime ? { type: 'article', publishedTime: publishedTime.toISOString(), modifiedTime: modifiedTime?.toISOString() } : { type: 'website' }),
    },
    twitter: {
      card: 'summary_large_image',
      site: '@ZideStudio',
      title,
      description,
      images: [image],
    },
  };
};
