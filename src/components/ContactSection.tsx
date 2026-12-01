import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check, Copy, Mail, MapPin, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { EASE_OUT_EXPO, Reveal } from './MotionPrimitives';

interface FormState {
  name: string;
  email: string;
  projectType: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  projectType: '',
  message: '',
};

const PROJECT_TYPES = [
  'Full Stack Web Application',
  'Backend & API Development',
  'Java & Software Engineering',
  'AI & Machine Learning Project',
  'Internship / Full-Time Opportunity',
  'General Inquiry',
];

const FIELD_CLASS =
  'w-full rounded-[4px] border border-[#1B1E23]/12 bg-white/85 px-3.5 py-2.5 text-[13px] text-[#1B1E23] placeholder:text-[#868E9B] transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#1B1E23]/25 focus:border-[#2557D6] focus:bg-white focus:shadow-[0_0_0_3px_rgba(37,87,214,0.12)] focus:outline-none dark:border-white/12 dark:bg-[#1E2229] dark:text-[#F2F4F7] dark:placeholder:text-[#7C838F] dark:hover:border-white/25 dark:focus:border-[#5B87FF] dark:focus:shadow-[0_0_0_3px_rgba(91,135,255,0.14)]';

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [visualError, setVisualError] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and project message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      projectType: form.projectType || 'General Inquiry',
      message: trimmedMessage,
    });
    setForm(INITIAL_FORM);
  };

  const buildMailtoHref = (entry: FormState) => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${entry.projectType} — ${entry.name}`
    );
    const body = encodeURIComponent(
      `Hi Nirmal,\n\nName: ${entry.name}\nEmail: ${entry.email}\nProject Type: ${entry.projectType}\n\n${entry.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#ECEEEF] py-14 transition-colors duration-200 sm:py-16 dark:bg-[#15181C]"
    >
      {/* Subtle geometric corner linework echoing reference */}
      <svg
        className="pointer-events-none absolute -bottom-10 -left-16 h-64 w-64 text-[#1B1E23]/6 dark:text-white/6"
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="1" />
        <circle cx="120" cy="120" r="64" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-7">
          {/* Column 1: Heading, Invitation, Contact Info */}
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-[20px] leading-[1.25] font-bold tracking-[0.02em] text-[#1B1E23] uppercase text-balance sm:text-[22px] dark:text-[#F2F4F7]">
              LET&apos;S CREATE SOMETHING EXTRAORDINARY.
            </h2>

            <p className="mt-3 max-w-[300px] text-[13px] leading-[1.6] text-[#5C626D] dark:text-[#9CA3AF]">
              Have a project, technical challenge, or opportunity in mind? I&apos;d love to hear from you.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-2.5 text-[13px] text-[#2D3139] dark:text-[#E5E7EB]">
                <Mail className="h-4 w-4 shrink-0 text-[#6B7280] dark:text-[#9CA3AF]" aria-hidden="true" />
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="truncate transition-colors hover:text-[#2557D6] dark:hover:text-[#5B87FF]"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title="Copy email address"
                  className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[4px] text-[#6B7280] transition-all duration-150 hover:scale-105 hover:bg-[#1B1E23]/6 hover:text-[#1B1E23] active:scale-95 dark:text-[#9CA3AF] dark:hover:bg-white/8 dark:hover:text-white"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#2557D6] dark:text-[#5B87FF]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2.5 text-[13px] text-[#2D3139] dark:text-[#E5E7EB]">
                <MapPin className="h-4 w-4 shrink-0 text-[#6B7280] dark:text-[#9CA3AF]" aria-hidden="true" />
                <span>{PROFILE.locationFull}</span>
              </div>
            </div>
          </Reveal>

          {/* Column 2: Functional Contact Form */}
          <Reveal delay={0.07} className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="contact-submitted"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  role="status"
                  className="rounded-[6px] border border-[#1B1E23]/12 bg-white p-6 dark:border-white/12 dark:bg-[#1E2229]"
                >
                  <div className="flex items-center gap-2.5 text-[#2557D6] dark:text-[#5B87FF]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                    <h3 className="font-display text-[14px] font-bold tracking-[0.06em] uppercase">
                      Message Ready
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#5C626D] dark:text-[#9CA3AF]">
                    Thank you, <strong className="text-[#1B1E23] dark:text-[#F2F4F7]">{submitted.name}</strong>. Your inquiry regarding{' '}
                    <span className="font-medium text-[#1B1E23] dark:text-[#F2F4F7]">
                      {submitted.projectType}
                    </span>{' '}
                    has been recorded. Open your mail app below to deliver it directly to Nirmal&apos;s inbox.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref(submitted)}
                      className="group inline-flex items-center gap-2 rounded-[4px] bg-[#2557D6] px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3]"
                    >
                      <span>OPEN IN EMAIL APP</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#1B1E23]/15 px-3.5 py-2.5 text-[11px] font-semibold tracking-[0.1em] text-[#4B515C] uppercase transition-colors hover:border-[#1B1E23]/40 dark:border-white/15 dark:text-[#D1D5DB]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>SEND ANOTHER</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-3"
                >
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="sr-only">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Your Name"
                        className={FIELD_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="sr-only">
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="Your Email"
                        className={FIELD_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-project-type" className="sr-only">
                      Project Type
                    </label>
                    <select
                      id="contact-project-type"
                      value={form.projectType}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, projectType: e.target.value }))
                      }
                      className={FIELD_CLASS}
                    >
                      <option value="">Project Type</option>
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      Tell me about your project
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Tell me about your project"
                      className={`${FIELD_CLASS} resize-none`}
                    />
                  </div>

                  <AnimatePresence>
                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        role="alert"
                        className="text-[12px] font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
                      >
                        {error}
                      </motion.p>
                    )}
                  </AnimatePresence>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-[4px] bg-[#2557D6] px-6 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-white uppercase shadow-[0_6px_16px_-6px_rgba(37,87,214,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3] hover:shadow-[0_10px_22px_-6px_rgba(37,87,214,0.52)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2557D6] dark:bg-[#3B6AF0] dark:hover:bg-[#2557D6]"
                    >
                      <span>SEND MESSAGE</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>

          {/* Column 3: Minimal Monochrome 3D Visual Card & Availability Bar */}
          <Reveal delay={0.14} className="lg:col-span-3">
            <div className="group overflow-hidden rounded-[8px] border border-[#1B1E23]/10 bg-[#F4F5F7] transition-[border-color,box-shadow] duration-200 hover:border-[#2557D6]/35 hover:shadow-[0_10px_24px_-12px_rgba(27,30,35,0.14)] dark:border-white/10 dark:bg-[#1E2229] dark:hover:border-[#5B87FF]/40">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8EAEE] dark:bg-[#262B34]">
                {!visualError ? (
                  <img
                    src={PROFILE.contactVisual}
                    alt="Minimalist 3D modular geometric architectural blocks"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    onError={() => setVisualError(true)}
                    className="h-full w-full object-cover grayscale-[0.82] contrast-[1.03] brightness-[1.02] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#E4E7EC] dark:bg-[#262B34]">
                    <span className="font-display text-xs font-semibold tracking-[0.18em] text-[#6B7280] uppercase">
                      SYSTEM ARCHITECTURE
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t border-[#1B1E23]/8 px-4 py-3.5 text-center dark:border-white/8">
                <p className="font-display text-[10px] leading-[1.45] font-semibold tracking-[0.12em] text-[#4B515C] uppercase dark:text-[#B4BCC8]">
                  AVAILABLE FOR INTERNSHIPS &amp; FULL-TIME OPPORTUNITIES
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
