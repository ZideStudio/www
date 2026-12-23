import type { Locale } from '@/i18n/config';
import { JsonLd } from '@components/JsonLd';
import { PageHeader } from '@components/PageHeader';
import { Reveal } from '@components/Reveal';
import { buildPageMetadata, SITE_URL } from '@utils/seo';
import { getPageStructuredData } from '@utils/structuredData';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { Languages } from './languages';
import { Presentation } from './presentation';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo.about' });

  return buildPageMetadata({
    locale: locale as Locale,
    path: '/about',
    title: t('title'),
    description: t('description'),
    image: `${SITE_URL}/assets/og/about.png`,
  });
}

export default function AboutPage({ params }: PageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const seo = useTranslations('seo.about');
  const t = useTranslations('about');

  return (
    <div className="text-text flex flex-col space-y-20">
      <JsonLd data={getPageStructuredData(locale as Locale, { type: 'AboutPage', path: '/about', name: seo('title'), description: seo('description') })} />
      <PageHeader
        title={t('banner.title')}
        descriptionEn={t('banner.description')}
        descriptionFr={t('banner.description')}
        imagePath="/assets/background/about.jpg"
      />
      <div className="flex flex-col space-y-40">
        <Reveal immediate>
          <Presentation />
        </Reveal>
        <Reveal once amount={0.1}>
          <Languages />
        </Reveal>
      </div>
    </div>
  );
}
