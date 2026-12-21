import { createNavigation } from 'next-intl/navigation';
import { defineRouting } from 'next-intl/routing';
import { defaultLocale, locales } from './config';

export const routing = defineRouting({
  locales,
  defaultLocale,
  localePrefix: 'always',
  // The visitor's language is only remembered on a manual choice, see the middleware
  localeCookie: false,
  // hreflang is already provided by the page metadata
  alternateLinks: false,
});

export const { Link, redirect, usePathname, useRouter } = createNavigation(routing);
