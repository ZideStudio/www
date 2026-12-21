import { hasLocale } from 'next-intl';
import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { locales, PREFERRED_LOCALE_COOKIE } from './i18n/config';
import { routing } from './i18n/routing';
import { getBrowserLocale } from './utils/locale';

const BOT_USER_AGENT = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|google-inspectiontool|lighthouse/i;

const handleI18nRouting = createMiddleware(routing);

// Bots must always get the URL they ask for, otherwise one of the languages would never be indexed
const isBrowserNavigation = ({ method, headers }: NextRequest) =>
  method === 'GET' && (headers.get('sec-fetch-dest') ?? 'document') === 'document' && !BOT_USER_AGENT.test(headers.get('user-agent') ?? '');

export default function middleware(request: NextRequest) {
  const preferred = request.cookies.get(PREFERRED_LOCALE_COOKIE)?.value;
  const locale = hasLocale(locales, preferred) ? preferred : getBrowserLocale(request.headers.get('accept-language'));
  const [, prefix] = request.nextUrl.pathname.split('/');

  if (locale && locale !== prefix && isBrowserNavigation(request)) {
    const url = request.nextUrl.clone();
    const path = hasLocale(locales, prefix) ? url.pathname.slice(prefix.length + 1) : url.pathname;
    url.pathname = `/${locale}${path === '/' ? '' : path}`;
    return NextResponse.redirect(url);
  }

  return handleI18nRouting(request);
}

export const config = {
  matcher: ['/((?!api|_next|favicon.ico|robots.txt|sitemap.xml|manifest.webmanifest|logo192.png|logo512.png|assets).*)'],
};
