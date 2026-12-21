import { locales, type Locale } from '@/i18n/config';
import { hasLocale } from 'next-intl';

export const getBrowserLocale = (acceptLanguage: string | null) =>
  acceptLanguage
    ?.split(',')
    .map((entry) => {
      const [tag, quality = '1'] = entry.trim().split(';q=');
      return { language: tag.split('-')[0].toLowerCase(), quality: Number(quality) };
    })
    .filter(({ quality }) => quality > 0)
    .sort((a, b) => b.quality - a.quality)
    .map(({ language }) => language)
    .find((language): language is Locale => hasLocale(locales, language));
