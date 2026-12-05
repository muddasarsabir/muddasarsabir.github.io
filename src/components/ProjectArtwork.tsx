import { motion } from 'motion/react';
import type { ProjectArtworkKind } from '../types/portfolio';

interface ProjectArtworkProps {
  kind: ProjectArtworkKind;
  title: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProjectArtwork({
  kind,
  title,
  compact = false,
}: ProjectArtworkProps & { compact?: boolean }) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl bg-[#F4F4F5] dark:bg-[#0B0B0D] border border-zinc-200/80 dark:border-white/[0.08] ${
        compact ? 'h-[210px] sm:h-[220px]' : 'aspect-[16/9]'
      }`}
    >
      {kind === 'vision' && (
        <svg
          viewBox="0 0 640 360"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={`${title} computer vision bounding geometry`}
          className="h-full w-full"
        >
          <rect width="640" height="360" className="fill-[#FAFAFA] dark:fill-[#09090B]" />
          <g className="stroke-zinc-200 dark:stroke-[#18181B]" strokeWidth="1">
            {[60, 120, 180, 240, 300].map((y) => (
              <line key={y} x1="0" y1={y} x2="640" y2={y} />
            ))}
            {[106, 212, 320, 428, 534].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="360" />
            ))}
          </g>
          <rect
            x="92"
            y="78"
            width="210"
            height="196"
            rx="8"
            className="fill-white dark:fill-[#18181B] stroke-[#2563EB]"
            strokeWidth="2"
          />
          <motion.path
            d="M 92 98 L 92 78 L 112 78 M 282 78 L 302 78 L 302 98 M 92 254 L 92 274 L 112 274 M 282 274 L 302 274 L 302 254"
            fill="none"
            className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          />
          <motion.circle
            cx="197"
            cy="176"
            r="46"
            fill="none"
            className="stroke-zinc-300 dark:stroke-zinc-700"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '197px 176px' }}
          />
          <motion.circle
            cx="197"
            cy="176"
            r="14"
            className="fill-blue-500/20 dark:fill-[#2563EB]/35 stroke-[#2563EB] dark:stroke-[#60A5FA]"
            strokeWidth="1.5"
            animate={{ scale: [1, 1.18, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '197px 176px' }}
          />

          <rect
            x="356"
            y="108"
            width="192"
            height="140"
            rx="8"
            className="fill-blue-50/70 dark:fill-[#111827] stroke-[#3B82F6]"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
          <text
            x="104"
            y="66"
            className="fill-[#2563EB] dark:fill-[#93C5FD]"
            fontSize="13"
            fontFamily="JetBrains Mono, monospace"
          >
            roi_01 · conf 0.964
          </text>
          <text
            x="368"
            y="96"
            className="fill-zinc-500 dark:fill-zinc-400"
            fontSize="13"
            fontFamily="JetBrains Mono, monospace"
          >
            onnx_fp16 · 38ms
          </text>
        </svg>
      )}

      {kind === 'nlp' && (
        <svg
          viewBox="0 0 640 360"
          role="img"
          aria-label={`${title} transformer attention and retrieval diagram`}
          className="h-full w-full"
        >
          <rect width="640" height="360" className="fill-[#FAFAFA] dark:fill-[#09090B]" />
          <g fill="none" className="stroke-zinc-200 dark:stroke-zinc-800" strokeWidth="1.2">
            <rect x="64" y="64" width="160" height="232" rx="10" className="fill-white dark:fill-[#18181B]" />
            <rect x="272" y="64" width="136" height="232" rx="10" className="fill-white dark:fill-[#18181B]" />
            <rect x="456" y="64" width="120" height="232" rx="10" className="fill-white dark:fill-[#18181B]" />
          </g>
          {[104, 148, 192, 236].map((y, idx) => (
            <g key={y}>
              <rect
                x="84"
                y={y}
                width="120"
                height="22"
                rx="4"
                className="fill-zinc-100 dark:fill-zinc-800"
              />
              <motion.rect
                x="84"
                y={y}
                width={idx === 1 ? 98 : 68}
                height="22"
                rx="4"
                className={idx === 1 ? 'fill-[#2563EB]' : 'fill-zinc-300 dark:fill-zinc-600'}
                initial={{ scaleX: 0.4, opacity: 0.5 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: `84px ${y + 11}px` }}
              />
              <motion.path
                d={`M 224 ${y + 11} C 248 ${y + 11}, 248 160, 272 160`}
                className={
                  idx === 1
                    ? 'stroke-[#2563EB] dark:stroke-[#60A5FA]'
                    : 'stroke-zinc-300 dark:stroke-zinc-700'
                }
                strokeWidth={idx === 1 ? '2.2' : '1.2'}
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.1 + idx * 0.05, ease: EASE_OUT_EXPO }}
              />
            </g>
          ))}
          <motion.rect
            x="292"
            y="132"
            width="96"
            height="56"
            rx="8"
            className="fill-[#2563EB] dark:fill-[#1E3A8A] stroke-[#1D4ED8] dark:stroke-[#3B82F6]"
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '340px 160px' }}
          />
          <text
            x="340"
            y="165"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13"
            fontFamily="JetBrains Mono, monospace"
          >
            RERANK
          </text>
          <motion.path
            d="M 408 160 L 456 160"
            className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
            strokeWidth="2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.25, ease: EASE_OUT_EXPO }}
          />
          <rect x="476" y="112" width="80" height="12" rx="3" className="fill-[#2563EB] dark:fill-[#60A5FA]" />
          <rect x="476" y="138" width="66" height="10" rx="3" className="fill-zinc-400 dark:fill-zinc-600" />
          <rect x="476" y="160" width="72" height="10" rx="3" className="fill-zinc-400 dark:fill-zinc-600" />
          <rect x="476" y="182" width="52" height="10" rx="3" className="fill-zinc-300 dark:fill-zinc-700" />
        </svg>
      )}

      {kind === 'timeseries' && (
        <svg
          viewBox="0 0 640 360"
          role="img"
          aria-label={`${title} multi-horizon forecast chart`}
          className="h-full w-full"
        >
          <rect width="640" height="360" className="fill-[#FAFAFA] dark:fill-[#09090B]" />
          {[90, 150, 210, 270].map((y) => (
            <line
              key={y}
              x1="48"
              y1={y}
              x2="592"
              y2={y}
              className="stroke-zinc-200 dark:stroke-[#18181B]"
              strokeWidth="1.2"
            />
          ))}
          <line
            x1="416"
            y1="48"
            x2="416"
            y2="300"
            className="stroke-zinc-300 dark:stroke-zinc-700"
            strokeDasharray="5 5"
          />
          <motion.path
            d="M 416 172 L 592 104 L 592 192 Z"
            fill="#2563EB"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.16 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />
          <motion.path
            d="M 56 236 L 116 210 L 176 226 L 236 168 L 296 190 L 356 144 L 416 172"
            fill="none"
            className="stroke-zinc-800 dark:stroke-zinc-200"
            strokeWidth="2.5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          />
          <motion.path
            d="M 416 172 L 476 154 L 536 140 L 592 148"
            fill="none"
            className="stroke-[#2563EB] dark:stroke-[#60A5FA]"
            strokeWidth="2.5"
            strokeDasharray="6 4"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.45, delay: 0.25, ease: EASE_OUT_EXPO }}
          />
          <motion.circle
            cx="416"
            cy="172"
            r="5"
            fill="#2563EB"
            animate={{ scale: [1, 1.45, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '416px 172px' }}
          />
          <text
            x="430"
            y="72"
            className="fill-[#2563EB] dark:fill-[#93C5FD]"
            fontSize="12"
            fontFamily="JetBrains Mono, monospace"
          >
            12-week forecast horizon
          </text>
        </svg>
      )}

      {kind === 'fraud' && (
        <svg
          viewBox="0 0 640 360"
          role="img"
          aria-label={`${title} anomaly scoring graph`}
          className="h-full w-full"
        >
          <rect width="640" height="360" className="fill-[#FAFAFA] dark:fill-[#09090B]" />
          <g className="stroke-zinc-300 dark:stroke-zinc-800" strokeWidth="1.5">
            <line x1="150" y1="120" x2="310" y2="180" />
            <line x1="150" y1="240" x2="310" y2="180" />
            <line x1="310" y1="180" x2="470" y2="110" />
            <line x1="310" y1="180" x2="490" y2="245" />
            <motion.line
              x1="470"
              y1="110"
              x2="490"
              y2="245"
              stroke="#2563EB"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            />
          </g>
          <circle cx="150" cy="120" r="22" className="fill-white dark:fill-[#18181B] stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="2" />
          <circle cx="150" cy="240" r="22" className="fill-white dark:fill-[#18181B] stroke-zinc-400 dark:stroke-zinc-600" strokeWidth="2" />
          <motion.circle
            cx="310"
            cy="180"
            r="30"
            className="fill-[#2563EB] dark:fill-[#1E3A8A] stroke-[#1D4ED8] dark:stroke-[#3B82F6]"
            strokeWidth="2"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '310px 180px' }}
          />
          <circle cx="470" cy="110" r="24" className="fill-white dark:fill-[#18181B] stroke-[#2563EB] dark:stroke-[#60A5FA]" strokeWidth="2" />
          <circle cx="490" cy="245" r="24" className="fill-white dark:fill-[#18181B] stroke-[#2563EB] dark:stroke-[#60A5FA]" strokeWidth="2" />
          <text
            x="310"
            y="184"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            &lt;25ms
          </text>
        </svg>
      )}

      {kind === 'generative' && (
        <svg
          viewBox="0 0 640 360"
          role="img"
          aria-label={`${title} generative synthesis latent grid`}
          className="h-full w-full"
        >
          <rect width="640" height="360" className="fill-[#FAFAFA] dark:fill-[#09090B]" />
          {[0, 1, 2, 3].map((row) =>
            [0, 1, 2, 3, 4, 5].map((col) => {
              const active =
                (row === 1 && col >= 2 && col <= 4) ||
                (row === 2 && col >= 1 && col <= 3);
              return (
                <motion.rect
                  key={`${row}-${col}`}
                  x={108 + col * 72}
                  y={64 + row * 60}
                  width="56"
                  height="44"
                  rx="6"
                  className={
                    active
                      ? 'fill-blue-100 dark:fill-[#1E3A8A] stroke-[#2563EB] dark:stroke-[#3B82F6]'
                      : 'fill-white dark:fill-[#18181B] stroke-zinc-200 dark:stroke-zinc-800'
                  }
                  strokeWidth="1.5"
                  animate={
                    active
                      ? { opacity: [0.78, 1, 0.78] }
                      : undefined
                  }
                  transition={
                    active
                      ? {
                          duration: 2.4,
                          delay: (row + col) * 0.16,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                      : undefined
                  }
                />
              );
            }),
          )}
        </svg>
      )}
    </div>
  );
}
