import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface PortraitFrameProps {
  variant?: 'hero' | 'avatar';
  className?: string;
}

export function PortraitFrame({
  variant = 'hero',
  className = '',
}: PortraitFrameProps) {
  const [imageError, setImageError] = useState(false);
  const [videoError, setVideoError] = useState(false);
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

  if (variant === 'avatar') {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-white/15 bg-[#F5F5F7] dark:bg-[#101014] shrink-0 ${className}`}
      >
        {!imageError ? (
          <img
            src={PROFILE.portraitUrl}
            alt={`${PROFILE.fullName} studio portrait`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[50%_14%]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-zinc-900 font-display text-sm font-bold text-white">
            MS
          </div>
        )}
      </div>
    );
  }

  const showVideo = mediaMode === 'video' && !videoError;

  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200/90 bg-[#F5F5F7]">
      <div className="relative flex-1 min-h-[340px] sm:min-h-[400px] overflow-hidden bg-gradient-to-b from-[#F5F5F7] via-[#FAFAFA] to-[#EFEFF2]">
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
            aria-label={`${PROFILE.fullName} studio profile video`}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setVideoError(true)}
            className="h-full w-full object-cover object-[50%_20%]"
          />
        ) : !imageError ? (
          <img
            src={PROFILE.portraitUrl}
            alt={`${PROFILE.fullName}, ${PROFILE.role}`}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="h-full w-full object-cover object-[50%_14%] transition-transform duration-300"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-900 p-8 text-center text-white">
            <span className="font-display text-3xl font-bold tracking-tight">
              {PROFILE.fullName}
            </span>
            <span className="text-sm text-zinc-400">{PROFILE.role}</span>
          </div>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200/80 bg-white/95 px-5 sm:px-6 py-3.5 backdrop-blur-sm">
        <div className="min-w-0">
          <p className="font-display text-sm font-bold tracking-tight text-zinc-950 truncate">
            {PROFILE.fullName}
          </p>
          <p className="text-xs text-zinc-500 truncate">
            {PROFILE.role} · Sahiwal, Pakistan
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {showVideo && (
            <>
              <button
                type="button"
                aria-label={isPlaying ? 'Pause profile video' : 'Play profile video'}
                onClick={() => setIsPlaying((prev) => !prev)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-white cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </button>
              <button
                type="button"
                aria-label={isMuted ? 'Unmute profile video' : 'Mute profile video'}
                onClick={() => setIsMuted((prev) => !prev)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-white cursor-pointer"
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
              aria-label="Profile media mode"
              className="inline-flex items-center gap-0.5 rounded-lg bg-zinc-100 p-0.5"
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
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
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
                    ? 'bg-white text-zinc-950 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                Photo
              </button>
            </div>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
