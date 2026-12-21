'use client';

import type { Locale } from '@/i18n/config';
import { Link } from '@/i18n/routing';
import { AvatarGroup } from '@components/AvatarGroup';
import { Button } from '@components/Button';
import type { Project } from '@models/project.model';
import { ProjectStatus } from '@models/project.model';
import { getFormattedDate } from '@utils/date';
import { getDeprecationNote } from '@utils/project';
import { useLocale, useTranslations } from 'next-intl';

type SummaryProps = {
  project: Project;
};

export const Summary = ({ project }: SummaryProps) => {
  const locale = useLocale() as Locale;
  const t = useTranslations('projects');

  const features: string[] = [];
  if (locale === 'fr') {
    features.push(...project.featuresFr);
  } else {
    features.push(...project.featuresEn);
  }

  let releaseDate: string | undefined;
  if (project.releaseDate.date) {
    releaseDate = getFormattedDate(project.releaseDate.date, 'LL', locale);
  }

  let plannedDate: string | undefined;
  if (project.releaseDate.planned) {
    plannedDate = getFormattedDate(project.releaseDate.planned, project.releaseDate.plannedYearOnly ? 'YYYY' : 'LL', locale);
  }

  const deprecationNote = getDeprecationNote(project, locale);

  return (
    <div className="text-text border-text/10 border-border bg-background sticky top-24 h-max space-y-6 rounded-xl border p-6 shadow-sm md:p-3 lg:p-6">
      <table className="border-text/10 w-full overflow-hidden rounded-xl border text-left">
        <tbody className="divide-text/10 divide-y">
          {project.status === ProjectStatus.DEPRECATED && (
            <tr>
              <td colSpan={2} className="px-4 py-3 md:px-2 lg:px-4">
                <div className="flex flex-row items-center space-x-2 font-medium">
                  <i className="pi pi-exclamation-triangle text-warning" aria-hidden="true" />
                  <p>{t('summary.deprecated')}</p>
                </div>
                {deprecationNote && <p className="text-text/60 mt-2 text-sm break-words">{deprecationNote}</p>}
              </td>
            </tr>
          )}
          <tr>
            <td className="px-4 py-3 font-medium md:px-2 lg:px-4">{t('summary.project')}</td>
            <td className="text-muted-foreground px-4 py-3 md:px-2 lg:px-4">{project.title}</td>
          </tr>
          {releaseDate && (
            <tr>
              <td className="px-4 py-3 font-medium md:px-2 lg:px-4">{t('summary.released')}</td>
              <td className="text-muted-foreground px-4 py-3 md:px-2 lg:px-4">{releaseDate}</td>
            </tr>
          )}
          {project.releaseDate.planned && (
            <tr>
              <td className="px-4 py-3 font-medium md:px-2 lg:px-4">{t('summary.planned')}</td>
              <td className="text-muted-foreground px-4 py-3 md:px-2 lg:px-4">
                {t(project.releaseDate.plannedYearOnly ? 'summary.planned_for_month' : 'summary.planned_for')} {plannedDate}
              </td>
            </tr>
          )}
          <tr>
            <td className="px-4 py-3 font-medium md:px-2 lg:px-4">{t('summary.target')}</td>
            <td className="text-muted-foreground px-4 py-3 md:px-2 lg:px-4">{t(`target.${project.target.toLowerCase()}`)}</td>
          </tr>
          <tr>
            <td className="px-4 py-3 font-medium md:px-2 lg:px-4">{t('contributors')}</td>
            <td className="text-muted-foreground px-4 py-3 md:px-2 lg:px-4">
              <AvatarGroup members={project.contributors} tooltipPosition="top" size="small" />
            </td>
          </tr>
        </tbody>
      </table>
      {project.link?.customInstallButton && (
        // eslint-disable-next-line react/no-danger
        <div className="flex w-full justify-center" dangerouslySetInnerHTML={{ __html: project.link.customInstallButton }} />
      )}
      {project.link?.install && (
        <Button href={project.link?.install} target="_blank" icon="download" className="w-full" primary>
          {t('install')}
        </Button>
      )}
      {project.link?.website && (
        <Button href={project.link?.website} target="_blank" icon="arrow-up-right" className="w-full" primary>
          {t('open-website')}
        </Button>
      )}
      {project.link?.github && (
        <Link href={project.link?.github} target="_blank" className="flex flex-row items-center justify-center space-x-3">
          <i className="pi pi-github text-lg" />
          <div className="flex flex-row items-center justify-center space-x-2">
            <p>{t('view-source')}</p>
            <i className="pi pi-arrow-up-right text-xs" />
          </div>
        </Link>
      )}

      <div>
        <h3 className="mb-4 text-lg font-semibold">{t('key-features')}</h3>
        <ul className="list-inside list-disc">
          {features.map((feature, index) => (
            // eslint-disable-next-line react/no-array-index-key
            <li key={index}>{feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};
