import type { Locale } from '@/i18n/config';
import { JsonLd } from '@components/JsonLd';
import { PageHeader } from '@components/PageHeader';
import { buildPageMetadata } from '@utils/seo';
import { getPageStructuredData } from '@utils/structuredData';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import ContactForm from './ContactForm';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo.contact' });

  return buildPageMetadata({ locale: locale as Locale, path: '/contact', title: t('title'), description: t('description') });
}

export default function ContactPage({ params }: PageProps) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const seo = useTranslations('seo.contact');
  const t = useTranslations('contact');

  return (
    <div className="text-text flex flex-col">
      <JsonLd data={getPageStructuredData(locale as Locale, { type: 'ContactPage', path: '/contact', name: seo('title'), description: seo('description') })} />
      <PageHeader title={t('title')} descriptionEn={t('description')} descriptionFr={t('description')} imagePath="/assets/background/contact.jpg" />
      <ContactForm />
    </div>
  );
}
