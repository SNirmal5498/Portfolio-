import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from '../MotionPrimitives';
import { ProcessSection } from '../ProcessSection';
import { StatsStrip } from '../StatsStrip';

interface ProcessPageProps {
  onContactClick: () => void;
}

export function ProcessPage({ onContactClick }: ProcessPageProps) {
  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-[#1B1E23]/6 bg-[#EAECEF] py-12 sm:py-16 dark:border-white/8 dark:bg-[#15181C]">
        <Reveal immediate className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
            WORKFLOW &amp; METHODOLOGY
          </p>
          <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#1B1E23] text-balance dark:text-[#F2F4F7]">
            From Concept to Reliable Delivery.
          </h1>
          <p className="mt-3 max-w-[580px] text-[14.5px] leading-[1.65] text-[#5C626D] dark:text-[#9CA3AF]">
            Every full-stack web application and machine learning project follows a structured five-stage engineering cycle focused on clarity, maintainability, and reproducible deployment.
          </p>
        </Reveal>
      </section>

      {/* Visual Connected 5-Step Roadmap */}
      <ProcessSection />

      {/* Detailed Stage Deliverables Breakdown */}
      <section className="border-b border-[#1B1E23]/6 bg-[#F7F8FA] py-12 sm:py-16 dark:border-white/8 dark:bg-[#191C21]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-[13px] font-bold tracking-[0.14em] text-[#1B1E23] uppercase dark:text-[#F2F4F7]">
              STAGE-BY-STAGE DELIVERABLES
            </h2>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS_STEPS.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.38, delay: index * 0.05, ease: EASE_OUT_EXPO }}
                className="flex flex-col rounded-[8px] border border-[#1B1E23]/10 bg-white p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#2557D6]/40 hover:shadow-[0_12px_26px_-14px_rgba(27,30,35,0.14)] dark:border-white/10 dark:bg-[#20242B] dark:hover:border-[#5B87FF]/45"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#98A190] font-display text-[11px] font-bold text-white tabular-nums dark:bg-[#6E7A66]">
                    0{step.number}
                  </span>
                  <h3 className="font-display text-[13px] font-bold tracking-[0.1em] text-[#1B1E23] uppercase dark:text-[#F2F4F7]">
                    {step.title}
                  </h3>
                </div>

                <p className="mt-3 text-[13px] leading-[1.6] text-[#5C626D] dark:text-[#9CA3AF]">
                  {step.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-[#1B1E23]/8 pt-4 text-[12.5px] leading-[1.55] text-[#4B515C] dark:border-white/8 dark:text-[#B4BCC8]">
                  {step.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2557D6] dark:text-[#5B87FF]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* 6th Card: Ready to Start CTA matching grid symmetry */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.38, delay: 0.25, ease: EASE_OUT_EXPO }}
              className="flex flex-col justify-between rounded-[8px] bg-[#99A292] p-6 text-white dark:bg-[#5B6455]"
            >
              <div>
                <p className="font-display text-[10.5px] font-bold tracking-[0.16em] text-white/80 uppercase">
                  COLLABORATION
                </p>
                <h3 className="font-display mt-2 text-[18px] leading-[1.3] font-bold text-white">
                  Have an idea or engineering role to discuss?
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.6] text-white/85">
                  I bring clear communication, clean architecture, and reliable execution from first draft to deployment.
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#2557D6] px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3] active:scale-[0.98]"
                >
                  <span>START A CONVERSATION</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <StatsStrip />
    </div>
  );
}
