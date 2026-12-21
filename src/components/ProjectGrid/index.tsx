'use client';

import { ProjectCard } from '@components/ProjectCard';
import { Reveal } from '@components/Reveal';
import type { Project } from '@models/project.model';
import { AnimatePresence, motion } from 'motion/react';

type ProjectGridProps = {
  projects: Project[];
  /** Project already shown above the grid from `md`, so only listed in it on mobile. */
  featuredSlug?: string;
};

export const ProjectGrid = ({ projects, featuredSlug }: ProjectGridProps) => {
  return (
    <article className="relative grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {/* Cards slide to their new place when filtering or sorting */}
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <motion.div key={project.slug} layout exit={{ opacity: 0 }} className={`flex ${project.slug === featuredSlug ? 'md:hidden' : ''}`}>
            <Reveal once delay={(Math.max(featuredSlug ? index - 1 : index, 0) % 3) * 0.1} className="flex w-full">
              <ProjectCard project={project} />
            </Reveal>
          </motion.div>
        ))}
      </AnimatePresence>
    </article>
  );
};
