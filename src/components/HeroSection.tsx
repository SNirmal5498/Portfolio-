import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CircleArrowRight, Github, Linkedin, Mail, Plus, Target } from 'lucide-react';
import { PROFILE, type PageKey } from '../data/portfolioData';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface HeroSectionProps {
  onNavigate: (page: PageKey) => void;
  onContactClick: () => void;
}

function LeetCodeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

const DEVELOPER_SNAPSHOT_ROWS = [
  { label: 'Primary Language', value: 'Java' },
  { label: 'Interests', value: 'AI' },
  { label: 'Focus', value: 'Full Stack' },
] as const;

export function HeroSection({ onNavigate, onContactClick }: HeroSectionProps) {
  const [portraitError, setPortraitError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#1B1E23]/6 bg-[#EAECEF] transition-colors duration-200 dark:border-white/8 dark:bg-[#15181C]"
    >
      {/* Subtle architectural / futuristic background graphics */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {/* Left delicate geometric vertical rail line */}
        <svg
          className="absolute top-0 left-5 hidden h-full w-16 text-[#1B1E23]/10 2xl:block dark:text-white/10"
          viewBox="0 0 64 600"
          fill="none"
          preserveAspectRatio="none"
        >
          <path d="M32 30V150L44 166V415L32 431V570" stroke="currentColor" strokeWidth="1" />
          <circle cx="32" cy="150" r="2.5" fill="currentColor" />
          <circle cx="32" cy="431" r="2.5" fill="currentColor" />
        </svg>

        {/* Center subtle AI neural wireframe behind left edge of portrait */}
        <svg
          className="absolute top-1/2 left-[46%] hidden h-[480px] w-[360px] -translate-y-1/2 text-[#1B1E23]/10 lg:block dark:text-white/10"
          viewBox="0 0 360 480"
          fill="none"
        >
          <g opacity="0.5" stroke="currentColor" strokeWidth="1">
            <circle cx="115" cy="180" r="44" fill="currentColor" fillOpacity="0.05" />
            <circle cx="115" cy="180" r="27" strokeDasharray="2 3" />
            <circle cx="131" cy="176" r="9" />
            <path d="M88 222C94 258 76 298 48 345V465" />
            <path d="M115 136V102L144 82H200" />
            <path d="M71 180H38L24 198V268" />
            <circle cx="144" cy="82" r="2.5" fill="#2557D6" />
            <circle cx="38" cy="180" r="2.5" fill="currentColor" />
          </g>
        </svg>
      </div>

      {/* Far-left vertical tagline */}
      <div
        className="pointer-events-none absolute top-1/2 left-3.5 z-10 hidden -translate-y-1/2 items-center xl:flex"
        aria-hidden="true"
      >
        <span className="writing-vertical font-display text-[10px] font-medium tracking-[0.26em] text-[#4B515C] dark:text-[#9CA3AF]">
          BUILDING TOMORROW, TODAY.
        </span>
      </div>

      {/* Far-right vertical social rail cleanly pinned to viewport edge */}
      <div className="absolute top-1/2 right-8 z-20 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex min-[1360px]:right-16">
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn Profile"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#2D3139] transition-colors duration-150 hover:text-[#2557D6] focus-visible:outline-2 focus-visible:outline-[#2557D6] dark:text-[#CBD2D9] dark:hover:text-[#5B87FF]"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub Profile"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#2D3139] transition-colors duration-150 hover:text-[#2557D6] focus-visible:outline-2 focus-visible:outline-[#2557D6] dark:text-[#CBD2D9] dark:hover:text-[#5B87FF]"
        >
          <Github className="h-4 w-4" />
        </a>
        <a
          href={PROFILE.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LeetCode Profile"
          title="LeetCode"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#2D3139] transition-colors duration-150 hover:text-[#2557D6] focus-visible:outline-2 focus-visible:outline-[#2557D6] dark:text-[#CBD2D9] dark:hover:text-[#5B87FF]"
        >
          <LeetCodeIcon className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Send Email to Nirmal S"
          className="flex h-8 w-8 items-center justify-center rounded-full text-[#2D3139] transition-colors duration-150 hover:text-[#2557D6] focus-visible:outline-2 focus-visible:outline-[#2557D6] dark:text-[#CBD2D9] dark:hover:text-[#5B87FF]"
        >
          <Mail className="h-4 w-4" />
        </a>
      </div>

      {/* Main 3-Zone Non-Overlapping Grid Container */}
      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 xl:px-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-4">
          {/* Zone 1 (Left 5 cols): Intro, NIRMAL S, Bio, CTAs, Availability */}
          <div className="pt-10 pb-6 lg:col-span-5 lg:pt-14 lg:pb-12">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.04, ease: EASE_OUT_EXPO }}
              className="text-[15px] font-medium text-[#5C626D] dark:text-[#9CA3AF]"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.1, ease: EASE_OUT_EXPO }}
              className="font-display mt-1.5 text-[clamp(2.85rem,5vw,4.25rem)] leading-[1.03] font-extrabold tracking-[-0.02em] text-[#1B1E23] dark:text-[#F2F4F7]"
            >
              <span>{PROFILE.firstName}</span>{' '}
              <span className="font-semibold text-[#2557D6] dark:text-[#5B87FF]">
                {PROFILE.lastName}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="mt-3 text-[11px] font-semibold tracking-[0.2em] text-[#4B515C] uppercase sm:text-[11.5px] dark:text-[#B4BCC8]"
            >
              {PROFILE.role}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.42, delay: 0.21, ease: EASE_OUT_EXPO }}
              className="mt-5 h-[2px] w-8 origin-left bg-[#2557D6] dark:bg-[#5B87FF]"
              aria-hidden="true"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.24, ease: EASE_OUT_EXPO }}
              className="font-display mt-5 text-[15.5px] font-semibold text-[#1B1E23] dark:text-[#F2F4F7]"
            >
              {PROFILE.tagline}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.29, ease: EASE_OUT_EXPO }}
              className="mt-2 max-w-[420px] text-[14px] leading-[1.65] text-[#5C626D] dark:text-[#9CA3AF]"
            >
              {PROFILE.bio}
            </motion.p>

            {/* Primary Cobalt Blue & Secondary Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.34, ease: EASE_OUT_EXPO }}
              className="mt-7 flex flex-wrap items-center gap-5"
            >
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-[4px] bg-[#2557D6] px-6 py-3 text-[11.5px] font-semibold tracking-[0.12em] text-white shadow-[0_8px_20px_-6px_rgba(37,87,214,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3] hover:shadow-[0_12px_24px_-6px_rgba(37,87,214,0.52)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2557D6] dark:bg-[#3B6AF0] dark:hover:bg-[#2557D6]"
              >
                <span>VIEW MY WORK</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex cursor-pointer items-center gap-2 whitespace-nowrap py-2 text-[11.5px] font-semibold tracking-[0.14em] text-[#2D3139] transition-colors duration-150 hover:text-[#2557D6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2557D6] dark:text-[#E5E7EB] dark:hover:text-[#5B87FF]"
              >
                <span>ABOUT ME</span>
                <CircleArrowRight
                  className="h-4 w-4 text-[#5C626D] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[#2557D6] dark:text-[#9CA3AF] dark:group-hover:text-[#5B87FF]"
                  aria-hidden="true"
                />
              </button>
            </motion.div>

            {/* Bottom-Left Availability & Verified Academic Proof Row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.44, delay: 0.39, ease: EASE_OUT_EXPO }}
              className="mt-9 pt-2"
            >
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#4B515C] uppercase dark:text-[#9CA3AF]">
                AVAILABLE FOR PROJECTS &amp; INTERNSHIPS
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-4">
                <div className="flex items-center -space-x-2" aria-label="Core disciplines">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#EAECEF] bg-[#1B1E23] font-display text-[10px] font-bold text-white dark:border-[#15181C] dark:bg-[#2B303A]">
                    FS
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#EAECEF] bg-[#959E8D] font-display text-[10px] font-bold text-white dark:border-[#15181C]">
                    JV
                  </span>
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#EAECEF] bg-[#2557D6] font-display text-[10px] font-bold text-white dark:border-[#15181C]">
                    AI
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('skills')}
                    aria-label="Explore all 18 technologies"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#EAECEF] bg-white text-[#1B1E23] transition-all duration-200 hover:scale-105 hover:border-[#2557D6] hover:text-[#2557D6] dark:border-[#15181C] dark:bg-[#22262E] dark:text-[#F2F4F7]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="max-w-[240px] leading-[1.4]">
                  <p className="text-[12px] font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                    Computer Science Student
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#5C626D] dark:text-[#9CA3AF]">
                    Developing Skills. Creating Possibilities.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Zone 2 (Center-Right 5 cols): Transparent Portrait Cutout Centered Over Muted Sage Circle */}
          <div className="relative flex items-end justify-center pt-4 lg:col-span-5 lg:pt-8">
            <div className="relative flex w-full max-w-[440px] items-end justify-center">
              {/* Outer thin architectural orbital ring & cobalt accent arc with slow continuous rotation */}
              <motion.svg
                animate={{ rotate: 360 }}
                transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute top-[6%] left-1/2 h-[370px] w-[370px] -translate-x-1/2 sm:h-[420px] sm:w-[420px]"
                viewBox="0 0 420 420"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="210"
                  cy="210"
                  r="198"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-[#1B1E23]/10 dark:text-white/10"
                />
                <path
                  d="M295 32C356 68 398 134 398 210"
                  stroke="#2557D6"
                  strokeWidth="1.25"
                  strokeOpacity="0.55"
                />
                <circle cx="380" cy="126" r="3.5" fill="#2557D6" />
                <circle cx="14" cy="210" r="3" fill="#2557D6" fillOpacity="0.7" />
              </motion.svg>

              {/* Signature Muted Sage-Olive Circular Disc directly behind transparent portrait */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
                className="pointer-events-none absolute top-[12%] left-1/2 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-[#9AA493] ring-[8px] ring-white/55 sm:h-[348px] sm:w-[348px] dark:bg-[#667060] dark:ring-white/10"
                aria-hidden="true"
              />

              {/* True Transparent Cutout Portrait anchored cleanly on bottom baseline */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16, ease: EASE_OUT_EXPO }}
                className="relative z-10 flex w-full justify-center"
              >
                {!portraitError ? (
                  <img
                    src={PROFILE.portrait}
                    alt="Portrait of Nirmal S, Full Stack Developer"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitError(true)}
                    className="block h-[410px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_12px_24px_rgba(27,30,35,0.08)] sm:h-[470px] lg:h-[505px]"
                  />
                ) : (
                  <div className="flex h-[440px] w-[320px] flex-col items-center justify-center rounded-t-full bg-[#DCE0DC] text-center dark:bg-[#22262E]">
                    <span className="font-display text-5xl font-bold text-[#2557D6]">NS</span>
                    <span className="mt-2 text-xs font-semibold tracking-[0.18em] text-[#5C626D] uppercase dark:text-[#9CA3AF]">
                      {PROFILE.fullName}
                    </span>
                  </div>
                )}
              </motion.div>
            </div>
          </div>

          {/* Zone 3 (Right 2 cols): My Goal, Availability & Developer Snapshot Cards */}
          <div className="pb-6 lg:col-span-2 lg:flex lg:self-start lg:justify-end lg:pt-12 lg:pb-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:flex lg:w-[190px] lg:flex-col lg:items-stretch lg:gap-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.18, ease: EASE_OUT_EXPO }}
                className="w-full rounded-[6px] border border-[#1B1E23]/12 bg-white/60 px-3.5 py-3 text-left shadow-[0_4px_14px_-8px_rgba(27,30,35,0.14)] transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#2557D6]/45 hover:bg-white/90 hover:shadow-[0_6px_18px_-8px_rgba(37,87,214,0.28)] dark:border-white/12 dark:bg-white/[0.03] dark:shadow-[0_4px_14px_-8px_rgba(0,0,0,0.45)] dark:hover:border-[#5B87FF]/50 dark:hover:bg-white/[0.06]"
              >
                <div className="flex items-center gap-1.5">
                  <Target
                    className="h-3 w-3 shrink-0 text-[#2557D6] dark:text-[#5B87FF]"
                    aria-hidden="true"
                  />
                  <p className="text-[9px] font-semibold tracking-[0.12em] text-[#1B1E23] uppercase dark:text-[#F2F4F7]">
                    MY GOAL
                  </p>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {['Learn', 'Build', 'Grow'].map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center rounded-full border border-[#2557D6]/20 bg-[#2557D6]/[0.06] px-2 py-0.5 text-[10px] font-semibold text-[#2557D6] dark:border-[#5B87FF]/25 dark:bg-[#5B87FF]/10 dark:text-[#7FA3FF]"
                    >
                      {label}
                    </span>
                  ))}
                </div>

                <p className="mt-2 text-[10.5px] leading-[1.4] text-[#4B515C] dark:text-[#9CA3AF]">
                  Become a skilled software engineer and build impactful products.
                </p>
              </motion.div>

              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.25, ease: EASE_OUT_EXPO }}
                onClick={(e) => {
                  e.preventDefault();
                  onContactClick();
                }}
                aria-label="Open to opportunities: Internships and full-time roles, Remote and On-site. Go to contact section."
                className="group block w-full cursor-pointer rounded-[6px] border border-[#1B1E23]/12 bg-white/60 px-3.5 py-3 text-left shadow-[0_4px_14px_-8px_rgba(27,30,35,0.14)] transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#2557D6]/45 hover:bg-white/90 hover:shadow-[0_6px_18px_-8px_rgba(37,87,214,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2557D6] dark:border-white/12 dark:bg-white/[0.03] dark:shadow-[0_4px_14px_-8px_rgba(0,0,0,0.45)] dark:hover:border-[#5B87FF]/50 dark:hover:bg-white/[0.06]"
              >
                <div className="flex items-center gap-1.5 whitespace-nowrap">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2557D6] dark:bg-[#5B87FF]"
                    aria-hidden="true"
                  />
                  <span className="text-[9px] font-semibold tracking-[0.12em] text-[#4B515C] uppercase dark:text-[#9CA3AF]">
                    OPEN TO OPPORTUNITIES
                  </span>
                </div>

                <p className="font-display mt-2 text-[12px] leading-[1.35] font-bold tracking-[0.04em] text-[#1B1E23] transition-colors duration-150 group-hover:text-[#2557D6] dark:text-[#F2F4F7] dark:group-hover:text-[#5B87FF]">
                  INTERNSHIPS &amp;
                  <br />
                  FULL-TIME ROLES
                </p>

                <p className="mt-1 text-[11px] font-medium text-[#5C626D] dark:text-[#9CA3AF]">
                  Remote · On-site
                </p>
              </motion.a>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.32, ease: EASE_OUT_EXPO }}
                className="w-full rounded-[6px] border border-[#1B1E23]/12 bg-white/60 px-3.5 py-3 text-left shadow-[0_4px_14px_-8px_rgba(27,30,35,0.14)] transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#2557D6]/45 hover:bg-white/90 hover:shadow-[0_6px_18px_-8px_rgba(37,87,214,0.28)] dark:border-white/12 dark:bg-white/[0.03] dark:shadow-[0_4px_14px_-8px_rgba(0,0,0,0.45)] dark:hover:border-[#5B87FF]/50 dark:hover:bg-white/[0.06]"
              >
                <p className="text-[9px] font-semibold tracking-[0.12em] text-[#4B515C] uppercase dark:text-[#9CA3AF]">
                  DEVELOPER SNAPSHOT
                </p>

                <dl className="mt-2.5 space-y-2">
                  {DEVELOPER_SNAPSHOT_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-2 border-b border-[#1B1E23]/6 pb-1.5 last:border-b-0 last:pb-0 dark:border-white/8"
                    >
                      <dt className="text-[10.5px] font-medium text-[#5C626D] dark:text-[#9CA3AF]">
                        {row.label}
                      </dt>
                      <dd className="shrink-0 rounded-[4px] border border-[#2557D6]/20 bg-[#2557D6]/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-[#2557D6] dark:border-[#5B87FF]/25 dark:bg-[#5B87FF]/10 dark:text-[#7FA3FF]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Location & Social Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1B1E23]/8 py-3.5 text-xs text-[#5C626D] xl:hidden dark:border-white/10 dark:text-[#9CA3AF]">
          <span>
            Based in <strong className="text-[#1B1E23] dark:text-[#F2F4F7]">{PROFILE.locationShort}</strong> · Remote &amp; On-site
          </span>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2557D6]"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2557D6]"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#2557D6]"
              aria-label="LeetCode"
              title="LeetCode"
            >
              <LeetCodeIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#2557D6]"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
