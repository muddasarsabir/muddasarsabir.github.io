import { useState } from 'react';
import {
  ArrowLeft,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';
import type {
  ContactFormErrors,
  ContactFormValues,
  SubmittedMessage,
} from '../types/portfolio';
import {
  hasValidationErrors,
  validateContactForm,
} from '../utils/portfolioLogic';

interface ContactViewProps {
  onBackHome: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ContactView({ onBackHome }: ContactViewProps) {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedHistory, setSubmittedHistory] = useState<SubmittedMessage[]>([]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formValues);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const entry: SubmittedMessage = {
      id: `msg-${Date.now()}`,
      name: formValues.name.trim(),
      email: formValues.email.trim(),
      subject: formValues.subject.trim() || 'Project Inquiry',
      message: formValues.message.trim(),
      submittedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setSubmittedHistory((prev) => [entry, ...prev]);
    setErrors({});
    setFormValues({ name: '', email: '', subject: '', message: '' });
  };

  const latestSubmission = submittedHistory[0] ?? null;

  return (
    <section
      id="contact"
      aria-label="Contact and direct inquiry"
      className="mx-auto w-full max-w-[1160px] px-6 py-10 sm:py-14 text-zinc-900 dark:text-white"
    >
      <motion.button
        type="button"
        initial={{ opacity: 0, x: -6 }}
        animate={{ opacity: 1, x: 0 }}
        whileHover={{ x: -2 }}
        transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 transition-colors hover:text-zinc-950 dark:hover:text-white cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Overview
      </motion.button>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left column: Direct Details & Socials with large background portrait */}
        <motion.div
          data-silk-anchor
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
          className="relative overflow-hidden lg:col-span-5 rounded-[24px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#131316] p-6 sm:p-7 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] dark:shadow-none"
        >
          {/* Large Background Portrait Layer with Dual-Theme Scrims */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(37,99,235,0.08),transparent_62%)] dark:bg-[radial-gradient(circle_at_72%_28%,rgba(255,255,255,0.12),transparent_62%)]" />
            <motion.img
              src={PROFILE.contactPortraitUrl}
              alt={`${PROFILE.fullName} background portrait`}
              referrerPolicy="no-referrer"
              initial={{ scale: 1.05 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="h-full w-full object-cover object-[65%_12%] opacity-42 dark:opacity-50 contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-white/70 to-white/95 dark:from-[#131316]/20 dark:via-[#131316]/65 dark:to-[#131316]" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/88 via-white/45 to-transparent dark:from-[#131316]/85 dark:via-[#131316]/40 dark:to-transparent" />
          </div>

          <div className="relative z-10 space-y-6">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
                  Contact &amp; Collaboration
                </p>
                <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-3xl text-balance">
                  Start a Conversation
                </h1>
              </div>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                Citizen of Pakistan and Software Engineer graduated from{' '}
                <a
                  href={PROFILE.universityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-zinc-950 dark:text-zinc-100 underline decoration-zinc-400 dark:decoration-zinc-600 underline-offset-4 hover:decoration-[#2563EB]"
                >
                  CUI Sahiwal
                </a>
                . Reach out for ML engineering roles, freelance consulting, or open-source collaboration.
              </p>
            </div>

            <div className="space-y-3 text-sm">
              <motion.a
                whileHover={{ x: 3 }}
                transition={{ duration: 0.14 }}
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 text-zinc-800 dark:text-zinc-200 transition-colors hover:text-[#2563EB] dark:hover:text-white"
              >
                <Mail className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                <span>{PROFILE.email}</span>
              </motion.a>
              <motion.a
                whileHover={{ x: 3 }}
                transition={{ duration: 0.14 }}
                href={`tel:${PROFILE.phoneRaw}`}
                className="flex items-center gap-3 text-zinc-800 dark:text-zinc-200 transition-colors hover:text-[#2563EB] dark:hover:text-white"
              >
                <Phone className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                <span className="font-mono-tabular">{PROFILE.phone}</span>
              </motion.a>
              <motion.a
                whileHover={{ x: 3 }}
                transition={{ duration: 0.14 }}
                href={PROFILE.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-zinc-800 dark:text-zinc-200 transition-colors hover:text-[#2563EB] dark:hover:text-white"
              >
                <MapPin className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                <span>{PROFILE.location}</span>
              </motion.a>
            </div>

            {/* Social Links */}
            <div className="border-t border-zinc-200/80 dark:border-white/[0.08] pt-5">
              <h2 className="text-xs font-semibold tracking-wide text-zinc-600 dark:text-zinc-400">
                Profiles &amp; Messaging
              </h2>
              <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {PROFILE.socials.map((social) => (
                  <motion.a
                    key={social.name}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.96 }}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-800 dark:text-zinc-200 transition-colors hover:text-[#2563EB] dark:hover:text-white"
                  >
                    <span>{social.name}</span>
                    <ExternalLink className="h-3 w-3 text-zinc-500" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right column: Validated Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.05, ease: EASE_OUT_EXPO }}
          className="lg:col-span-7"
        >
          <div
            data-silk-anchor
            className="h-full rounded-[24px] border border-zinc-200/80 dark:border-white/[0.08] bg-white dark:bg-[#19191E] p-6 sm:p-8 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.05)] dark:shadow-none"
          >
            <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white">
              Send a Direct Inquiry
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Share project scope, timeline, or engineering questions below.
            </p>

            <AnimatePresence>
              {latestSubmission && (
                <motion.div
                  key={latestSubmission.id}
                  role="status"
                  initial={{ opacity: 0, y: -6, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="mt-5 rounded-xl border border-emerald-200 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-950/40 p-4"
                >
                  <p className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                    Inquiry recorded for {latestSubmission.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-emerald-900/80 dark:text-zinc-300">
                    Your note regarding &ldquo;{latestSubmission.subject}&rdquo; was logged at{' '}
                    {latestSubmission.submittedAt}. You can also launch your mail client directly if preferred.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        latestSubmission.subject,
                      )}&body=${encodeURIComponent(
                        `From: ${latestSubmission.name} (${latestSubmission.email})\n\n${latestSubmission.message}`,
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 dark:bg-white px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-[#2563EB] dark:hover:bg-[#2563EB] hover:text-white"
                    >
                      Open in Mail App
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formValues.name}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#111115] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#2563EB] focus:bg-white dark:focus:bg-[#111115] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formValues.email}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#111115] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#2563EB] focus:bg-white dark:focus:bg-[#111115] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formValues.subject}
                  onChange={(e) =>
                    setFormValues((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="ML pipeline architecture, freelance build, or advisory"
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#111115] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#2563EB] focus:bg-white dark:focus:bg-[#111115] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formValues.message}
                  onChange={(e) => {
                    setFormValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Share context on your goals, technical stack, or timeline..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-50 dark:bg-[#111115] px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-[#2563EB] focus:bg-white dark:focus:bg-[#111115] focus:outline-none transition-colors"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                  Responds via email or WhatsApp
                </span>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1D4ED8] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  <span>Send Message</span>
                  <Send className="h-4 w-4" />
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
