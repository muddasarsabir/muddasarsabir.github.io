import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import type { ActiveRoute } from '../types/portfolio';

interface ContactFooterProps {
  onNavigate: (route: ActiveRoute) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FOOTER_LINKS: { route: ActiveRoute; label: string }[] = [
  { route: 'home', label: 'Overview' },
  { route: 'about', label: 'About' },
  { route: 'projects', label: 'Projects' },
  { route: 'blogs', label: 'Blogs' },
  { route: 'contact', label: 'Contact' },
];

export function ContactFooter({ onNavigate }: ContactFooterProps) {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
      className="border-t border-zinc-200/80 dark:border-white/[0.06] bg-white/80 dark:bg-[#0B0B0E]/90 backdrop-blur-sm transition-colors duration-200"
    >
      <div className="mx-auto flex max-w-[1160px] flex-col gap-3 px-6 py-4 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <img
            src={PROFILE.logoUrl}
            alt={PROFILE.shortName}
            className="h-5 w-auto object-contain opacity-90 dark:brightness-0 dark:invert"
          />
          <span aria-hidden="true" className="hidden sm:inline text-zinc-300 dark:text-zinc-700">
            ·
          </span>
          <p className="text-zinc-500 dark:text-zinc-400">
            &copy; 2021–2026 {PROFILE.fullName}
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          {FOOTER_LINKS.map((item) => (
            <motion.button
              key={item.route}
              type="button"
              data-silk-anchor
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onNavigate(item.route)}
              className="text-zinc-600 dark:text-zinc-400 transition-colors hover:text-zinc-950 dark:hover:text-white cursor-pointer"
            >
              {item.label}
            </motion.button>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
          <p className="text-zinc-500 dark:text-zinc-400">
            Partnered with{' '}
            <a
              href={PROFILE.partner.secondaryUrl}
              data-silk-anchor
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-800 dark:text-zinc-200 underline decoration-zinc-300 dark:decoration-zinc-700 underline-offset-4 hover:text-[#2563EB] dark:hover:text-white"
            >
              {PROFILE.partner.shortName}
            </a>
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
