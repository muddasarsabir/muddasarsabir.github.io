import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BLOG_POSTS, INITIAL_IDEAS, PROJECTS } from '../data/portfolioData';
import type { ActiveRoute } from '../types/portfolio';
import {
  searchPortfolioItems,
  type CommandSearchEntry,
} from '../utils/portfolioLogic';

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: ActiveRoute) => void;
  onOpenResume: () => void;
}

export function CommandPaletteModal({
  open,
  onClose,
  onNavigate,
  onOpenResume,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const allEntries = useMemo<CommandSearchEntry[]>(() => {
    const pages: CommandSearchEntry[] = [
      {
        id: 'page-home',
        kind: 'Page',
        title: 'Overview',
        subtitle: 'Portfolio bento showcase, studio video, and core stack',
        route: 'home',
      },
      {
        id: 'page-about',
        kind: 'Page',
        title: 'About & Capabilities',
        subtitle: 'ML services, technical stack, CUI Sahiwal education & freelance',
        route: 'about',
      },
      {
        id: 'page-projects',
        kind: 'Page',
        title: 'Projects Showcase',
        subtitle: 'Computer vision, NLP & LLMs, predictive ML, and MLOps architectures',
        route: 'projects',
      },
      {
        id: 'page-blogs',
        kind: 'Page',
        title: 'Engineering Blogs',
        subtitle: 'Field notes on drift detection, ONNX latency, and RAG evaluation',
        route: 'blogs',
      },
      {
        id: 'page-ideas',
        kind: 'Page',
        title: 'Ideas Lab',
        subtitle: 'Open R&D concepts and community collaboration blueprints',
        route: 'ideas',
      },
      {
        id: 'page-contact',
        kind: 'Page',
        title: 'Contact & Inquiry',
        subtitle: 'Direct email, WhatsApp, GitHub, LinkedIn, and Facebook links',
        route: 'contact',
      },
    ];

    const projectEntries: CommandSearchEntry[] = PROJECTS.map((p) => ({
      id: `project-${p.id}`,
      kind: 'Project',
      title: p.title,
      subtitle: `${p.category} · ${p.stack.slice(0, 3).join(' · ')}`,
      route: 'projects',
    }));

    const blogEntries: CommandSearchEntry[] = BLOG_POSTS.map((b) => ({
      id: `blog-${b.id}`,
      kind: 'Blog',
      title: b.title,
      subtitle: `${b.topic} · ${b.readTime}`,
      route: 'blogs',
    }));

    const ideaEntries: CommandSearchEntry[] = INITIAL_IDEAS.map((i) => ({
      id: `idea-${i.id}`,
      kind: 'Idea',
      title: i.title,
      subtitle: `${i.stage} · ${i.domain}`,
      route: 'ideas',
    }));

    return [...pages, ...projectEntries, ...blogEntries, ...ideaEntries];
  }, []);

  const results = useMemo(
    () => searchPortfolioItems(query, allEntries),
    [query, allEntries],
  );

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setHighlightedIndex(0);
    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    setHighlightedIndex(0);
  }, [query]);

  const handleSelectEntry = (entry: CommandSearchEntry) => {
    onNavigate(entry.route);
    onClose();
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        results.length === 0 ? 0 : (prev + 1) % results.length,
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        results.length === 0 ? 0 : (prev - 1 + results.length) % results.length,
      );
    } else if (event.key === 'Enter' && results[highlightedIndex]) {
      event.preventDefault();
      handleSelectEntry(results[highlightedIndex]);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation search"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/40 dark:bg-black/70 px-4 pt-20 sm:pt-28 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200/90 dark:border-white/[0.1] bg-white dark:bg-[#16161B] shadow-2xl"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-zinc-200/80 dark:border-white/[0.08] px-4 py-3.5">
              <Search className="h-4 w-4 text-zinc-400 shrink-0" />
              <label htmlFor="command-search-input" className="sr-only">
                Search projects, blogs, ideas, or pages
              </label>
              <input
                ref={inputRef}
                id="command-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search projects, ML topics, blogs, or pages..."
                className="w-full bg-transparent text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close quick search"
                onClick={onClose}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 dark:border-white/10 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-900 dark:hover:text-white cursor-pointer shrink-0"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[340px] overflow-y-auto p-2">
              {results.length === 0 ? (
                <div className="px-4 py-10 text-center">
                  <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    No matching items found
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Try searching for PyTorch, ONNX, MLOps, Resume, or Contact.
                  </p>
                </div>
              ) : (
                <ul role="listbox" aria-label="Search results" className="space-y-0.5">
                  {results.map((entry, idx) => {
                    const isHighlighted = idx === highlightedIndex;
                    return (
                      <li key={entry.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setHighlightedIndex(idx)}
                          onClick={() => handleSelectEntry(entry)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                            isHighlighted
                              ? 'bg-zinc-100 dark:bg-white/[0.08] text-zinc-950 dark:text-white'
                              : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-white/[0.05]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                              <span className="font-mono-tabular font-medium text-[#2563EB] dark:text-[#60A5FA]">
                                {entry.kind}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{entry.subtitle}</span>
                            </div>
                            <p className="mt-0.5 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                              {entry.title}
                            </p>
                          </div>
                          <ArrowRight
                            className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                              isHighlighted
                                ? 'translate-x-0.5 text-[#2563EB] dark:text-[#60A5FA]'
                                : 'text-zinc-400'
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Shortcuts */}
            <div className="flex items-center justify-between gap-4 border-t border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50/80 dark:bg-[#121216] px-4 py-2.5 text-[11px] text-zinc-500 dark:text-zinc-400">
              <div className="flex items-center gap-3">
                <span>Enter to open</span>
                <span aria-hidden="true">·</span>
                <span>Esc to close</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenResume();
                }}
                className="font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline cursor-pointer"
              >
                Open Resume
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
