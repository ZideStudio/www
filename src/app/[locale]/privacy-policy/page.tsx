import type { Locale } from '@/i18n/config';
import { Title } from '@components/Title';
import { buildPageMetadata } from '@utils/seo';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo.privacyPolicy' });

  return buildPageMetadata({ locale: locale as Locale, path: '/privacy-policy', title: t('title'), description: t('description') });
}

export default function PrivacyPolicy({ params }: PageProps) {
  setRequestLocale(use(params).locale);
  const t = useTranslations('privacyPolicy');

  return (
    <main className="text-text container mx-auto px-4 pt-8">
      <Title as="h1" className="mb-8 text-center text-4xl">
        {t('title')}
      </Title>

      <div className="prose prose-invert mx-auto max-w-4xl">
        <section className="my-8">
          <Title>{t('introTitle')}</Title>
          <p>{t('introDesc')}</p>
          <p className="mt-2">{t('introRespect')}</p>
        </section>

        <section className="my-12">
          <Title>{t('dataCollectedTitle')}</Title>
          <p>{t('dataCollectedIntro')}</p>
          <p className="mt-4">{t('dataCollectedNone')}</p>
          <p className="mt-2">{t('dataCollectedAdsense')}</p>
        </section>

        <section className="my-12">
          <Title>{t('purposesTitle')}</Title>
          <p>{t('purposesIntro')}</p>
          <p className="mt-4">{t('adsenseTitle')}</p>
          <p className="mt-4">{t('securityPurpose')}</p>
        </section>

        <section className="my-12">
          <Title>{t('cookiesTitle')}</Title>
          <p>{t('cookiesIntro')}</p>
          <p className="mt-4">{t('cookiesManagement')}</p>
        </section>

        <section className="my-12">
          <Title>{t('sharingTitle')}</Title>
          <p>{t('sharingIntro')}</p>
        </section>

        <section className="my-12">
          <Title>{t('retentionTitle')}</Title>
          <p>{t('retentionIntro')}</p>
          <p className="mt-4">{t('retentionDetails')}</p>
        </section>

        <section className="my-12">
          <Title>{t('rightsTitle')}</Title>
          <p>{t('rightsDesc')}</p>
          <p className="mt-4">{t('rightsExercise')}</p>
          <p className="mt-2">{t('rightsComplaint')}</p>
        </section>

        <section className="my-12">
          <Title>{t('securityTitle')}</Title>
          <p>{t('securityDesc')}</p>
        </section>

        <section className="my-12">
          <Title>{t('changesTitle')}</Title>
          <p>{t('changesDesc')}</p>
        </section>

        <section className="my-12">
          <Title>{t('contactTitle')}</Title>
          <p>{t('contactDesc')}</p>
        </section>

        <p className="mt-8 text-sm text-gray-500 opacity-60">{t('lastUpdated')}: 20 novembre 2024</p>
      </div>
    </main>
  );
}
