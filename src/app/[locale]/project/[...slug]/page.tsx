import type { Locale } from '@/i18n/config';
import { createSlug } from '@/utils/slug';
import { JsonLd } from '@components/JsonLd';
import { PageHeader } from '@components/PageHeader';
import { PROJECTS } from '@constants/projects.data';
import { tailwindColors } from '@constants/tailwindColors';
import type { Project } from '@models/project.model';
import { ProjectStatus } from '@models/project.model';
import { getReadableColorOnDark } from '@utils/color';
import { getProjectBackgroundPath, getProjectPageIds, getProjectShareImagePath, isProjectIndexable } from '@utils/project';
import { buildPageMetadata, SITE_URL } from '@utils/seo';
import { getProjectStructuredData } from '@utils/structuredData';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Blog } from './Blog';
import { DeprecatedModal } from './DeprecatedModal';
import { Summary } from './Summary';

type PageProps = {
  params: Promise<{ locale: string; slug: string[] }>;
};

export async function generateStaticParams() {
  return PROJECTS.flatMap((project) => [{ slug: [project.slug] }, ...getProjectPageIds(project).map((id) => ({ slug: [project.slug, id] }))]);
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const project: Project | undefined = PROJECTS.find((project) => project.slug === slug[0]);

  if (!project) {
    return {};
  }

  // The first page has the same content as the project URL, which stays its canonical
  const subPage = project.pages.slice(1).find(({ titleEn }) => titleEn && createSlug(titleEn) === slug[1]);

  return buildPageMetadata({
    locale: locale as Locale,
    path: subPage ? `/project/${project.slug}/${slug[1]}` : `/project/${project.slug}`,
    title: subPage ? `${project.title} — ${(locale === 'fr' && subPage.titleFr) || subPage.titleEn}` : project.title,
    description: locale === 'fr' ? project.descriptionFr : project.descriptionEn,
    image: `${SITE_URL}${getProjectShareImagePath(project.slug)}`,
    noIndex: !isProjectIndexable(project),
    publishedTime: project.releaseDate.articlePublished,
    modifiedTime: project.releaseDate.articleUpdated,
  });
}

export default async function Page({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('projects');

  const projectSlug = slug[0];
  const projectPage = slug[1] ?? undefined;

  const project: Project | undefined = PROJECTS.find((project) => project.slug === projectSlug);
  if (!project || slug.length > 2 || (projectPage && !getProjectPageIds(project).includes(projectPage))) {
    notFound();
  }

  return (
    <div className="text-text">
      <JsonLd
        data={getProjectStructuredData(project, locale as Locale, [
          { name: 'Zide', path: '' },
          { name: t('banner.title'), path: '/projects' },
          { name: project.title, path: `/project/${project.slug}` },
        ])}
      />
      <PageHeader
        title={project.title}
        descriptionEn={project.descriptionEn}
        descriptionFr={project.descriptionFr}
        imagePath={getProjectBackgroundPath(project.slug)}
        logoPath={project.logo}
        color={getReadableColorOnDark(project.mainColor, tailwindColors.primary, tailwindColors.text)}
        isProjectHeader
      />
      <div className="mt-3 flex flex-col space-y-10 px-3 md:flex-row md:justify-between md:space-y-0 md:px-10">
        <Blog project={project} page={projectPage} />
        <div className="relative flex flex-col space-y-3 md:w-60 md:shrink-0 lg:w-[clamp(20.75rem,12vw+13rem,27rem)]">
          <Summary project={project} />
        </div>
      </div>
      {project.status === ProjectStatus.DEPRECATED && <DeprecatedModal project={project} />}
    </div>
  );
}
