import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { PHILOSOPHY_SLIDES, PROFILE, TECHNOLOGIES } from '../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, StaggerContainer, StaggerItem, VIEWPORT_ONCE } from './MotionPrimitives';

export function HighlightsSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = PHILOSOPHY_SLIDES[activeSlide];

  return (
    <section
      id="skills"
      className="relative border-b border-[#1B1E23]/6 bg-[#F7F8FA] py-12 transition-colors duration-200 sm:py-16 dark:border-white/8 dark:bg-[#191C21]"
    >
      <span id="insights" className="sr-only" aria-hidden="true" />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Column 1: TECHNOLOGIES & TOOLS */}
          <Reveal className="flex flex-col justify-center py-2 lg:col-span-5 lg:pr-4">
            <h2 className="font-display text-[11.5px] font-bold tracking-[0.15em] text-[#1B1E23] uppercase dark:text-[#F2F4F7]">
              TECHNOLOGIES &amp; TOOLS
            </h2>

            <StaggerContainer stagger={0.025} className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3.5 sm:grid-cols-3">
              {TECHNOLOGIES.map((tech) => (
                <StaggerItem key={tech.name}>
                  <div className="group flex items-center gap-2 py-0.5 text-[#2D3139] transition-colors duration-150 hover:text-[#2557D6] dark:text-[#D1D5DB] dark:hover:text-[#5B87FF]">
                    <span
                      className="h-1.5 w-1.5 shrink-0 rotate-45 bg-[#8E9887] transition-all duration-200 group-hover:scale-125 group-hover:rotate-90 group-hover:bg-[#2557D6] dark:bg-[#8E9887] dark:group-hover:bg-[#5B87FF]"
                      aria-hidden="true"
                    />
                    <span className="truncate font-display text-[12.5px] font-semibold tracking-[-0.01em] transition-transform duration-150 group-hover:translate-x-0.5">
                      {tech.name}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </Reveal>

          {/* Column 2: Muted Sage-Olive Personal Philosophy Card (exact reference #9BA493) */}
          <Reveal
            delay={0.06}
            className="flex flex-col justify-between rounded-[8px] bg-[#99A292] p-6 text-white sm:p-7 lg:col-span-4 dark:bg-[#5B6455]"
          >
            <div>
              <span
                className="block font-display text-3xl leading-none font-bold text-white/35 select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <div className="mt-2 min-h-[112px]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentSlide.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="text-[14px] leading-[1.65] font-normal text-white/95"
                  >
                    {currentSlide.quote}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-3">
                <img
                  src={PROFILE.portraitAvatar}
                  alt={PROFILE.fullName}
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 shrink-0 rounded-full border border-white/40 object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="font-display text-[11px] font-bold tracking-[0.12em] text-white uppercase">
                    {currentSlide.label}
                  </p>
                  <p className="truncate text-[11px] text-white/80">{currentSlide.sublabel}</p>
                </div>
              </div>

              {/* Interactive Slide Selector Dots matching reference */}
              <div
                className="mt-5 flex items-center justify-center gap-2"
                role="tablist"
                aria-label="Engineering philosophy statements"
              >
                {PHILOSOPHY_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSlide === idx}
                    aria-label={`Read statement ${idx + 1}: ${slide.sublabel}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                      activeSlide === idx
                        ? 'w-5 bg-white'
                        : 'w-2 bg-white/35 hover:bg-white/65'
                    }`}
                  />
                ))}
              </div>
            </div>
          </Reveal>

          {/* Column 3: Verified Academic & Focus Ring Card (exact reference white card + sage ring) */}
          <Reveal
            delay={0.12}
            className="flex flex-col items-center justify-between rounded-[8px] border border-[#1B1E23]/10 bg-white px-6 py-6 text-center dark:border-white/10 dark:bg-[#20242B] lg:col-span-3"
          >
            <p className="font-display text-[10.5px] font-bold tracking-[0.16em] text-[#4B515C] uppercase dark:text-[#B4BCC8]">
              ACADEMIC &amp; FOCUS
            </p>

            <div className="relative my-4 flex h-[126px] w-[126px] items-center justify-center">
              <svg
                className="h-full w-full -rotate-90"
                viewBox="0 0 120 120"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-[#E6E9EC] dark:text-white/10"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeDasharray="326.7"
                  initial={{ strokeDashoffset: 326.7 }}
                  whileInView={{ strokeDashoffset: 44 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT_EXPO }}
                  strokeLinecap="round"
                  className="text-[#96A08E] dark:text-[#8E9C85]"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center px-3">
                <GraduationCap
                  className="mb-1 h-4 w-4 text-[#2557D6] dark:text-[#5B87FF]"
                  aria-hidden="true"
                />
                <span className="font-display text-[17px] leading-tight font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                  {PROFILE.degreeShort}
                </span>
                <span className="mt-0.5 text-[10px] font-medium text-[#6B7280] dark:text-[#9CA3AF]">
                  Full Stack · AI
                </span>
              </div>
            </div>

            <p className="max-w-[220px] text-[10px] leading-[1.45] font-semibold tracking-[0.1em] text-[#5C626D] uppercase dark:text-[#9CA3AF]">
              {PROFILE.college}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
