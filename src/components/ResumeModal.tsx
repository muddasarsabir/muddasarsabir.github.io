import { useEffect, useState } from 'react';
import { Check, Copy, Download, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { EDUCATION, PROFILE, SERVICES, SKILL_GROUPS } from '../data/portfolioData';
import { buildResumePlainText } from '../utils/portfolioLogic';
import { PortraitFrame } from './PortraitFrame';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(buildResumePlainText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([buildResumePlainText()], {
      type: 'text/plain;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Muhammad-Muddasar-Sabir-Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 dark:bg-black/80 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[24px] border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#17171A] p-6 sm:p-8 text-zinc-900 dark:text-zinc-100 shadow-2xl"
          >
            <div className="flex flex-col gap-5 border-b border-zinc-200/80 dark:border-white/[0.08] pb-6 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <PortraitFrame
                  variant="avatar"
                  className="h-36 w-36 sm:h-44 sm:w-40 rounded-2xl border-zinc-200 dark:border-white/15 shadow-lg"
                />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
                    Curriculum Vitae
                  </p>
                  <h2
                    id="resume-modal-title"
                    className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl"
                  >
                    {PROFILE.fullName}
                  </h2>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                    {PROFILE.role} · {PROFILE.location}
                  </p>
                  <p className="mt-1 font-mono-tabular text-xs text-zinc-500 dark:text-zinc-400">
                    {PROFILE.email} · {PROFILE.phone}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyText}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] px-3 py-2 text-xs font-semibold text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-950 dark:hover:text-white whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Text
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleDownloadTxt}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#2563EB] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] whitespace-nowrap cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      aria-label="Print resume"
                      className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
                    >
                      <Printer className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close resume modal"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/10 hover:text-zinc-950 dark:hover:text-white shrink-0 self-end sm:self-start cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6 text-sm text-zinc-600 dark:text-zinc-300">
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                  Profile Summary
                </h3>
                <p className="mt-2 leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {PROFILE.lead}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                  Core Engineering Capabilities
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {SERVICES.map((service) => (
                    <div
                      key={service.index}
                      className="rounded-2xl border border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50/70 dark:bg-white/[0.03] p-4"
                    >
                      <p className="font-semibold text-zinc-950 dark:text-white">
                        {service.index}. {service.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {service.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                  Technical Stack
                </h3>
                <div className="mt-3 space-y-3">
                  {SKILL_GROUPS.map((group) => (
                    <div key={group.id}>
                      <span className="font-semibold text-zinc-950 dark:text-white">
                        {group.title}:{' '}
                      </span>
                      <span className="text-zinc-600 dark:text-zinc-400">
                        {group.items.map((item) => item.name).join(' · ')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-zinc-500 dark:text-zinc-400">
                  Education
                </h3>
                <div className="mt-2">
                  <p className="font-semibold text-zinc-950 dark:text-white">
                    {EDUCATION[0].level}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {EDUCATION[0].institution} · {EDUCATION[0].location}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-end border-t border-zinc-200/80 dark:border-white/[0.08] pt-5">
                <img
                  src={PROFILE.logoUrl}
                  alt={`${PROFILE.shortName} signature`}
                  className="h-7 w-auto object-contain opacity-90 dark:brightness-0 dark:invert"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
