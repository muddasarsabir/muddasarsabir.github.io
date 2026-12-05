import { useEffect, useRef, useState } from 'react';
import { ArrowDownRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { KEY_CAPABILITIES_STRIP, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onContact: () => void;
}

export function HeroSection({ onExploreProjects, onContact }: HeroSectionProps) {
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
    <section className="mx-auto max-w-[1200px] px-6 pt-8 pb-16 sm:pt-10 sm:pb-20">
      <div className="relative flex min-h-[520px] sm:min-h-[580px] flex-col justify-between overflow-hidden rounded-3xl border border-zinc-200/80 bg-[#09090B] p-7 sm:p-12 lg:p-14">
        {/* Background Video / Studio Portrait Layer */}
        {showVideo ? (
          <video
            ref={videoRef}
            src={PROFILE.profileVideoUrl}
            poster={PROFILE.portraitUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            aria-label={`${PROFILE.fullName} studio background video`}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setVideoError(true)}
            className="absolute inset-0 h-full w-full object-cover object-[58%_18%]"
          />
        ) : !imageError ? (
          <img
            src={PROFILE.portraitUrl}
            alt={`${PROFILE.fullName} studio portrait background`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover object-[58%_14%]"
          />
        ) : null}

        {/* Measured Contrast Scrim for WCAG AA Readability Across All Video Frames */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-zinc-950/85 via-zinc-950/65 to-zinc-950/90 lg:bg-gradient-to-r lg:from-zinc-950/95 lg:via-zinc-950/72 lg:to-zinc-950/25"
        />

        {/* Foreground Hero Content */}
        <div className="relative z-10 flex flex-1 flex-col justify-center max-w-xl">
          <p className="text-xs font-medium tracking-wide text-blue-300">
            {PROFILE.fullName} · {PROFILE.role}
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-white text-balance">
            {PROFILE.headline}
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-zinc-200">
            {PROFILE.lead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreProjects}
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-blue-500 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onContact}
              className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md whitespace-nowrap transition-colors duration-150 hover:bg-white/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Contact Me
            </button>
          </div>
        </div>

        {/* Bottom Attribution & Media Controls */}
        <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
          <p className="text-xs font-medium text-zinc-300">
            {PROFILE.location} · CUI Sahiwal Alumni
          </p>

          <div className="flex items-center gap-2 shrink-0">
            {showVideo && (
              <>
                <button
                  type="button"
                  aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
                  onClick={() => setIsPlaying((prev) => !prev)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-zinc-950/60 text-white backdrop-blur-md transition-colors hover:bg-zinc-900 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
                  onClick={() => setIsMuted((prev) => !prev)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-zinc-950/60 text-white backdrop-blur-md transition-colors hover:bg-zinc-900 cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5" />
                  )}
                </button>
              </>
            )}

            {!videoError && (
              <div
                role="tablist"
                aria-label="Hero background media mode"
                className="inline-flex items-center gap-0.5 rounded-lg border border-white/15 bg-zinc-950/60 p-0.5 backdrop-blur-md"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaMode === 'video'}
                  onClick={() => {
                    setMediaMode('video');
                    setIsPlaying(true);
                  }}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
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
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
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

      {/* Full-width Key Capabilities Strip below hero */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {KEY_CAPABILITIES_STRIP.map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-zinc-200 bg-white p-5"
          >
            <p className="font-display text-lg font-bold tracking-tight text-zinc-950">
              {metric.value}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[#2563EB]">
              {metric.label}
            </p>
            <p className="mt-1.5 text-xs text-zinc-500">{metric.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
