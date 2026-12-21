import { Link } from '@/i18n/routing';
import { Button } from '@components/Button';
import type { Project } from '@models/project.model';
import { useTranslations } from 'next-intl';

type ProjectActionsProps = {
  project: Project;
  className?: string;
};

export const ProjectActions = ({ project, className }: ProjectActionsProps) => {
  const t = useTranslations('projects');

  if (!project.link) {
    return null;
  }

  return (
    <div className={className}>
      {project.link.customInstallButton && (
        // eslint-disable-next-line react/no-danger
        <div className="flex w-full justify-center" dangerouslySetInnerHTML={{ __html: project.link.customInstallButton }} />
      )}
      {project.link.install && (
        <Button href={project.link.install} target="_blank" icon="download" className="w-full" primary>
          {t('install')}
        </Button>
      )}
      {project.link.website && (
        <Button href={project.link.website} target="_blank" icon="arrow-up-right" className="w-full" primary>
          {t('open-website')}
        </Button>
      )}
      {project.link.github && (
        <Link href={project.link.github} target="_blank" className="flex flex-row items-center justify-center space-x-3">
          <i className="pi pi-github text-lg" />
          <div className="flex flex-row items-center justify-center space-x-2">
            <p>{t('view-source')}</p>
            <i className="pi pi-arrow-up-right text-xs" />
          </div>
        </Link>
      )}
    </div>
  );
};
