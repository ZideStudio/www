import type { Locale } from '@/i18n/config';
import { createSlug } from '@/utils/slug';
import { PROJECTS_PAGE_FEATURED_SLUG } from '@constants/featuredProject';
import { PROJECT_STATUS } from '@constants/projectStatus';
import type { Project, ProjectFilter } from '@models/project.model';
import { ProjectStatus, ProjectTarget } from '@models/project.model';

const getProjectDate = (project: Project) => project.releaseDate?.date ?? project.releaseDate?.planned ?? 0;

export const compareProjectsByNewest = (a: Project, b: Project) => Number(getProjectDate(b)) - Number(getProjectDate(a));

export const compareProjectsByStatus = (a: Project, b: Project) => PROJECT_STATUS.indexOf(a.status) - PROJECT_STATUS.indexOf(b.status);

export const isProjectsPageFeatured = (project: Project) => project.slug === PROJECTS_PAGE_FEATURED_SLUG && project.target === ProjectTarget.EVERYONE;

/** Projects in the order of the projects page: the featured one first if it matches, then the others as filtered and sorted. */
export const filterProjects = (projects: Project[], { name, target, status, type, sort }: ProjectFilter) => {
  let filtered = [...projects];

  // filtering
  if (name) {
    filtered = filtered.filter((project) => project.title.toLowerCase().includes(name.toLowerCase()));
  }
  if (target) {
    filtered = filtered.filter((project) => project.target.toLowerCase().includes(target.toLowerCase()));
  }
  if (status) {
    filtered = filtered.filter((project) => project.status.toLowerCase().includes(status.toLowerCase()));
  }
  if (type) {
    filtered = filtered.filter((project) => project.type.toLowerCase().includes(type.toLowerCase()));
  }

  // sorting
  if (sort === 'oldest') {
    filtered.sort((a, b) => compareProjectsByNewest(b, a));
  } else if (sort === 'alphabetical') {
    filtered.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === 'reverseAlphabetical') {
    filtered.sort((a, b) => b.title.localeCompare(a.title));
  } else {
    filtered.sort(compareProjectsByNewest);
  }

  if (!status) {
    filtered.sort(compareProjectsByStatus);
  }

  const featured = filtered.find(isProjectsPageFeatured);

  return featured ? [featured, ...filtered.filter((project) => project !== featured)] : filtered;
};

export const getDeprecationNote = (project: Pick<Project, 'deprecationNoteEn' | 'deprecationNoteFr'>, locale: Locale) =>
  locale === 'fr' && project.deprecationNoteFr ? project.deprecationNoteFr : project.deprecationNoteEn;

export const getProjectAssetPath = (slug: string, file: string) => `/assets/projects/${slug}/${file}`;

export const getProjectBackgroundPath = (slug: string) => getProjectAssetPath(slug, 'background.png');

export const getProjectShareImagePath = (slug: string) => getProjectAssetPath(slug, 'og.jpg');

export const getProjectPageIds = (project: Project) => project.pages.flatMap(({ titleEn }) => (titleEn ? [createSlug(titleEn)] : []));

export const isProjectIndexable = (project: Project) => project.status !== ProjectStatus.DEPRECATED && !project.noIndex;
