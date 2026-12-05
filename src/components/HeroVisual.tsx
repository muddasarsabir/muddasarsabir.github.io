import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

interface StageSpec {
  id: 'data' | 'train' | 'serve';
  label: string;
  heading: string;
  description: string;
  stack: string;
  throughput: string;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PIPELINE_STAGES: StageSpec[] = [
  {
    id: 'data',
    label: '01. Ingest',
    heading: 'Point-in-time feature pipelines',
    description:
      'Deterministic data preprocessing, augmentation slices, and schema validation before any gradient step runs.',
    stack: 'Python · SQL · OpenCV · Pandas',
    throughput: 'Zero training-serving skew',
  },
  {
    id: 'train',
    label: '02. Train',
    heading: 'Reproducible model training',
    description:
      'Custom PyTorch and Hugging Face training loops benchmarked across accuracy, calibration, and slice latency.',
    stack: 'PyTorch · TensorFlow · MLflow',
    throughput: 'Versioned weights & metrics',
  },
  {
    id: 'serve',
    label: '03. Serve',
    heading: 'Containerized inference APIs',
    description:
      'ONNX-optimized APIs orchestrated on Kubernetes with continuous population drift monitoring and safe rollbacks.',
    stack: 'Docker · Kubernetes · FastAPI',
    throughput: 'Sub-40 ms inference targets',
  },
];

export function HeroVisual() {
  const [activeStage, setActiveStage] = useState<'data' | 'train' | 'serve'>('train');
  const current =
    PIPELINE_STAGES.find((stage) => stage.id === activeStage) ?? PIPELINE_STAGES[1];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, delay: 0.06, ease: EASE_OUT_EXPO }}
      className="flex h-full flex-col justify-between rounded-[22px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-6 sm:p-8 text-zinc-950 dark:text-white shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] dark:shadow-none"
    >
      <div className="flex items-center justify-between gap-3 border-b border-zinc-200/75 dark:border-white/[0.08] pb-4">
        <span className="text-xs font-semibold tracking-wide text-zinc-600 dark:text-zinc-400 whitespace-nowrap">
          ML Systems Architecture
        </span>
      </div>

      {/* Bespoke geometric neural & pipeline SVG illustration */}
      <div className="relative my-6 flex-1 min-h-[220px] flex items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 dark:border-zinc-800/90 bg-zinc-50 dark:bg-zinc-950 p-4">
        <svg
          viewBox="0 0 440 240"
          role="img"
          aria-label="Interactive ML engineering pipeline schematic"
          className="h-full w-full max-h-[240px]"
        >
          <defs>
            <pattern
              id="hero-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                className="stroke-zinc-200 dark:stroke-zinc-800"
                strokeWidth="0.7"
              />
            </pattern>
          </defs>

          <rect width="440" height="240" fill="url(#hero-grid)" rx="8" />

          {/* Connecting edges between layers */}
          <g className="stroke-zinc-300 dark:stroke-zinc-700" strokeWidth="1.2" fill="none">
            <path d="M 88 72 C 145 72, 145 64, 200 64" />
            <path d="M 88 120 C 145 120, 145 120, 200 120" />
            <path d="M 88 168 C 145 168, 145 176, 200 176" />
            <path d="M 88 72 C 145 72, 145 120, 200 120" opacity="0.45" />
            <path d="M 88 168 C 145 168, 145 120, 200 120" opacity="0.45" />

            <path d="M 240 64 C 295 64, 295 96, 352 96" />
            <path d="M 240 120 C 295 120, 295 96, 352 96" />
            <path d="M 240 120 C 295 120, 295 144, 352 144" />
            <path d="M 240 176 C 295 176, 295 144, 352 144" />
          </g>

          {/* Highlighted active flow with animated path drawing */}
          {activeStage === 'data' && (
            <g className="stroke-[#2563EB] dark:stroke-[#3B82F6]" strokeWidth="2.2" fill="none" strokeLinecap="round">
              <motion.path
                key="data-1"
                d="M 88 72 C 145 72, 145 64, 200 64"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              />
              <motion.path
                key="data-2"
                d="M 88 120 C 145 120, 145 120, 200 120"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.04, ease: EASE_OUT_EXPO }}
              />
              <motion.path
                key="data-3"
                d="M 88 168 C 145 168, 145 176, 200 176"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.08, ease: EASE_OUT_EXPO }}
              />
            </g>
          )}
          {activeStage === 'train' && (
            <g className="stroke-[#2563EB] dark:stroke-[#3B82F6]" strokeWidth="2.2" fill="none" strokeLinecap="round">
              <motion.path
                key="train-1"
                d="M 88 120 C 145 120, 145 120, 200 120"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              />
              <motion.path
                key="train-2"
                d="M 240 64 C 295 64, 295 96, 352 96"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.05, ease: EASE_OUT_EXPO }}
              />
              <motion.path
                key="train-3"
                d="M 240 176 C 295 176, 295 144, 352 144"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.1, ease: EASE_OUT_EXPO }}
              />
            </g>
          )}
          {activeStage === 'serve' && (
            <g className="stroke-[#2563EB] dark:stroke-[#3B82F6]" strokeWidth="2.2" fill="none" strokeLinecap="round">
              <motion.path
                key="serve-1"
                d="M 240 120 C 295 120, 295 96, 352 96"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              />
              <motion.path
                key="serve-2"
                d="M 240 120 C 295 120, 295 144, 352 144"
                initial={{ pathLength: 0, opacity: 0.4 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.35, delay: 0.06, ease: EASE_OUT_EXPO }}
              />
            </g>
          )}

          {/* Layer 1: Feature Input Nodes */}
          <g>
            {[72, 120, 168].map((cy, idx) => (
              <motion.g
                key={cy}
                animate={{ scale: activeStage === 'data' ? 1.05 : 1 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: `68px ${cy}px` }}
              >
                <rect
                  x="48"
                  y={cy - 16}
                  width="40"
                  height="32"
                  rx="6"
                  className={`transition-colors duration-200 ${
                    activeStage === 'data'
                      ? 'fill-[#2563EB] dark:fill-[#1E3A8A] stroke-[#1D4ED8] dark:stroke-[#3B82F6]'
                      : 'fill-white dark:fill-[#18181B] stroke-zinc-300 dark:stroke-zinc-700'
                  }`}
                  strokeWidth="1.5"
                />
                <text
                  x="68"
                  y={cy + 4}
                  textAnchor="middle"
                  className={
                    activeStage === 'data'
                      ? 'fill-white'
                      : 'fill-zinc-700 dark:fill-zinc-200'
                  }
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {`x${idx + 1}`}
                </text>
              </motion.g>
            ))}
          </g>

          {/* Layer 2: Model Core Nodes */}
          <g>
            {[64, 120, 176].map((cy, idx) => (
              <motion.g
                key={cy}
                animate={{ scale: activeStage === 'train' ? 1.06 : 1 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: `220px ${cy}px` }}
              >
                <circle
                  cx="220"
                  cy={cy}
                  r="20"
                  className={`transition-colors duration-200 ${
                    activeStage === 'train'
                      ? 'fill-[#2563EB] dark:fill-[#1E3A8A] stroke-[#1D4ED8] dark:stroke-[#3B82F6]'
                      : 'fill-white dark:fill-[#18181B] stroke-zinc-300 dark:stroke-zinc-600'
                  }`}
                  strokeWidth="1.5"
                />
                <text
                  x="220"
                  y={cy + 4}
                  textAnchor="middle"
                  className={
                    activeStage === 'train'
                      ? 'fill-white'
                      : 'fill-zinc-800 dark:fill-zinc-100'
                  }
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {`h${idx + 1}`}
                </text>
              </motion.g>
            ))}
          </g>

          {/* Layer 3: Production Inference Endpoints */}
          <g>
            {[96, 144].map((cy, idx) => (
              <motion.g
                key={cy}
                animate={{ scale: activeStage === 'serve' ? 1.05 : 1 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                style={{ transformOrigin: `376px ${cy}px` }}
              >
                <rect
                  x="352"
                  y={cy - 17}
                  width="48"
                  height="34"
                  rx="6"
                  className={`transition-colors duration-200 ${
                    activeStage === 'serve'
                      ? 'fill-[#2563EB] dark:fill-[#1E3A8A] stroke-[#1D4ED8] dark:stroke-[#3B82F6]'
                      : 'fill-white dark:fill-[#18181B] stroke-zinc-300 dark:stroke-zinc-700'
                  }`}
                  strokeWidth="1.5"
                />
                <text
                  x="376"
                  y={cy + 4}
                  textAnchor="middle"
                  className={
                    activeStage === 'serve'
                      ? 'fill-white'
                      : 'fill-zinc-800 dark:fill-zinc-100'
                  }
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {idx === 0 ? 'API' : 'MON'}
                </text>
              </motion.g>
            ))}
          </g>
        </svg>
      </div>

      {/* Interactive Pipeline Stage Selector */}
      <div className="space-y-4">
        <div
          role="tablist"
          aria-label="ML pipeline stages"
          className="grid grid-cols-3 gap-1.5 rounded-xl border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-100/90 dark:bg-zinc-900 p-1"
        >
          {PIPELINE_STAGES.map((stage) => {
            const selected = stage.id === activeStage;
            return (
              <motion.button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={selected}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveStage(stage.id)}
                className={`relative rounded-lg px-2.5 py-2 text-xs font-medium whitespace-nowrap truncate transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] ${
                  selected
                    ? 'text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="pipeline-stage-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-lg bg-zinc-900 dark:bg-[#2563EB] shadow-2xs"
                  />
                )}
                <span className="relative z-10">{stage.label}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
            className="space-y-1.5"
          >
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
              <h2 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                {current.heading}
              </h2>
              <span className="font-mono-tabular text-xs font-medium text-[#2563EB] dark:text-blue-400 whitespace-nowrap shrink-0">
                {current.throughput}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {current.description}
            </p>
            <p className="pt-1 font-mono-tabular text-xs text-zinc-500">
              {current.stack}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
