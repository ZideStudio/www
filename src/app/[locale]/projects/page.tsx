import type { Locale } from '@/i18n/config';
import { JsonLd } from '@components/JsonLd';
import { PageHeader } from '@components/PageHeader';
import { buildPageMetadata, SITE_URL } from '@utils/seo';
import { getPageStructuredData, getProjectListStructuredData } from '@utils/structuredData';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { Projects } from './client';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo.projects' });

  return buildPageMetadata({
    locale: locale as Locale,
    path: '/projects',
    title: t('title'),
    description: t('description'),
    image: `${SITE_URL}/assets/og/projects.png`,
  });
}

export default function Page({ params }: PageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const seo = useTranslations('seo.projects');
  const t = useTranslations('projects');

  return (
    <div className="text-text">
      <JsonLd
        data={getPageStructuredData(
          locale as Locale,
          { type: 'CollectionPage', path: '/projects', name: seo('title'), description: seo('description') },
          getProjectListStructuredData(locale as Locale),
        )}
      />
      <PageHeader
        title={t('banner.title')}
        descriptionEn={t('banner.description')}
        descriptionFr={t('banner.description')}
        imagePath="/assets/background/projects.jpg"
      />
      <Projects />
    </div>
  );
}
