'use client';

import type { Locale } from '@/i18n/config';
import { Link } from '@/i18n/routing';
import { createSlug } from '@/utils/slug';
import { ClickableImage } from '@components/ClickableImage';
import { CodeBlock } from '@components/CodeBlock';
import { ImageModal } from '@components/ImageModal';
import { StatusTag } from '@components/StatusTag';
import type { PageContent, Project } from '@models/project.model';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { BlogDetails } from './BlogDetails';
import { DiscordBanner } from './DiscordBanner';
import { ProjectActions } from './ProjectActions';
import { ProjectNavigation } from './ProjectNavigation';

type Page = {
  id?: string;
  title?: string;
  content: Content[];
};

type Content = Pick<PageContent, 'type' | 'codeLanguage' | 'url'> & {
  content: string;
  alt?: string;
};

type BlogProps = {
  project: Project;
  page?: string;
};

export const Blog = ({ project, page }: BlogProps) => {
  const t = useTranslations();
  const currentLocale = useLocale() as Locale;
  const [enlargedImage, setEnlargedImage] = useState<{ src: string; alt?: string } | null>(null);

  const copyTitleUrl = async (event: React.MouseEvent<HTMLDivElement> | React.KeyboardEvent<HTMLDivElement>) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#${event.currentTarget.id}`);
      toast(t('toast.copy_url'));
    } catch (err) {
      console.error('Copy failed:', err);
    }
  };

  const openImageModal = (src: string, alt?: string) => {
    setEnlargedImage({ src, alt });
  };

  const closeImageModal = () => {
    setEnlargedImage(null);
  };

  const pages: Page[] = project.pages.map((page) => {
    let title: string | undefined;
    if (currentLocale === 'fr' && page.titleFr) {
      title = page.titleFr;
    } else {
      title = page.titleEn;
    }

    return {
      id: page.titleEn ? createSlug(page.titleEn) : undefined,
      title,
      content: page.content.map((pageContent) => {
        let content: string;
        if (currentLocale === 'fr' && pageContent.contentFr) {
          content = pageContent.contentFr;
        } else {
          content = pageContent.contentEn;
        }

        let alt: string | undefined;
        if (currentLocale === 'fr' && pageContent.altFr) {
          alt = pageContent.altFr;
        } else {
          alt = pageContent.altEn;
        }

        return {
          type: pageContent.type,
          content,
          alt,
          codeLanguage: pageContent.codeLanguage,
          url: pageContent.url,
        };
      }),
    };
  });

  if (pages.length < 1) {
    return (
      <div className="article mt-5 flex justify-center px-3 md:px-10 xl:px-40">
        <h1 className="text-3xl text-red-400">No content found</h1>
      </div>
    );
  }

  const currentPage = page ? (pages.find(({ id }) => id === page) ?? pages[0]) : pages[0];

  return (
    <div className={`flex min-w-0 flex-col space-y-8 px-3 md:flex-1 md:px-6 xl:px-20 ${project.pages.length < 2 ? 'mt-15' : ''}`}>
      <div className="flex flex-row flex-wrap items-center justify-between gap-3">
        <Link href="/projects" className="text-text/50 hover:text-text/75 flex w-max flex-row items-center space-x-3">
          <i className="pi pi-arrow-left" />
          <p>{t('projects.back')}</p>
        </Link>

        {project.pages.length > 1 && (
          <nav className="border-text/15 flex w-max max-w-full flex-row flex-wrap justify-center gap-1 rounded-3xl border p-1 text-sm font-semibold">
            {pages.map((page, index) => (
              <Link
                key={page.title}
                href={index === 0 ? `/project/${project.slug}` : `/project/${project.slug}/${page.id}`}
                className={`text-text/75 hover:text-text rounded-full px-3 py-1 text-center md:px-4 ${currentPage.title === page.title ? 'bg-text/10' : ''}`}
              >
                {page.title}
              </Link>
            ))}
          </nav>
        )}
      </div>

      {project.pages.length > 1 && <hr className="border-text/10 w-full" />}

      {/* On larger screens, these are in the side column */}
      <div className="flex flex-col space-y-4 md:hidden">
        <div className="flex flex-row flex-wrap items-center gap-3">
          <StatusTag status={project.status} />
          <p className="text-text/60 flex items-center gap-2 text-sm">
            <i className="pi pi-users" aria-hidden="true" />
            {t(`projects.target.${project.target.toLowerCase()}`)}
          </p>
        </div>
        <ProjectActions project={project} className="space-y-3" />
      </div>

      {currentPage.content.map((content, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <div key={index} className={`${content.type === 'discord' ? '' : 'article'} ${content.type === 'image' ? 'pb-4' : ''}`}>
          {content.type === 'discord' && <DiscordBanner description={content.content} url={content.url} iconSrc={project.iconLogo} />}
          {content.type === 'title' && (
            <div
              id={createSlug(content.content)}
              className="group mt-5 flex scroll-mt-40 flex-row items-center space-x-3"
              onClick={copyTitleUrl}
              onKeyUp={copyTitleUrl}
            >
              <h2 className="text-3xl">{content.content}</h2>
              <i className="pi pi-link text-text/90 hover:text-text/75 group-hover:visiblext-2xl invisible text-2xl opacity-0 transition-opacity duration-300 ease-in-out group-hover:visible group-hover:opacity-100" />
            </div>
          )}
          {/* eslint-disable-next-line react/no-danger */}
          {content.type === 'paragraph' && <div dangerouslySetInnerHTML={{ __html: content.content }} />}
          {content.type === 'image' && <ClickableImage src={content.content} alt={content.alt} onImageClick={openImageModal} />}
          {content.type === 'code' && (
            <div className="flex flex-col items-center space-y-3">
              <CodeBlock content={content.content} />
              {content.alt && <p className="text-text/50 text-sm">{content.alt}</p>}
            </div>
          )}
        </div>
      ))}

      <div className="flex flex-col space-y-5">
        <hr className="border-text/10 w-full" />
        <ProjectNavigation slug={project.slug} />
        <BlogDetails project={project} />
      </div>

      <ImageModal image={enlargedImage} onClose={closeImageModal} />
    </div>
  );
};
