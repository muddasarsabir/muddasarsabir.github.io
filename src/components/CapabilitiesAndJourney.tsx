import { useState } from 'react';
import { ArrowLeft, ChevronDown, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EDUCATION,
  FREELANCE_PLATFORMS,
  PROFILE,
  SERVICES,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { HeroVisual } from './HeroVisual';

interface CapabilitiesAndJourneyProps {
  onBackHome?: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CapabilitiesAndJourney({ onBackHome }: CapabilitiesAndJourneyProps) {
  const [journeyTab, setJourneyTab] = useState<'stack' | 'education'>('stack');
  const [expandedStackId, setExpandedStackId] = useState<string>('languages');
  const [expandedEduId, setExpandedEduId] = useState<string>('bachelor');

  return (
    <div className="mx-auto w-full max-w-[1160px] px-6 py-10 sm:py-14 space-y-16">
      {/* Services & Engineering Overview */}
      <section id="capabilities" aria-label="Services and capabilities">
        {onBackHome && (
          <motion.button
            type="button"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ x: -2 }}
            transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
            onClick={onBackHome}
            className="mb-6 inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 transition-colors hover:text-zinc-950 dark:hover:text-white cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Overview
          </motion.button>
        )}

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
              About &amp; Services
            </p>
            <h1
              data-silk-anchor
              className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance"
            >
              From Research Notebooks to Resilient Production
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              End-to-end engineering engagements focused on measurable model performance, clean APIs, and maintainable deployment infrastructure.
            </p>
          </div>
          <div className="lg:col-span-7">
            <HeroVisual />
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.index}
              data-silk-anchor
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: index * 0.04, ease: EASE_OUT_EXPO }}
              whileHover={{ y: -3 }}
              className="flex flex-col justify-between rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-6 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20"
            >
              <div>
                <span className="font-mono-tabular text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                  {service.index}.
                </span>
                <h2 className="mt-2 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {service.summary}
                </p>
              </div>

              <ul className="mt-5 space-y-2 border-t border-zinc-200/75 dark:border-white/[0.06] pt-4 text-xs text-zinc-600 dark:text-zinc-300">
                {service.deliverables.map((item) => (
                  <li key={item} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience / Tech Stack & Education Switcher */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        className="border-t border-zinc-200/80 dark:border-white/[0.06] pt-14"
      >
        <div>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
                Background &amp; Craft
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl text-balance">
                Engineering Stack &amp; Academic Foundation
              </h2>
              <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                Grounded in software engineering at{' '}
                <a
                  href={PROFILE.universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-zinc-950 dark:text-white underline decoration-zinc-300 dark:decoration-white/25 underline-offset-4 hover:decoration-[#2563EB]"
                >
                  COMSATS University Islamabad (CUI Sahiwal)
                </a>
                , combining systems-level C++ discipline with modern Python ML workflows.
              </p>

              <div
                role="tablist"
                aria-label="Background sections"
                className="inline-flex items-center gap-1 rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-100/90 dark:bg-[#18181B] p-1"
              >
                <motion.button
                  type="button"
                  role="tab"
                  aria-selected={journeyTab === 'stack'}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setJourneyTab('stack')}
                  className={`relative rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    journeyTab === 'stack'
                      ? 'text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {journeyTab === 'stack' && (
                    <motion.span
                      layoutId="journey-tab-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-zinc-900 dark:bg-[#2563EB] shadow-2xs"
                    />
                  )}
                  <span className="relative z-10">Experience &amp; Tech Stack</span>
                </motion.button>
                <motion.button
                  type="button"
                  role="tab"
                  aria-selected={journeyTab === 'education'}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setJourneyTab('education')}
                  className={`relative rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    journeyTab === 'education'
                      ? 'text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {journeyTab === 'education' && (
                    <motion.span
                      layoutId="journey-tab-pill"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-zinc-900 dark:bg-[#2563EB] shadow-2xs"
                    />
                  )}
                  <span className="relative z-10">Education</span>
                </motion.button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {journeyTab === 'stack' ? (
                  <motion.div
                    key="stack-list"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="divide-y divide-zinc-200/80 dark:divide-white/[0.08] rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none"
                  >
                    {SKILL_GROUPS.map((group) => {
                      const isOpen = expandedStackId === group.id;
                      return (
                        <div key={group.id} className="p-6">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setExpandedStackId(isOpen ? '' : group.id)
                            }
                            className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <div>
                              <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                                {group.title}
                              </h3>
                              <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                                {group.subtitle}
                              </p>
                            </div>
                            <motion.span
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                              className="shrink-0"
                            >
                              <ChevronDown
                                className={`h-5 w-5 ${
                                  isOpen
                                    ? 'text-zinc-950 dark:text-white'
                                    : 'text-zinc-500 dark:text-zinc-400'
                                }`}
                              />
                            </motion.span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.dl
                                key={`${group.id}-items`}
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                                className="mt-5 grid grid-cols-1 gap-4 border-t border-zinc-200/75 dark:border-white/[0.06] pt-5 sm:grid-cols-2"
                              >
                                {group.items.map((skill) => (
                                  <div key={skill.name}>
                                    <dt className="text-sm font-semibold text-zinc-950 dark:text-white">
                                      {skill.name}
                                    </dt>
                                    <dd className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                                      {skill.context}
                                    </dd>
                                  </div>
                                ))}
                              </motion.dl>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="education-list"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                    className="divide-y divide-zinc-200/80 dark:divide-white/[0.08] rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none"
                  >
                    {EDUCATION.map((entry) => {
                      const isOpen = expandedEduId === entry.id;
                      return (
                        <div key={entry.id} className="p-6">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() =>
                              setExpandedEduId(isOpen ? '' : entry.id)
                            }
                            className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                          >
                            <div>
                              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                                <span>{entry.period}</span>
                                <span aria-hidden="true">·</span>
                                <span>{entry.location}</span>
                              </div>
                              <h3 className="mt-1 font-display text-lg font-bold text-zinc-950 dark:text-white">
                                {entry.level}
                              </h3>
                              <p className="mt-0.5 text-sm text-zinc-600 dark:text-zinc-400">
                                {entry.institution}
                              </p>
                            </div>
                            <motion.span
                              animate={{ rotate: isOpen ? 180 : 0 }}
                              transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                              className="shrink-0"
                            >
                              <ChevronDown
                                className={`h-5 w-5 ${
                                  isOpen
                                    ? 'text-zinc-950 dark:text-white'
                                    : 'text-zinc-500 dark:text-zinc-400'
                                }`}
                              />
                            </motion.span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.p
                                key={`${entry.id}-focus`}
                                initial={{ opacity: 0, y: -6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                                className="mt-4 border-t border-zinc-200/75 dark:border-white/[0.06] pt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                              >
                                {entry.focus}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Freelancing Profiles & Partner Section */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        className="border-t border-zinc-200/80 dark:border-white/[0.06] pt-14"
      >
        <div>
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
                Client Collaboration
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                Freelancing Profiles &amp; Partner
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Available for targeted ML architecture sprints, full-stack software delivery, and advisory engagements worldwide.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {FREELANCE_PLATFORMS.map((profile, idx) => (
              <motion.a
                key={profile.id}
                data-silk-anchor
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.22, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-6 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-150 hover:border-zinc-300 dark:hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-xl font-bold text-zinc-950 dark:text-white">
                      {profile.platform}
                    </span>
                    <ExternalLink className="h-4 w-4 text-zinc-400 dark:text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA]" />
                  </div>
                  <p className="mt-1 font-mono-tabular text-xs text-zinc-500 dark:text-zinc-400">
                    {profile.handle}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {profile.summary}
                  </p>
                </div>
                <div className="mt-6 border-t border-zinc-200/75 dark:border-white/[0.06] pt-3 text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  {profile.focusAreas}
                </div>
              </motion.a>
            ))}
          </div>

          {/* Partner Spotlight */}
          <motion.div
            data-silk-anchor
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -2 }}
            className="mt-6 flex flex-col justify-between gap-6 rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-6 sm:p-8 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20 md:flex-row md:items-center"
          >
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <span>Engineering Partner</span>
                <span aria-hidden="true">·</span>
                <span>{PROFILE.partner.tagline}</span>
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                {PROFILE.partner.name}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {PROFILE.partner.description}
              </p>
            </div>
            <motion.a
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              href={PROFILE.partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-zinc-900 dark:bg-white px-5 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2563EB] dark:hover:bg-[#2563EB] dark:hover:text-white"
            >
              Visit {PROFILE.partner.shortName}
              <ExternalLink className="h-3.5 w-3.5" />
            </motion.a>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
