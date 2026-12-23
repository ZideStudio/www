import type { Locale } from '@/i18n/config';
import { JsonLd } from '@components/JsonLd';
import { HOME_CONTENT_ID } from '@constants/home';
import { buildPageMetadata } from '@utils/seo';
import { getHomeStructuredData } from '@utils/structuredData';
import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { use } from 'react';
import { HomeAbout } from './home/about';
import { Banner } from './home/banner';
import { HomeExplore } from './home/explore';
import { HomeFeaturedProject } from './home/featured';
import { Landing } from './home/landing';
import { HomeOtherProjects } from './home/others';

type PageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo.home' });

  return buildPageMetadata({ locale: locale as Locale, path: '', title: t('title'), description: t('description'), absoluteTitle: true });
}

export default function Page({ params }: PageProps) {
  setRequestLocale(use(params).locale);
  const seo = useTranslations('seo.home');

  return (
    <div className="home-snap">
      <JsonLd data={getHomeStructuredData(seo('description'))} />
      <Landing />

      <div id={HOME_CONTENT_ID} className="bg-primary relative snap-start -scroll-mt-9 scroll-mb-[500vh] sm:-scroll-mt-12 md:-scroll-mt-16">
        <Banner />

        <div className="flex flex-col space-y-24 pt-10 md:mt-16 md:space-y-40 md:pt-0">
          <HomeAbout />
          <HomeFeaturedProject />
          <HomeOtherProjects />
          <HomeExplore />
        </div>
      </div>
    </div>
  );
}
