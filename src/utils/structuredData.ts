import type { Locale } from '@/i18n/config';
import { locales } from '@/i18n/config';
import { DISCORD_URL } from '@constants/discord';
import type { Project, ProjectType } from '@models/project.model';
import { getProjectBackgroundPath } from '@utils/project';
import { getLocalizedUrl, SITE_URL } from '@utils/seo';

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const SCHEMA_TYPES: Record<ProjectType, string> = {
  WEBSITE: 'WebApplication',
  SOFTWARE: 'SoftwareApplication',
  CLI_TOOL: 'SoftwareApplication',
  EXTENSION: 'SoftwareApplication',
  VIDEO_GAME: 'VideoGame',
};

const organization = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: 'Zide',
  url: SITE_URL,
  logo: `${SITE_URL}/logo512.png`,
  email: 'contact@zide.fr',
  sameAs: ['https://github.com/ZideStudio', DISCORD_URL, 'https://www.linkedin.com/company/zidefr', 'https://x.com/ZideStudio'],
};

export const getHomeStructuredData = () => ({
  '@context': 'https://schema.org',
  '@graph': [organization, { '@type': 'WebSite', name: 'Zide', url: SITE_URL, inLanguage: locales, publisher: { '@id': ORGANIZATION_ID } }],
});

export const getProjectStructuredData = (project: Project, locale: Locale, breadcrumbs: Array<{ name: string; path: string }>) => ({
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
      datePublished: project.releaseDate.articlePublished.toISOString(),
      dateModified: project.releaseDate.articleUpdated?.toISOString(),
      publisher: { '@id': ORGANIZATION_ID },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map(({ name, path }, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: getLocalizedUrl(locale, path),
      })),
    },
  ],
});
