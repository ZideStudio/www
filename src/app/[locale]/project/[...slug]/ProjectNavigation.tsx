import { DEFAULT_PROJECT_FILTERS, useProjects } from '@/hooks/projects.hook';
import { Link } from '@/i18n/routing';
import { Reveal } from '@components/Reveal';
import { PROJECTS } from '@constants/projects.data';
import { filterProjects, getProjectBackgroundPath } from '@utils/project';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

type ProjectNavigationProps = {
  slug: string;
};

export const ProjectNavigation = ({ slug }: ProjectNavigationProps) => {
  const t = useTranslations('projects.nav');
  const { projects } = useProjects();
  // The filters may hide this project when coming from elsewhere, the default order is followed then
  const list = projects.some((project) => project.slug === slug) ? projects : filterProjects(PROJECTS, DEFAULT_PROJECT_FILTERS);

  if (list.length < 2) {
    return null;
  }

  const index = list.findIndex((project) => project.slug === slug);
  // With two projects, the previous one would be the same as the next one
  const previousProject = list.length > 2 ? list.at(index - 1) : undefined;
  const nextProject = list[(index + 1) % list.length];

  return (
    <Reveal once>
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        {previousProject && (
          <Link
            className="bg-secondary/50 group hover:bg-secondary border-text/10 flex items-center justify-center gap-3 rounded-md border p-2 text-sm font-semibold transition-all duration-300 hover:scale-105 sm:w-1/2"
            href={`/project/${previousProject.slug}`}
          >
            <div className="border-text/10 relative h-16 w-32 max-w-[40%] overflow-hidden rounded-md border">
              <Image src={getProjectBackgroundPath(previousProject.slug)} alt={previousProject.title} fill sizes="128px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1 text-left">
              <div className="group-hover:text-activesecondary mb-1 text-xs transition-all">{t('previous')}</div>
              <div className="truncate text-sm font-medium text-ellipsis">{previousProject.title}</div>
            </div>
            <i className="pi pi-arrow-left text-text/25 h-4 w-4 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        )}
        <Link
          className="bg-secondary/50 group hover:bg-secondary border-text/10 flex items-center justify-center gap-3 rounded-md border p-2 text-sm font-semibold transition-all duration-300 hover:scale-105 sm:ml-auto sm:w-1/2"
          href={`/project/${nextProject.slug}`}
        >
          <i className="pi pi-arrow-right text-text/25 h-4 w-4 flex-shrink-0 transition-transform duration-300 group-hover:-translate-x-0.5" />

          <div className="min-w-0 flex-1 text-right">
            <div className="group-hover:text-activesecondary mb-1 text-xs transition-all">{t('next')}</div>
            <div className="truncate text-sm font-medium text-ellipsis">{nextProject.title}</div>
          </div>
          <div className="border-text/10 relative h-16 w-32 max-w-[40%] overflow-hidden rounded-md border">
            <Image src={getProjectBackgroundPath(nextProject.slug)} alt={nextProject.title} fill sizes="128px" className="object-cover" />
          </div>
        </Link>
      </div>
    </Reveal>
  );
};
