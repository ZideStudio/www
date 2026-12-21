import type { Member } from './member.model';

export type Project = {
  title: string;
  slug: string;
  mainColor: string;
  /** Set when `mainColor` is light, so that text displayed on top of it is dark. */
  hasLightMainColor?: boolean;
  pages: ProjectPage[];
  descriptionEn: string;
  descriptionFr: string;
  labels: string[];
  featuresEn: string[];
  featuresFr: string[];
  releaseDate: {
    date?: Date;
    planned?: Date;
    plannedYearOnly?: boolean;
    articlePublished: Date;
    articleUpdated?: Date;
  };
  status: ProjectStatus;
  deprecationNoteEn?: string;
  deprecationNoteFr?: string;
  target: ProjectTarget;
  type: ProjectType;
  isOpenSource: boolean;
  /** Keeps the project on the site but out of search engines. */
  noIndex?: boolean;
  logo?: string;
  iconLogo?: string;
  link?: {
    github?: string;
    website?: string;
    install?: string;
    customInstallButton?: string;
  };
  authors: Member[];
  contributors: Member[];
};

export type ProjectPartial = Omit<Project, 'content' | 'releaseDate' | 'link'>;

export type ProjectFilter = {
  name: string;
  target: string;
  status: string;
  type: string;
  sort: string;
};

export enum ProjectType {
  WEBSITE = 'WEBSITE',
  SOFTWARE = 'SOFTWARE',
  CLI = 'CLI_TOOL',
  EXTENSION = 'EXTENSION',
  VIDEO_GAME = 'VIDEO_GAME',
}

export enum ProjectStatus {
  RELEASED = 'RELEASED',
  IN_PROGRESS = 'IN_PROGRESS',
  PAUSED = 'PAUSED',
  PLANNED = 'PLANNED',
  DEPRECATED = 'DEPRECATED',
}

export enum ProjectTarget {
  EVERYONE = 'EVERYONE',
  DEVELOPERS = 'DEVELOPERS',
}

export type ProjectPage = {
  titleEn?: string;
  titleFr?: string;
  content: PageContent[];
};

export type PageContent = {
  type: 'paragraph' | 'title' | 'image' | 'code' | 'discord';
  contentEn: string;
  contentFr?: string;
  altEn?: string;
  altFr?: string;
  codeLanguage?: string;
  url?: string;
};
