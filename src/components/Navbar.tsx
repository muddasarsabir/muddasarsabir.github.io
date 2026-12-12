import { useEffect, useState } from 'react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from 'motion/react';
import type { ActiveRoute } from '../types/portfolio';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  onOpenResume: () => void;
  onOpenSearch: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: (nextTheme: 'light' | 'dark') => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const NAV_ITEMS: { route: ActiveRoute; label: string; index: string }[] = [
  { route: 'home', label: 'Overview', index: '1' },
  { route: 'about', label: 'About', index: '2' },
  { route: 'projects', label: 'Projects', index: '3' },
  { route: 'blogs', label: 'Blogs', index: '4' },
  { route: 'contact', label: 'Contact', index: '5' },
];

export function Navbar({
  activeRoute,
  onNavigate,
  onOpenResume,
  onOpenSearch,
  theme,
  onToggleTheme,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [hoveredRoute, setHoveredRoute] = useState<ActiveRoute | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 18;
    if (next !== scrolled) {
      setScrolled(next);
    }
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (route: ActiveRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
      className="sticky top-0 z-40 px-4 sm:px-6 pt-3 pb-1 pointer-events-none"
    >
      <div className="mx-auto max-w-[1160px] pointer-events-auto">
        {/* Floating Glass Capsule Header inspired by glass-portfolio-v1.21st.app */}
        <motion.div
          animate={{ scale: scrolled ? 0.992 : 1, y: scrolled ? -1 : 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
          className={`flex h-14 items-center justify-between gap-2 sm:gap-5 rounded-[28px] px-3.5 sm:px-5 bg-white/20 dark:bg-[#09090B]/20 backdrop-blur-xl transition-all duration-200 ${
            scrolled
              ? 'shadow-[0_0_0_1px_rgba(24,24,27,0.1),0_14px_38px_-8px_rgba(15,23,42,0.18)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_14px_38px_-8px_rgba(0,0,0,0.7)]'
              : 'shadow-[0_0_0_1px_rgba(24,24,27,0.08),0_10px_32px_-8px_rgba(15,23,42,0.14)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_10px_32px_-8px_rgba(0,0,0,0.55)]'
          }`}
        >
          {/* Zone 1: Cursive Signature Brand Logo */}
          <motion.a
            href="#top"
            data-silk-anchor
            aria-label={`${PROFILE.shortName} home`}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="inline-flex items-center rounded-[20px] px-1.5 sm:px-2 py-1 shrink-0 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            {!logoError ? (
              <img
                src={PROFILE.logoUrl}
                alt={PROFILE.shortName}
                onError={() => setLogoError(true)}
                className="h-5.5 sm:h-7 w-auto max-w-[132px] sm:max-w-[195px] object-contain dark:brightness-0 dark:invert"
              />
            ) : (
              <span className="font-display text-base font-bold tracking-tight text-zinc-950 dark:text-white whitespace-nowrap">
                {PROFILE.shortName}
              </span>
            )}
          </motion.a>

          {/* Zone 2: Concise single-line links with gliding glass hover & active capsules */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredRoute(null)}
            className="hidden lg:flex items-center gap-1 text-[13px] font-medium text-zinc-600 dark:text-zinc-400"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                activeRoute === item.route ||
                (item.route === 'blogs' && activeRoute === 'ideas');
              const isHovered = hoveredRoute === item.route;
              return (
                <motion.button
                  key={item.route}
                  type="button"
                  data-silk-anchor
                  whileTap={{ scale: 0.96 }}
                  onMouseEnter={() => setHoveredRoute(item.route)}
                  onFocus={() => setHoveredRoute(item.route)}
                  onBlur={() => setHoveredRoute(null)}
                  onClick={() => handleLinkClick(item.route)}
                  className={`relative rounded-[20px] px-3.5 py-2 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer hover:text-zinc-950 dark:hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isActive ? 'text-zinc-950 dark:text-white font-semibold' : ''
                  }`}
                >
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="glass-nav-hover"
                      transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                      className="absolute inset-0 rounded-[20px] bg-zinc-950/[0.04] dark:bg-white/[0.06]"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="glass-nav-active"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 rounded-[20px] bg-zinc-950/[0.07] dark:bg-white/[0.11] shadow-[inset_0_0_0_1px_rgba(24,24,27,0.06)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.09)]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </motion.button>
              );
            })}
          </nav>

          {/* Zone 3: Quick Search + Theme Toggle + Primary Capsule Action + Mobile Glass Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
              onClick={onOpenSearch}
              aria-label="Open quick search"
              className="inline-flex h-9 items-center justify-center gap-2 rounded-[20px] border border-zinc-300/70 dark:border-white/12 bg-zinc-950/[0.04] dark:bg-white/[0.06] px-2.5 lg:px-3 text-xs text-zinc-600 dark:text-zinc-300 transition-colors duration-150 hover:border-zinc-400/80 dark:hover:border-white/25 hover:text-zinc-950 dark:hover:text-white cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <kbd className="hidden xl:inline-block rounded border border-zinc-300/80 dark:border-white/15 bg-white/50 dark:bg-white/[0.06] px-1.5 py-0.5 font-mono-tabular text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                ⌘K
              </kbd>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
              onClick={() => onToggleTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              title={
                theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-[20px] border border-zinc-300/70 dark:border-white/12 bg-zinc-950/[0.04] dark:bg-white/[0.06] text-zinc-600 dark:text-zinc-300 transition-colors duration-150 hover:border-zinc-400/80 dark:hover:border-white/25 hover:text-zinc-950 dark:hover:text-white cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="theme-dark"
                    initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                    transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
                  >
                    <Moon className="h-3.5 w-3.5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="theme-light"
                    initial={{ opacity: 0, rotate: 45, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -45, scale: 0.8 }}
                    transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
                  >
                    <Sun className="h-3.5 w-3.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <motion.button
              type="button"
              data-silk-anchor
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
              onClick={onOpenResume}
              className="hidden lg:inline-flex h-9 items-center justify-center rounded-[20px] bg-zinc-950 dark:bg-white px-4 text-xs font-semibold text-white dark:text-zinc-950 transition-colors duration-150 hover:bg-[#2563EB] dark:hover:bg-[#2563EB] dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              Resume
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-[20px] text-zinc-800 dark:text-zinc-200 transition-colors hover:bg-zinc-950/[0.06] dark:hover:bg-white/[0.1] cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close-icon"
                    initial={{ opacity: 0, rotate: -60, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 60, scale: 0.8 }}
                    transition={{ duration: 0.14 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu-icon"
                    initial={{ opacity: 0, rotate: 60, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -60, scale: 0.8 }}
                    transition={{ duration: 0.14 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.div>

        {/* Floating Glass Dropdown Menu for Mobile & Tablet */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
              className="lg:hidden mt-2 rounded-[28px] bg-white/95 dark:bg-[#09090B]/95 p-2.5 shadow-[0_0_0_1px_rgba(24,24,27,0.08),0_16px_40px_-8px_rgba(15,23,42,0.18)] dark:shadow-[0_0_0_1px_rgba(255,255,255,0.09),0_16px_40px_-8px_rgba(0,0,0,0.65)] backdrop-blur-xl"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col gap-0.5">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeRoute === item.route;
                  return (
                    <motion.button
                      key={item.route}
                      type="button"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.16, delay: idx * 0.025, ease: EASE_OUT_EXPO }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleLinkClick(item.route)}
                      className={`flex min-h-[44px] items-center gap-3 rounded-[20px] px-3.5 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-zinc-950/[0.07] dark:bg-white/[0.11] text-zinc-950 dark:text-white'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-950/[0.05] dark:hover:bg-white/[0.07] hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      <span className="font-mono-tabular text-xs text-zinc-400 dark:text-zinc-500 w-3">
                        {item.index}
                      </span>
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
                <motion.button
                  type="button"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.16, delay: 0.13, ease: EASE_OUT_EXPO }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleLinkClick('ideas')}
                  className={`flex min-h-[44px] items-center gap-3 rounded-[20px] px-3.5 py-2 text-left text-sm font-medium transition-colors cursor-pointer ${
                    activeRoute === 'ideas'
                      ? 'bg-zinc-950/[0.07] dark:bg-white/[0.11] text-zinc-950 dark:text-white'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-950/[0.05] dark:hover:bg-white/[0.07] hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  <span className="font-mono-tabular text-xs text-zinc-400 dark:text-zinc-500 w-3">
                    6
                  </span>
                  <span>Ideas Lab</span>
                </motion.button>
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.16, delay: 0.16, ease: EASE_OUT_EXPO }}
                  className="mt-1.5 border-t border-zinc-200/80 dark:border-white/[0.08] pt-2"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenResume();
                    }}
                    className="w-full min-h-[44px] rounded-[20px] bg-zinc-950 dark:bg-white px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 transition-colors hover:bg-[#2563EB] dark:hover:bg-[#2563EB] dark:hover:text-white cursor-pointer"
                  >
                    View Resume
                  </button>
                </motion.div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
