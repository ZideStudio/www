import type { Locale } from '@/i18n/config';
import { createSlug } from '@/utils/slug';
import { PROJECT_STATUS } from '@constants/projectStatus';
import type { Project } from '@models/project.model';
import { ProjectStatus } from '@models/project.model';

const getProjectDate = (project: Project) => project.releaseDate?.date ?? project.releaseDate?.planned ?? 0;

export const compareProjectsByNewest = (a: Project, b: Project) => Number(getProjectDate(b)) - Number(getProjectDate(a));

export const compareProjectsByStatus = (a: Project, b: Project) => PROJECT_STATUS.indexOf(a.status) - PROJECT_STATUS.indexOf(b.status);

export const getDeprecationNote = (project: Pick<Project, 'deprecationNoteEn' | 'deprecationNoteFr'>, locale: Locale) =>
  locale === 'fr' && project.deprecationNoteFr ? project.deprecationNoteFr : project.deprecationNoteEn;

export const getProjectAssetPath = (slug: string, file: string) => `/assets/projects/${slug}/${file}`;

export const getProjectBackgroundPath = (slug: string) => getProjectAssetPath(slug, 'background.png');

export const getProjectPageIds = (project: Project) => project.pages.flatMap(({ titleEn }) => (titleEn ? [createSlug(titleEn)] : []));

export const isProjectIndexable = (project: Project) => project.status !== ProjectStatus.DEPRECATED;
