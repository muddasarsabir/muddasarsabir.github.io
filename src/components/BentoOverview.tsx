import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  MessageCircle,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import type { ActiveRoute } from '../types/portfolio';

interface BentoOverviewProps {
  onNavigate: (route: ActiveRoute) => void;
}

const STACK_MARQUEE = [
  'PYTHON',
  'PYTORCH',
  'TENSORFLOW',
  'HUGGING FACE',
  'C++',
  'TYPESCRIPT',
  'REACT',
  'DOCKER',
  'KUBERNETES',
  'MLFLOW',
  'OPENCV',
  'SQL',
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function CornerArrowIcon() {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-zinc-500 dark:text-zinc-400 transition-all duration-200 group-hover:scale-105 group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white shrink-0">
      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );
}

export function BentoOverview({ onNavigate }: BentoOverviewProps) {
  const [videoError, setVideoError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [mediaMode, setMediaMode] = useState<'video' | 'photo'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'photo';
    }
    return 'video';
  });
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || mediaMode !== 'video') return;
    video.muted = isMuted;
    if (isPlaying) {
      if (video.ended) {
        video.currentTime = 0;
      }
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      video.pause();
    }
  }, [mediaMode, isPlaying, isMuted]);

  const showVideo = mediaMode === 'video' && !videoError;

  return (
    <section
      aria-label="Portfolio Bento Overview"
      className="mx-auto w-full max-w-[1160px] px-4 sm:px-6 py-4 sm:py-6"
    >
      {/* 21st.dev Framed Showcase Outer Bezel */}
      <motion.div
        initial={{ opacity: 0, y: 12, scale: 0.992 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
        className="rounded-[28px] border border-zinc-200/90 dark:border-white/[0.08] bg-[#F4F4F5]/90 dark:bg-[#141418]/90 p-2.5 sm:p-3.5 shadow-[0_24px_64px_-28px_rgba(15,23,42,0.12)] dark:shadow-none"
      >
        {/* Compact Workspace Bar */}
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.03, ease: EASE_OUT_EXPO }}
          className="mb-2.5 sm:mb-3 flex flex-wrap items-center justify-between gap-3 px-2 pt-0.5"
        >
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <span className="font-medium text-zinc-900 dark:text-zinc-100">
              {PROFILE.role}
            </span>
            <span aria-hidden="true">·</span>
            <span>Sahiwal, Pakistan</span>
          </div>
        </motion.div>

        {/* ROW 1: Profile Bento Card + Stack Marquee & Credentials / Projects Tiles */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Top-Left Hero Profile Bento Tile */}
          <motion.div
            data-silk-anchor
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.04, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -2 }}
            className="group relative lg:col-span-6 flex flex-col justify-between rounded-[20px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-4 sm:p-5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20"
          >
            <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
              {/* Asymmetric Rounded Media Frame (Studio Video + Portrait Switcher) */}
              <div className="sm:col-span-6">
                <div className="relative aspect-[1/1] w-full overflow-hidden rounded-tl-[20px] rounded-br-[20px] rounded-tr-xl rounded-bl-xl border border-zinc-200/70 dark:border-white/[0.08] bg-[#F5F5F7] dark:bg-[#101014]">
                  <AnimatePresence mode="wait" initial={false}>
                    {showVideo ? (
                      <motion.video
                        key="profile-video"
                        ref={videoRef}
                        src={PROFILE.profileVideoUrl}
                        poster={PROFILE.portraitUrl}
                        initial={{ opacity: 0.35, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.2 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        autoPlay
                        muted={isMuted}
                        playsInline
                        preload="metadata"
                        aria-label={`${PROFILE.fullName} studio profile video`}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                        onEnded={() => setIsPlaying(false)}
                        onError={() => setVideoError(true)}
                        className="h-full w-full object-cover object-[50%_18%]"
                      />
                    ) : !imageError ? (
                      <motion.img
                        key="profile-photo"
                        src={PROFILE.portraitUrl}
                        alt={`${PROFILE.fullName}, ${PROFILE.role}`}
                        referrerPolicy="no-referrer"
                        initial={{ opacity: 0.35, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.2 }}
                        transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                        onError={() => setImageError(true)}
                        className="h-full w-full object-cover object-[50%_14%] transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-zinc-900 font-display text-2xl font-bold text-white">
                        MS
                      </div>
                    )}
                  </AnimatePresence>

                  {/* Compact Floating Media Controls */}
                  <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-1.5">
                    {showVideo ? (
                      <div className="flex items-center gap-1">
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.9 }}
                          aria-label={isPlaying ? 'Pause profile video' : 'Play profile video'}
                          onClick={() => setIsPlaying((prev) => !prev)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-zinc-950/75 text-white backdrop-blur-md transition-colors hover:bg-zinc-900 cursor-pointer"
                        >
                          {isPlaying ? (
                            <Pause className="h-3 w-3" />
                          ) : (
                            <Play className="h-3 w-3" />
                          )}
                        </motion.button>
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.9 }}
                          aria-label={isMuted ? 'Unmute profile video' : 'Mute profile video'}
                          onClick={() => setIsMuted((prev) => !prev)}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-zinc-950/75 text-white backdrop-blur-md transition-colors hover:bg-zinc-900 cursor-pointer"
                        >
                          {isMuted ? (
                            <VolumeX className="h-3 w-3" />
                          ) : (
                            <Volume2 className="h-3 w-3" />
                          )}
                        </motion.button>
                      </div>
                    ) : (
                      <span />
                    )}

                    {!videoError && (
                      <div
                        role="tablist"
                        aria-label="Profile media mode"
                        className="inline-flex items-center gap-0.5 rounded-lg border border-white/20 bg-zinc-950/75 p-0.5 backdrop-blur-md"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={mediaMode === 'video'}
                          onClick={() => {
                            setMediaMode('video');
                            setIsPlaying(true);
                          }}
                          className={`rounded-md px-2 py-0.5 text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                            mediaMode === 'video'
                              ? 'bg-white text-zinc-950'
                              : 'text-zinc-300 hover:text-white'
                          }`}
                        >
                          Video
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={mediaMode === 'photo'}
                          onClick={() => setMediaMode('photo')}
                          className={`rounded-md px-2 py-0.5 text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                            mediaMode === 'photo'
                              ? 'bg-white text-zinc-950'
                              : 'text-zinc-300 hover:text-white'
                          }`}
                        >
                          Photo
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Identity Column */}
              <div className="sm:col-span-6 flex flex-col justify-center space-y-2.5">
                <p className="font-mono-tabular text-[11px] font-medium uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA]">
                  {PROFILE.role}
                </p>
                <h1 className="font-hero text-[1.75rem] font-semibold leading-[1.08] tracking-[-0.015em] text-zinc-950 dark:text-white sm:text-[1.95rem] text-balance">
                  {PROFILE.fullName}
                </h1>
                <p className="font-hero-body text-xs sm:text-[13.5px] font-light leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Building end-to-end machine learning pipelines, vision &amp; LLM systems, and resilient web software.
                </p>
                <div className="pt-1 flex items-center justify-between gap-2">
                  <span className="font-mono-tabular text-[11px] font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
                    Sahiwal · CUI Alumni
                  </span>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => onNavigate('about')}
                    aria-label="Open credentials and capabilities"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-zinc-500 dark:text-zinc-400 transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer shrink-0"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Top-Right Stack: Marquee Bar + Credentials & Projects Split */}
          <div className="lg:col-span-6 flex flex-col gap-3">
            {/* Scrolling Stack Marquee Bar */}
            <motion.div
              data-silk-anchor
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, delay: 0.06, ease: EASE_OUT_EXPO }}
              aria-label="Core technical stack"
              className="overflow-hidden rounded-full border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] px-5 py-2.5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.04)] dark:shadow-none"
            >
              <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
                <div className="animate-marquee items-center font-mono-tabular text-xs font-medium tracking-wider text-zinc-600 dark:text-zinc-300">
                  {[...STACK_MARQUEE, ...STACK_MARQUEE].map((item, idx) => (
                    <span
                      key={`${item}-${idx}`}
                      className="mx-3 inline-flex items-center gap-6 whitespace-nowrap"
                    >
                      <span>{item}</span>
                      <span
                        aria-hidden="true"
                        className="text-zinc-300 dark:text-zinc-600"
                      >
                        ✦
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Credentials + Showcase 2-Column Row */}
            <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Tile A: Credentials / Signature Logo -> Opens About View */}
              <motion.button
                type="button"
                data-silk-anchor
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: 0.08, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onNavigate('about')}
                className="group flex flex-col justify-between rounded-[20px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-4 sm:p-5 text-left shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div className="flex flex-1 min-h-[86px] items-center justify-center px-2 py-2">
                  <img
                    src={PROFILE.logoUrl}
                    alt={`${PROFILE.shortName} handwritten signature`}
                    className="h-9 sm:h-10 w-auto max-w-full object-contain opacity-90 transition-transform duration-200 group-hover:scale-105 dark:brightness-0 dark:invert"
                  />
                </div>

                <div className="mt-2 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                      CREDENTIALS
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                      More About Me
                    </p>
                  </div>
                  <CornerArrowIcon />
                </div>
              </motion.button>

              {/* Tile B: Showcase / Projects -> Opens Projects View */}
              <motion.button
                type="button"
                data-silk-anchor
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: 0.1, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => onNavigate('projects')}
                className="group flex flex-col justify-between rounded-[20px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-4 sm:p-5 text-left shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <div className="flex flex-1 min-h-[86px] items-center justify-center">
                  <svg
                    viewBox="0 0 240 104"
                    aria-hidden="true"
                    className="h-22 w-full rounded-xl border border-zinc-200/80 dark:border-white/[0.08] bg-zinc-50 dark:bg-[#101014] p-1.5 transition-transform duration-200 group-hover:scale-[1.03]"
                  >
                    <rect
                      x="18"
                      y="12"
                      width="94"
                      height="80"
                      rx="8"
                      className="fill-white dark:fill-[#18181B] stroke-zinc-200 dark:stroke-zinc-700"
                    />
                    <rect
                      x="28"
                      y="22"
                      width="74"
                      height="36"
                      rx="5"
                      className="fill-blue-50 dark:fill-[#1E3A8A]/45 stroke-[#2563EB] dark:stroke-[#3B82F6]"
                      strokeWidth="1.2"
                    />
                    <motion.circle
                      cx="65"
                      cy="40"
                      r="9"
                      fill="none"
                      className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
                      strokeWidth="1.5"
                      animate={{ scale: [1, 1.15, 1], opacity: [0.85, 1, 0.85] }}
                      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                      style={{ transformOrigin: '65px 40px' }}
                    />
                    <rect
                      x="28"
                      y="66"
                      width="52"
                      height="5"
                      rx="2.5"
                      className="fill-zinc-800 dark:fill-zinc-200"
                    />
                    <rect
                      x="28"
                      y="77"
                      width="36"
                      height="4"
                      rx="2"
                      className="fill-zinc-400 dark:fill-zinc-600"
                    />

                    <rect
                      x="126"
                      y="12"
                      width="96"
                      height="37"
                      rx="8"
                      className="fill-white dark:fill-[#18181B] stroke-zinc-200 dark:stroke-zinc-700"
                    />
                    <motion.path
                      d="M 138 36 L 154 27 L 170 32 L 188 20 L 208 24"
                      fill="none"
                      className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
                      strokeWidth="2"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7, delay: 0.16, ease: EASE_OUT_EXPO }}
                    />
                    <rect
                      x="126"
                      y="55"
                      width="96"
                      height="37"
                      rx="8"
                      className="fill-white dark:fill-[#18181B] stroke-zinc-200 dark:stroke-zinc-700"
                    />
                    <circle
                      cx="146"
                      cy="73"
                      r="6"
                      className="fill-blue-100 dark:fill-[#2563EB]/40 stroke-[#2563EB] dark:stroke-[#60A5FA]"
                    />
                    <rect
                      x="162"
                      y="70"
                      width="46"
                      height="5"
                      rx="2.5"
                      className="fill-zinc-400 dark:fill-zinc-400"
                    />
                  </svg>
                </div>

                <div className="mt-2 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                      SHOWCASE
                    </p>
                    <p className="mt-0.5 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                      Projects
                    </p>
                  </div>
                  <CornerArrowIcon />
                </div>
              </motion.button>
            </div>
          </div>
        </div>

        {/* ROW 2: Blogs Tile (3 cols) + Applied Systems / Ideas Center Tile (6 cols) + Social Profiles Tile (3 cols) */}
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-12">
          {/* Blogs Tile */}
          <motion.button
            type="button"
            data-silk-anchor
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.11, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onNavigate('blogs')}
            className="group md:col-span-3 flex flex-col justify-between rounded-[20px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-4 sm:p-5 text-left shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <div className="flex min-h-[76px] items-center justify-center rounded-xl bg-zinc-50 dark:bg-white/[0.03] p-2.5 border border-zinc-200/60 dark:border-white/[0.05]">
              <svg
                viewBox="0 0 120 68"
                aria-hidden="true"
                className="h-12 w-auto transition-transform duration-200 group-hover:scale-105"
              >
                <rect
                  x="16"
                  y="6"
                  width="88"
                  height="56"
                  rx="10"
                  className="fill-white dark:fill-[#18181B] stroke-zinc-200 dark:stroke-zinc-700"
                  strokeWidth="1.2"
                />
                <motion.rect
                  x="28"
                  y="18"
                  width="40"
                  height="6"
                  rx="3"
                  className="fill-[#2563EB] dark:fill-[#3B82F6]"
                  initial={{ opacity: 0.4, scaleX: 0.6 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.4, delay: 0.16, ease: EASE_OUT_EXPO }}
                  style={{ transformOrigin: '28px 21px' }}
                />
                <motion.rect
                  x="28"
                  y="30"
                  width="64"
                  height="5"
                  rx="2.5"
                  className="fill-zinc-400 dark:fill-zinc-400"
                  initial={{ opacity: 0.4, scaleX: 0.5 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.4, delay: 0.2, ease: EASE_OUT_EXPO }}
                  style={{ transformOrigin: '28px 32px' }}
                />
                <motion.rect
                  x="28"
                  y="40"
                  width="50"
                  height="5"
                  rx="2.5"
                  className="fill-zinc-200 dark:fill-zinc-600"
                  initial={{ opacity: 0.4, scaleX: 0.5 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ duration: 0.4, delay: 0.24, ease: EASE_OUT_EXPO }}
                  style={{ transformOrigin: '28px 42px' }}
                />
              </svg>
            </div>

            <div className="mt-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                  WRITING &amp; NOTES
                </p>
                <p className="mt-0.5 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                  Blogs
                </p>
              </div>
              <CornerArrowIcon />
            </div>
          </motion.button>

          {/* Center Highlight Card: Ideas & Applied AI Lab */}
          <motion.button
            type="button"
            data-silk-anchor
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.13, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onNavigate('ideas')}
            className="group md:col-span-6 relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-blue-200/80 dark:border-[#3B82F6]/25 bg-gradient-to-br from-white via-[#F5F8FF] to-[#EAF1FF] dark:from-[#1A2033] dark:via-[#161822] dark:to-[#131318] p-4 sm:p-5 text-left shadow-[0_2px_12px_-4px_rgba(37,99,235,0.08)] dark:shadow-none transition-colors duration-200 hover:border-[#2563EB]/60 dark:hover:border-[#3B82F6]/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#2563EB]/10 dark:bg-[#3B82F6]/15 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="font-mono-tabular text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                Applied AI &amp; R&amp;D Lab
              </span>
              <span className="font-mono-tabular text-xs text-zinc-500 dark:text-zinc-400">
                PyTorch · LLMs · MLOps
              </span>
            </div>

            <div className="relative z-10 my-2.5">
              <p className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight text-balance">
                From Research Notebooks to{' '}
                <span className="text-[#2563EB] dark:text-[#60A5FA]">
                  Resilient Production.
                </span>
              </p>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                  OPEN CONCEPTS
                </p>
                <p className="mt-0.5 font-display text-lg font-bold text-zinc-950 dark:text-white">
                  Explore Ideas Lab
                </p>
              </div>
              <CornerArrowIcon />
            </div>
          </motion.button>

          {/* Social Profiles Tile */}
          <motion.div
            data-silk-anchor
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.15, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -3 }}
            className="group md:col-span-3 flex flex-col justify-between rounded-[20px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-4 sm:p-5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20"
          >
            <div className="flex min-h-[76px] items-center justify-center gap-2.5 rounded-xl border border-zinc-200/60 dark:border-white/[0.05] bg-zinc-50 dark:bg-white/[0.03] px-3 py-2.5">
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
                href={PROFILE.socials[0].url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Muddasar Sabir GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#18181B] text-zinc-700 dark:text-zinc-200 shadow-2xs transition-colors duration-150 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
              >
                <Github className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
                href={PROFILE.socials[1].url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Muddasar Sabir LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#18181B] text-zinc-700 dark:text-zinc-200 shadow-2xs transition-colors duration-150 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </motion.a>
              <motion.a
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={{ duration: 0.14, ease: EASE_OUT_EXPO }}
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#18181B] text-zinc-700 dark:text-zinc-200 shadow-2xs transition-colors duration-150 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </motion.a>
            </div>

            <div className="mt-3 flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                  LET&apos;S CONNECT
                </p>
                <p className="mt-0.5 font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                  Social Profiles
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => onNavigate('contact')}
                aria-label="Open full contact and social profiles"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-zinc-500 dark:text-zinc-400 transition-colors duration-200 hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer shrink-0"
              >
                <ArrowUpRight className="h-4 w-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* ROW 3: Key Metrics Tile (6 cols) + Let's work together CTA Tile (6 cols) */}
        <div className="mt-3 grid grid-cols-1 gap-3 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="lg:col-span-6 grid grid-cols-1 gap-3 rounded-[20px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-3.5 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none sm:grid-cols-3"
          >
            <motion.div
              data-silk-anchor
              whileHover={{ y: -2 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col items-center justify-center rounded-xl border border-zinc-200/60 dark:border-white/[0.05] bg-zinc-50/80 dark:bg-white/[0.03] px-3 py-3 text-center transition-colors hover:border-zinc-300 dark:hover:border-white/15"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white font-mono-tabular">
                05
              </span>
              <span className="mt-1 text-[11px] font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                AI &amp; ML SYSTEMS
              </span>
            </motion.div>

            <motion.a
              href="https://www.youtube.com/@muddasarsabir"
              data-silk-anchor
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Muhammad Muddasar Sabir YouTube channel (@muddasarsabir)"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
              className="group/yt relative flex min-h-[84px] items-center justify-center overflow-hidden rounded-xl border border-red-400/40 bg-gradient-to-br from-[#FF1E1E] via-[#E10000] to-[#990000] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_10px_26px_-8px_rgba(255,0,0,0.55)] transition-all duration-200 hover:border-red-300/70 hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_16px_34px_-6px_rgba(255,0,0,0.72)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
              {/* Subtle studio top-left highlight */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_28%_22%,rgba(255,255,255,0.28),transparent_62%)]"
              />
              {/* Hover specular sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover/yt:translate-x-full"
              />
              {/* Centered White YouTube Play Triangle */}
              <Play
                aria-hidden="true"
                className="relative z-10 h-9 w-9 fill-white text-white ml-1 drop-shadow-[0_4px_12px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover/yt:scale-115"
              />
            </motion.a>

            <motion.div
              data-silk-anchor
              whileHover={{ y: -2 }}
              transition={{ duration: 0.15 }}
              className="flex flex-col items-center justify-center rounded-xl border border-zinc-200/60 dark:border-white/[0.05] bg-zinc-50/80 dark:bg-white/[0.03] px-3 py-3 text-center transition-colors hover:border-zinc-300 dark:hover:border-white/15"
            >
              <span className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white font-mono-tabular">
                04
              </span>
              <span className="mt-1 text-[11px] font-medium tracking-wider text-zinc-500 dark:text-zinc-400">
                CORE SERVICES
              </span>
            </motion.div>
          </motion.div>

          <motion.button
            type="button"
            data-silk-anchor
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: 0.18, ease: EASE_OUT_EXPO }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onNavigate('contact')}
            className="group lg:col-span-6 flex items-end justify-between gap-6 rounded-[20px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-5 text-left shadow-[0_2px_10px_-4px_rgba(15,23,42,0.05)] dark:shadow-none transition-colors duration-200 hover:border-zinc-300 dark:hover:border-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <div>
              <p className="font-mono-tabular text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Direct Engineering &amp; Freelance
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-[1.75rem]">
                Let&apos;s work{' '}
                <span className="text-[#2563EB] dark:text-[#60A5FA]">
                  together.
                </span>
              </h2>
            </div>
            <CornerArrowIcon />
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
