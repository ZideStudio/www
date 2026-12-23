import type { Locale } from '@/i18n/config';
import { JsonLd } from '@components/JsonLd';
import { PageHeader } from '@components/PageHeader';
import { buildPageMetadata, SITE_URL } from '@utils/seo';
import { getPageStructuredData } from '@utils/structuredData';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { Members } from './members';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo.team' });

  return buildPageMetadata({
    locale: locale as Locale,
    path: '/team',
    title: t('title'),
    description: t('description'),
    image: `${SITE_URL}/assets/og/team.jpg`,
  });
}

export default function TeamPage({ params }: PageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const seo = useTranslations('seo.team');
  const t = useTranslations('team');

  return (
    <div className="text-text space-y-20">
      <JsonLd data={getPageStructuredData(locale as Locale, { type: 'WebPage', path: '/team', name: seo('title'), description: seo('description') })} />
      <PageHeader
        title={t('banner.title')}
        descriptionEn={t('banner.description')}
        descriptionFr={t('banner.description')}
        imagePath="/assets/background/team.jpg"
      />
      <Members />
    </div>
  );
}
