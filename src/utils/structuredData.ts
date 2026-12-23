import type { Locale } from '@/i18n/config';
import { locales } from '@/i18n/config';
import { DISCORD_URL } from '@constants/discord';
import { PROJECTS } from '@constants/projects.data';
import type { Project } from '@models/project.model';
import { ProjectTarget, ProjectType } from '@models/project.model';
import { getProjectBackgroundPath, isProjectIndexable } from '@utils/project';
import { getLocalizedUrl, SITE_URL } from '@utils/seo';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const SCHEMA_TYPES: Record<ProjectType, string> = {
  WEBSITE: 'WebApplication',
  SOFTWARE: 'SoftwareApplication',
  CLI_TOOL: 'SoftwareApplication',
  EXTENSION: 'SoftwareApplication',
  VIDEO_GAME: 'VideoGame',
};

type Breadcrumb = { name: string; path: string };

const getBreadcrumbList = (locale: Locale, breadcrumbs: Breadcrumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: breadcrumbs.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: getLocalizedUrl(locale, path),
  })),
});

const organization = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Zide',
  url: SITE_URL,
  logo: `${SITE_URL}/logo512.png`,
  email: 'contact@zide.fr',
  sameAs: ['https://github.com/ZideStudio', DISCORD_URL, 'https://www.linkedin.com/company/zidefr', 'https://x.com/ZideStudio'],
};

export const getHomeStructuredData = (description: string) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { ...organization, description },
    { '@type': 'WebSite', name: 'Zide', url: SITE_URL, inLanguage: locales, publisher: { '@id': ORGANIZATION_ID } },
  ],
});

type PageStructuredDataOptions = {
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage';
  path: string;
  name: string;
  description: string;
};

export const getPageStructuredData = (locale: Locale, { type, path, name, description }: PageStructuredDataOptions, mainEntity?: object) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': type,
      name,
      description,
      url: getLocalizedUrl(locale, path),
      inLanguage: locale,
      isPartOf: { '@type': 'WebSite', url: SITE_URL },
      publisher: { '@id': ORGANIZATION_ID },
      mainEntity,
    },
    getBreadcrumbList(locale, [
      { name: 'Zide', path: '' },
      { name, path },
    ]),
  ],
});

export const getProjectListStructuredData = (locale: Locale) => ({
  '@type': 'ItemList',
  itemListElement: PROJECTS.filter(isProjectIndexable).map(({ slug, title }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: title,
    url: getLocalizedUrl(locale, `/project/${slug}`),
  })),
});

export const getProjectStructuredData = (project: Project, locale: Locale, breadcrumbs: Breadcrumb[]) => ({
  '@context': 'https://schema.org',
  '@graph': [
    organization,
    {
      '@type': SCHEMA_TYPES[project.type],
      name: project.title,
      description: locale === 'fr' ? project.descriptionFr : project.descriptionEn,
      url: getLocalizedUrl(locale, `/project/${project.slug}`),
      image: `${SITE_URL}${getProjectBackgroundPath(project.slug)}`,
      inLanguage: locale,
      ...(project.type !== ProjectType.VIDEO_GAME && {
        applicationCategory: project.target === ProjectTarget.DEVELOPERS ? 'DeveloperApplication' : 'UtilitiesApplication',
        operatingSystem: project.type === ProjectType.WEBSITE ? 'Web' : 'Any',
      }),
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
      author: project.authors.map(({ name, socialUrl }) => ({ '@type': 'Person', name, sameAs: socialUrl })),
      sameAs: [project.link?.github, project.link?.website].filter(Boolean),
      datePublished: project.releaseDate.articlePublished.toISOString(),
      dateModified: project.releaseDate.articleUpdated?.toISOString(),
      publisher: { '@id': ORGANIZATION_ID },
    },
    getBreadcrumbList(locale, breadcrumbs),
  ],
});
