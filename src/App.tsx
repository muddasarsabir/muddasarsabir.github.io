import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { BentoOverview } from './components/BentoOverview';
import { BlogsView } from './components/BlogsView';
import { CapabilitiesAndJourney } from './components/CapabilitiesAndJourney';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { ContactFooter } from './components/ContactFooter';
import { ContactView } from './components/ContactView';
import { IdeasView } from './components/IdeasView';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import type { ActiveRoute } from './types/portfolio';

const VIEW_TRANSITION = {
  duration: 0.14,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

export default function App() {
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    const handleGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const handleNavigate = (route: ActiveRoute) => {
    setActiveRoute(route);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="canvas-21st-aura min-h-screen flex flex-col text-zinc-900 dark:text-zinc-100 transition-colors duration-200"
      >
        <Navbar
          activeRoute={activeRoute}
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          theme={theme}
          onToggleTheme={setTheme}
        />

        <main
          className={`flex-1 flex flex-col ${
            activeRoute === 'home' ? 'justify-center' : ''
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoute}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={VIEW_TRANSITION}
              className="w-full"
            >
              {activeRoute === 'home' && (
                <BentoOverview onNavigate={handleNavigate} />
              )}

              {activeRoute === 'about' && (
                <CapabilitiesAndJourney
                  onBackHome={() => handleNavigate('home')}
                />
              )}

              {activeRoute === 'projects' && (
                <ProjectsSection onBackHome={() => handleNavigate('home')} />
              )}

              {activeRoute === 'blogs' && (
                <BlogsView onBackHome={() => handleNavigate('home')} />
              )}

              {activeRoute === 'ideas' && (
                <IdeasView onBackHome={() => handleNavigate('home')} />
              )}

              {activeRoute === 'contact' && (
                <ContactView onBackHome={() => handleNavigate('home')} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <ContactFooter onNavigate={handleNavigate} />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        <CommandPaletteModal
          open={searchOpen}
          onClose={() => setSearchOpen(false)}
          onNavigate={handleNavigate}
          onOpenResume={() => setResumeOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}
