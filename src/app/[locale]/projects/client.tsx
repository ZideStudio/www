'use client';

import { useProjects } from '@/hooks/projects.hook';
import { ProjectCard } from '@components/ProjectCard';
import { ProjectFilters } from '@components/ProjectFilters';
import { ProjectGrid } from '@components/ProjectGrid';
import { isProjectsPageFeatured } from '@utils/project';
import { useTranslations } from 'next-intl';

export const Projects = () => {
  const t = useTranslations('projects');
  const { projects, filters, setFilters } = useProjects();
  const featured = projects.find(isProjectsPageFeatured);

  return (
    <div className="mx-5 space-y-5 md:mx-24">
      <ProjectFilters filters={filters} setFiltersAction={setFilters} />

      {projects.length > 0 ? (
        <section className="space-y-8">
          {featured && (
            <div className="fade-up hidden md:block">
              <ProjectCard project={featured} featured />
            </div>
          )}
          <ProjectGrid projects={projects} featuredSlug={featured?.slug} />
        </section>
      ) : (
        <div className="flex flex-col items-center justify-center py-10">
          <p className="text-text text-xl font-bold">{t('errors.not_found')}</p>
          <p className="text-text/50">{t('errors.not_found_details')}</p>
        </div>
      )}
    </div>
  );
};
