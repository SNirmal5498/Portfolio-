import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, PenTool, Rocket, Search, Target } from 'lucide-react';
import { PROCESS_STEPS, PROFILE, type ProcessStep } from '../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

function StepIcon({ iconKey }: { iconKey: ProcessStep['iconKey'] }) {
  const iconClass = 'h-4 w-4 text-[#4B515C] dark:text-[#CBD2D9]';
  switch (iconKey) {
    case 'discover':
      return <Search className={iconClass} aria-hidden="true" />;
    case 'define':
      return <Target className={iconClass} aria-hidden="true" />;
    case 'design':
      return <PenTool className={iconClass} aria-hidden="true" />;
    case 'develop':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'deliver':
      return <Rocket className={iconClass} aria-hidden="true" />;
  }
}

export function ProcessSection() {
  const [handError, setHandError] = useState(false);

  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-[#1B1E23]/6 bg-[#ECEEEF] py-14 transition-colors duration-200 sm:py-16 dark:border-white/8 dark:bg-[#15181C]"
    >
      {/* Photorealistic 3D Robotic Hand Visual on right edge matching reference */}
      {!handError && (
        <div
          className="pointer-events-none absolute top-1/2 right-0 hidden h-[240px] w-[300px] -translate-y-1/2 items-center justify-end lg:flex xl:w-[340px]"
          aria-hidden="true"
        >
          {/* Subtle precision target concentric rings centered around fingertip */}
          <svg
            className="absolute top-[18%] left-[12px] h-[120px] w-[120px] text-[#9AA3B0]/45 dark:text-white/15"
            viewBox="0 0 120 120"
            fill="none"
          >
            <circle cx="60" cy="60" r="36" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 4" />
            <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="0.7" opacity="0.6" />
          </svg>

          <img
            src={PROFILE.processHandVisual}
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHandError(true)}
            className="h-full w-full object-contain object-right mix-blend-multiply contrast-[1.04] brightness-[1.02] [mask-image:linear-gradient(to_right,transparent_0%,black_16%,black_100%)] dark:mix-blend-normal dark:opacity-85 dark:[mask-image:radial-gradient(ellipse_78%_72%_at_65%_52%,black_55%,transparent_96%)]"
          />
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Header Row */}
        <Reveal className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 className="font-display text-[13px] font-bold tracking-[0.14em] text-[#1B1E23] uppercase dark:text-[#F2F4F7]">
            MY PROCESS
          </h2>
          <p className="text-[12.5px] text-[#5C626D] dark:text-[#9CA3AF]">
            A clear roadmap from concept to deployment.
          </p>
        </Reveal>

        {/* Connected 5-Step Timeline Container */}
        <div className="mt-8 lg:pr-[240px] xl:pr-[270px]">
          {/* Horizontal Connecting Line (Desktop) with single cobalt endpoint dot */}
          <div className="relative hidden lg:block">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
              className="absolute top-[11px] right-0 left-3 h-[1px] origin-left bg-[#1B1E23]/14 dark:bg-white/15"
              aria-hidden="true"
            />
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.3, delay: 0.45, ease: EASE_OUT_EXPO }}
              className="absolute top-[7px] right-0 h-2.5 w-2.5 rounded-full bg-[#2557D6] ring-4 ring-[#2557D6]/15 dark:bg-[#5B87FF]"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{
                  duration: 0.42,
                  delay: index * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                className="group relative flex flex-col"
              >
                {/* Numbered Circular Step Indicator (Muted Sage #98A190) */}
                <div className="relative z-10 mb-4 flex items-center gap-3">
                  <span className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border border-[#96A08E]/50 bg-[#98A190] font-display text-[10px] font-bold text-white tabular-nums transition-transform duration-200 group-hover:scale-110 dark:bg-[#7A8572] dark:text-[#121417]">
                    {step.number}
                  </span>
                  <span
                    className="h-[1px] flex-1 bg-[#1B1E23]/12 lg:hidden dark:bg-white/12"
                    aria-hidden="true"
                  />
                </div>

                {/* Step Card Content */}
                <div className="flex-1 rounded-[6px] border border-[#1B1E23]/6 bg-white/60 p-4 transition-[transform,border-color,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:border-[#2557D6]/35 group-hover:shadow-[0_10px_24px_-12px_rgba(27,30,35,0.12)] dark:border-white/8 dark:bg-[#1E2229]/85 dark:group-hover:border-[#5B87FF]/40">
                  <div className="flex items-center gap-2">
                    <StepIcon iconKey={step.iconKey} />
                    <h3 className="font-display text-[11.5px] font-bold tracking-[0.08em] text-[#1B1E23] uppercase dark:text-[#F2F4F7]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-[11.5px] leading-[1.58] text-[#5C626D] dark:text-[#9CA3AF]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
