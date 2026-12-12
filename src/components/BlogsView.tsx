import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BLOG_POSTS } from '../data/portfolioData';
import type { BlogPost, BlogTopic } from '../types/portfolio';
import { filterBlogs } from '../utils/portfolioLogic';

const TOPICS: BlogTopic[] = [
  'All',
  'MLOps',
  'Computer Vision',
  'LLMs',
  'Data Engineering',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface BlogsViewProps {
  onBackHome: () => void;
}

export function BlogsView({ onBackHome }: BlogsViewProps) {
  const [selectedTopic, setSelectedTopic] = useState<BlogTopic>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const visiblePosts = filterBlogs(BLOG_POSTS, selectedTopic, searchQuery);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePost(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
            Engineering Journal
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl text-balance">
            Field Notes on ML Systems &amp; Deployment
          </h1>
          <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
            Architecture deep dives covering drift monitoring, vision inference optimization, RAG evaluation, and feature parity.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="blog-search" className="sr-only">
            Search articles
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400 dark:text-zinc-500" />
          <input
            id="blog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-xl border border-zinc-200 dark:border-white/[0.1] bg-white dark:bg-[#18181B] py-2 pl-9 pr-3 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#2563EB] focus:outline-none shadow-2xs dark:shadow-none transition-colors"
          />
        </div>
      </motion.div>

      {/* Topic Filter Tabs with Sliding Pill */}
      <div
        role="tablist"
        aria-label="Filter articles by topic"
        className="mt-8 flex flex-wrap items-center gap-1 rounded-xl border border-zinc-200/90 dark:border-white/[0.08] bg-zinc-100/90 dark:bg-[#18181B] p-1 w-fit"
      >
        {TOPICS.map((topic) => {
          const active = selectedTopic === topic;
          return (
            <motion.button
              key={topic}
              type="button"
              role="tab"
              aria-selected={active}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedTopic(topic)}
              className={`relative rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'text-white'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="blog-topic-pill"
                  transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-lg bg-zinc-900 dark:bg-[#2563EB] shadow-2xs"
                />
              )}
              <span className="relative z-10">{topic}</span>
            </motion.button>
          );
        })}
      </div>

      {visiblePosts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          className="mt-12 rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-12 text-center shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none"
        >
          <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
            No matching articles
          </h2>
          <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            Try clearing your search term or switching back to all topics.
          </p>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setSelectedTopic('All');
              setSearchQuery('');
            }}
            className="mt-5 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] cursor-pointer"
          >
            Reset Filters
          </motion.button>
        </motion.div>
      ) : (
        <motion.div layout className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visiblePosts.map((post, idx) => (
              <motion.article
                key={post.id}
                data-silk-anchor
                layout
                initial={{ opacity: 0, y: 12, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, delay: idx * 0.035, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -3 }}
                className="group flex flex-col justify-between rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-6 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors hover:border-zinc-300 dark:hover:border-white/20"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {post.topic}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{post.readTime}</span>
                  </div>

                  <h2 className="mt-2.5 font-display text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {post.title}
                  </h2>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-200/75 dark:border-white/[0.06] pt-4">
                  <button
                    type="button"
                    onClick={() => setActivePost(post)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-950 dark:text-white transition-colors hover:text-[#2563EB] dark:hover:text-[#60A5FA] cursor-pointer"
                  >
                    Read article
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Article Reader Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 dark:bg-black/80 p-4 backdrop-blur-sm"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setActivePost(null);
              }
            }}
          >
            <motion.article
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#17171A] p-6 sm:p-8 text-zinc-900 dark:text-zinc-100 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-zinc-200/80 dark:border-white/[0.08] pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {activePost.topic}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activePost.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{activePost.readTime}</span>
                  </div>
                  <h2
                    id="article-modal-title"
                    className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white"
                  >
                    {activePost.title}
                  </h2>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.92 }}
                  aria-label="Close article reader"
                  onClick={() => setActivePost(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-950 dark:hover:text-white shrink-0 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </motion.button>
              </div>

              <div className="mt-6 space-y-6">
                <p className="text-base leading-relaxed text-zinc-800 dark:text-zinc-200 font-medium">
                  {activePost.excerpt}
                </p>

                {activePost.sections.map((section) => (
                  <div key={section.heading} className="space-y-2">
                    <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                      {section.heading}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {section.body}
                    </p>
                  </div>
                ))}

                <div className="rounded-2xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 dark:bg-white/[0.03] p-5">
                  <h4 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                    Key Takeaways
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm text-zinc-800 dark:text-zinc-200">
                    {activePost.takeaways.map((item) => (
                      <li key={item}>· {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
