import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectArtwork } from './ProjectArtwork';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Computer Vision',
  'NLP & LLMs',
  'Predictive ML',
  'MLOps & Systems',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProjectsSectionProps {
  onBackHome?: () => void;
}

export function ProjectsSection({ onBackHome }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const visibleProjects = filterProjects(PROJECTS, selectedCategory);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      id="projects"
      aria-label="Projects showcase"
      className="mx-auto w-full max-w-[1160px] px-6 py-10 sm:py-14"
    >
      {onBackHome && (
        <motion.button
          type="button"
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ x: -2 }}
          transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 transition-colors hover:text-zinc-950 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Overview
        </motion.button>
      )}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
        className={`${onBackHome ? 'mt-6' : ''} flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between`}
      >
        <div className="space-y-2.5 max-w-lg">
          <p className="text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
            Selected Engineering Work
          </p>
          <h1
            data-silk-anchor
            className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance"
          >
            Applied AI &amp; Production Systems
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Representative machine learning pipelines, vision inspection engines, and resilient deployment architectures.
          </p>
        </div>

        {/* Interactive Category Filter Controls with Sliding Pill */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-100/90 dark:bg-[#18181B] p-1 self-start lg:self-auto shrink-0"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <motion.button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                whileTap={{ scale: 0.96 }}
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-category-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-zinc-900 dark:bg-[#2563EB] shadow-2xs"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Editorial Project Grid */}
      <motion.div
        layout
        className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => {
            const isLeadCard =
              selectedCategory === 'All' && index === 0 && visibleProjects.length > 2;
            return (
              <motion.article
                key={project.id}
                data-silk-anchor
                layout
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{
                  duration: 0.22,
                  delay: index * 0.035,
                  ease: EASE_OUT_EXPO,
                }}
                whileHover={{ y: -3 }}
                className={`group flex flex-col justify-between rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-6 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-150 hover:border-zinc-300 dark:hover:border-white/20 ${
                  isLeadCard ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <ProjectArtwork
                    kind={project.artwork}
                    title={project.title}
                    compact
                  />

                  <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-900 dark:text-zinc-200">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{project.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.clientOrContext}</span>
                  </div>

                  <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                    {project.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/75 dark:border-white/[0.06] pt-4">
                  <span className="font-mono-tabular text-xs font-medium text-zinc-800 dark:text-zinc-200">
                    {project.outcomeMetric}
                  </span>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setActiveProject(project)}
                    aria-label={`Inspect case study for ${project.title}`}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-zinc-900 dark:text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    Inspect Architecture
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 dark:bg-black/80 p-4 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setActiveProject(null);
              }
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#17171A] p-6 sm:p-8 text-zinc-900 dark:text-zinc-100 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {activeProject.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{activeProject.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProject.clientOrContext}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
                  >
                    {activeProject.title}
                  </h3>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  aria-label="Close case study modal"
                  onClick={() => setActiveProject(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-300 transition-colors hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-950 dark:hover:text-white shrink-0 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              <div className="mt-5">
                <ProjectArtwork
                  kind={activeProject.artwork}
                  title={activeProject.title}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                    Problem &amp; Context
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {activeProject.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                    System Architecture
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {activeProject.architecture}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      Measured Outcome
                    </span>
                    <p className="font-mono-tabular text-sm font-semibold text-zinc-950 dark:text-white">
                      {activeProject.outcomeMetric}
                    </p>
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200">Stack: </span>
                    <span className="font-mono-tabular">
                      {activeProject.stack.join(' · ')}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-zinc-200/80 dark:border-white/[0.08] pt-5">
                {activeProject.liveUrl && (
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-900 dark:text-white transition-colors hover:bg-zinc-100 dark:hover:bg-white/10 whitespace-nowrap"
                  >
                    Live Portfolio
                    <ExternalLink className="h-3.5 w-3.5" />
                  </motion.a>
                )}
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  href={activeProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap"
                >
                  View on GitHub
                  <ExternalLink className="h-3.5 w-3.5" />
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
