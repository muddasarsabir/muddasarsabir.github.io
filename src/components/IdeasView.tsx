import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUp, Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { INITIAL_IDEAS } from '../data/portfolioData';
import type { IdeaItem, IdeaStage } from '../types/portfolio';
import { filterIdeas, toggleIdeaUpvote } from '../utils/portfolioLogic';

const STAGES: IdeaStage[] = ['All', 'Exploring', 'Prototyping', 'Open Source'];
const IDEAS_STORAGE_KEY = 'muddasar_portfolio_ideas_v1';
const UPVOTES_STORAGE_KEY = 'muddasar_portfolio_upvotes_v1';
const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface IdeasViewProps {
  onBackHome: () => void;
}

export function IdeasView({ onBackHome }: IdeasViewProps) {
  const [ideas, setIdeas] = useState<IdeaItem[]>(() => {
    try {
      const saved = localStorage.getItem(IDEAS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as IdeaItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to initial seed data
    }
    return INITIAL_IDEAS;
  });

  const [upvotedIds, setUpvotedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(UPVOTES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [selectedStage, setSelectedStage] = useState<IdeaStage>('All');
  const [showComposer, setShowComposer] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDomain, setNewDomain] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(IDEAS_STORAGE_KEY, JSON.stringify(ideas));
      localStorage.setItem(UPVOTES_STORAGE_KEY, JSON.stringify(upvotedIds));
    } catch {
      // Ignore storage write errors
    }
  }, [ideas, upvotedIds]);

  const visibleIdeas = filterIdeas(ideas, selectedStage);

  const handleUpvote = (id: string) => {
    const updated = toggleIdeaUpvote(ideas, upvotedIds, id);
    setIdeas(updated.ideas);
    setUpvotedIds(updated.upvotedIds);
  };

  const handleCreateIdea = (event: React.FormEvent) => {
    event.preventDefault();
    if (newTitle.trim().length < 4 || newSummary.trim().length < 12) {
      setFormError(
        'Please provide a descriptive title (4+ chars) and concept summary (12+ chars).',
      );
      return;
    }

    const created: IdeaItem = {
      id: `idea-${Date.now()}`,
      title: newTitle.trim(),
      stage: 'Exploring',
      domain: newDomain.trim() || 'Applied AI',
      createdAt: '2026',
      summary: newSummary.trim(),
      architectureNote: 'Community-proposed collaboration blueprint.',
      upvotes: 1,
    };

    setIdeas((prev) => [created, ...prev]);
    setUpvotedIds((prev) => [...prev, created.id]);
    setNewTitle('');
    setNewDomain('');
    setNewSummary('');
    setFormError('');
    setShowComposer(false);
    setSelectedStage('All');
  };

  return (
    <section className="mx-auto w-full max-w-[1160px] px-6 py-10 sm:py-14">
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

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
        className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
      >
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
            Ideas Lab &amp; R&amp;D Notebook
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl text-balance">
            Open Concepts &amp; Applied Research Directions
          </h1>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Exploratory blueprints in edge vision, Urdu-English speech, MLOps tooling, and C++ inference profiling. Upvote concepts you would like to collaborate on or propose a new direction.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setShowComposer((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-4 py-2.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1D4ED8] cursor-pointer self-start md:self-auto"
        >
          <Plus className={`h-4 w-4 transition-transform duration-200 ${showComposer ? 'rotate-45' : ''}`} />
          {showComposer ? 'Close Proposal Form' : 'Propose Collaboration Idea'}
        </motion.button>
      </motion.div>

      {/* Proposal Composer */}
      <AnimatePresence>
        {showComposer && (
          <motion.form
            initial={{ opacity: 0, y: -8, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onSubmit={handleCreateIdea}
            className="mt-8 rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-6 space-y-4 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none"
          >
            <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
              Propose an AI or Software Concept
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="idea-title"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Concept Title
                </label>
                <input
                  id="idea-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Federated Health Triage Model"
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#111115] px-3 py-2 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#2563EB] focus:bg-white dark:focus:bg-[#111115] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="idea-domain"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Domain (Optional)
                </label>
                <input
                  id="idea-domain"
                  type="text"
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value)}
                  placeholder="e.g. Computer Vision, MLOps"
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#111115] px-3 py-2 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#2563EB] focus:bg-white dark:focus:bg-[#111115] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="idea-summary"
                className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
              >
                Problem &amp; Approach Summary
              </label>
              <textarea
                id="idea-summary"
                rows={3}
                value={newSummary}
                onChange={(e) => setNewSummary(e.target.value)}
                placeholder="Describe the problem and potential technical approach..."
                className="mt-1.5 w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#111115] px-3 py-2 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#2563EB] focus:bg-white dark:focus:bg-[#111115] focus:outline-none"
              />
            </div>
            {formError && (
              <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {formError}
              </p>
            )}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowComposer(false)}
                className="rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] px-4 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <motion.button
                type="submit"
                whileTap={{ scale: 0.96 }}
                className="rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                Publish to Lab
              </motion.button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Stage Filter with Sliding Pill */}
      <div
        role="tablist"
        aria-label="Filter ideas by stage"
        className="mt-8 flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-100/90 dark:bg-[#18181B] p-1 w-fit"
      >
        {STAGES.map((stage) => {
          const active = selectedStage === stage;
          return (
            <motion.button
              key={stage}
              type="button"
              role="tab"
              aria-selected={active}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedStage(stage)}
              className={`relative rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="idea-stage-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-lg bg-zinc-900 dark:bg-[#2563EB] shadow-2xs"
                />
              )}
              <span className="relative z-10">{stage}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Ideas Grid */}
      <motion.div layout className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visibleIdeas.map((idea, idx) => {
            const isUpvoted = upvotedIds.includes(idea.id);
            return (
              <motion.article
                key={idea.id}
                data-silk-anchor
                layout
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, delay: idx * 0.035, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -3 }}
                className="flex flex-col justify-between rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-6 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors hover:border-zinc-300 dark:hover:border-white/20"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        {idea.stage}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{idea.domain}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{idea.createdAt}</span>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.9 }}
                      aria-pressed={isUpvoted}
                      aria-label={`Upvote ${idea.title}, current count ${idea.upvotes}`}
                      onClick={() => handleUpvote(idea.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono-tabular text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        isUpvoted
                          ? 'border-[#2563EB] bg-[#2563EB] text-white'
                          : 'border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-white/25'
                      }`}
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                      <span>{idea.upvotes}</span>
                    </motion.button>
                  </div>

                  <h2 className="mt-3 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {idea.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {idea.summary}
                  </p>
                </div>

                <p className="mt-5 border-t border-zinc-200/75 dark:border-white/[0.06] pt-4 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <span className="font-semibold text-zinc-900 dark:text-zinc-200">Note: </span>
                  {idea.architectureNote}
                </p>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
