'use client';

import type { Locale } from '@/i18n/config';
import { Link } from '@/i18n/routing';
import { Button } from '@components/Button';
import { StatusTag } from '@components/StatusTag';
import { Tag, TagPlainType } from '@components/Tag';
import type { Project } from '@models/project.model';
import { getProjectBackgroundPath } from '@utils/project';
import { useLocale, useTranslations } from 'next-intl';
import Image from 'next/image';

type ProjectCardProps = {
  project: Project;
  /** Larger layout, for the project highlighted at the top of the projects page from `md`. */
  featured?: boolean;
};

export const ProjectCard = ({ project, featured }: ProjectCardProps) => {
  const currentLocale = useLocale() as Locale;
  const t = useTranslations('projects');

  return (
    <div
      className={`bg-secondary group border-primary flex min-h-[25rem] w-full max-w-full flex-col overflow-hidden rounded-xl border transition-colors duration-300 hover:border-(color:--project-color) ${featured ? 'lg:flex-row' : ''}`}
      style={{ '--project-color': project.mainColor } as React.CSSProperties}
    >
      <Link href={`/project/${project.slug}`} className={`relative block w-full overflow-hidden ${featured ? 'h-72 lg:h-auto lg:w-3/5' : 'h-28'}`}>
        <Image
          src={getProjectBackgroundPath(project.slug)}
          alt={project.logo ? '' : project.title}
          fill
          priority={featured}
          sizes={featured ? '(min-width: 1024px) 55vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw'}
          className={`object-cover object-center transition-transform duration-300 group-hover:scale-110 ${project.logo ? 'scale-105 blur-[2px]' : ''}`}
        />
        {project.logo && (
          <div className="absolute inset-0 flex items-center justify-center px-4">
            <Image
              src={project.logo}
              alt={project.title}
              width={384}
              height={96}
              className={`logo-outline w-auto max-w-full object-contain transition-transform duration-300 ${featured ? 'h-20 group-hover:scale-110 lg:h-24' : 'h-14 group-hover:scale-125'}`}
            />
          </div>
        )}
      </Link>
      <div className={`relative flex w-full max-w-full flex-1 flex-col justify-between p-4 ${featured ? 'lg:w-2/5 lg:flex-none lg:p-8' : ''}`}>
        <div className={`absolute -top-3 left-2 transition-all duration-300 group-hover:-top-2 ${featured ? 'lg:top-6 lg:left-8 lg:group-hover:top-5' : ''}`}>
          <Tag plain={TagPlainType.LIGHT}>{t(`type.${project.type.toLowerCase()}`)}</Tag>
        </div>
        <div className={`mt-5 flex w-full max-w-full flex-col space-y-5 ${featured ? 'lg:mt-10' : ''}`}>
          <p
            className={`text-text w-full max-w-full font-semibold break-words transition-colors duration-300 group-hover:text-(color:--project-color) ${featured ? 'text-3xl' : 'text-xl'}`}
          >
            {project.title}
          </p>
          <p className={`text-text w-full max-w-full break-words ${featured ? 'text-lg' : 'line-clamp-2'}`}>
            {currentLocale === 'fr' ? project.descriptionFr : project.descriptionEn}
          </p>
          <div className="flex w-full max-w-full flex-row flex-wrap gap-x-3 gap-y-2">
            {project.labels.map((label, index) =>
              index === 0 ? (
                <StatusTag key={label} status={project.status} />
              ) : (
                <Tag plain={TagPlainType.DARK} key={label} className="text-xs">
                  {label}
                </Tag>
              ),
            )}
          </div>
        </div>
        <Button href={`/project/${project.slug}`} primary icon="arrow-up-right" className="mt-4 w-full">
          {t('view_project')}
        </Button>
      </div>
    </div>
  );
};
