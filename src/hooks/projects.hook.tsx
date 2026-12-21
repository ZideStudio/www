'use client';

import { PROJECTS } from '@constants/projects.data';
import type { ProjectFilter } from '@models/project.model';
import { filterProjects } from '@utils/project';
import { useSyncExternalStore } from 'react';

export const DEFAULT_PROJECT_FILTERS: ProjectFilter = { name: '', target: '', status: '', type: '', sort: 'newest' };

const STORAGE_KEY = 'project-filters';

// Also kept in memory, so the filters still work when storage is unavailable
let savedFilters: string | null | undefined;
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const readFilters = () => {
  if (savedFilters === undefined) {
    try {
      savedFilters = sessionStorage.getItem(STORAGE_KEY);
    } catch {
      savedFilters = null;
    }
  }
  return savedFilters;
};

const saveFilters = (filters: ProjectFilter) => {
  savedFilters = JSON.stringify(filters);
  try {
    sessionStorage.setItem(STORAGE_KEY, savedFilters);
  } catch {
    // Storage unavailable, the filters are lost on reload
  }
  listeners.forEach((listener) => {
    listener();
  });
};

/** Projects filtered and sorted as the visitor left them on the projects page. */
export const useProjects = () => {
  const saved = useSyncExternalStore(subscribe, readFilters, () => null);
  const filters: ProjectFilter = saved ? JSON.parse(saved) : DEFAULT_PROJECT_FILTERS;

  return {
    projects: filterProjects(PROJECTS, filters),
    filters,
    setFilters: (changes: Partial<ProjectFilter>) => saveFilters({ ...filters, ...changes }),
  };
};
