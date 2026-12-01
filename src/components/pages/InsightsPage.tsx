import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react';
import {
  INSIGHT_ARTICLES,
  PHILOSOPHY_SLIDES,
  PROFILE,
  type InsightArticle,
} from '../../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from '../MotionPrimitives';

interface InsightsPageProps {
  onContactClick: () => void;
}

export function InsightsPage({ onContactClick }: InsightsPageProps) {
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-[#1B1E23]/6 bg-[#EAECEF] py-12 sm:py-16 dark:border-white/8 dark:bg-[#15181C]">
        <Reveal immediate className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
            INSIGHTS &amp; PHILOSOPHY
          </p>
          <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#1B1E23] text-balance dark:text-[#F2F4F7]">
            Engineering Notes &amp; Perspectives.
          </h1>
          <p className="mt-3 max-w-[580px] text-[14.5px] leading-[1.65] text-[#5C626D] dark:text-[#9CA3AF]">
            Reflections on software architecture, multilingual full-stack design, backend craftsmanship, and applying machine learning thoughtfully to real-world problems.
          </p>
        </Reveal>
      </section>

      {/* Main Content */}
      <section className="border-b border-[#1B1E23]/6 bg-[#F7F8FA] py-12 sm:py-16 dark:border-white/8 dark:bg-[#191C21]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <AnimatePresence mode="wait">
            {activeArticle ? (
              /* Article Reader View */
              <motion.article
                key={activeArticle.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                className="mx-auto max-w-[820px] rounded-[8px] border border-[#1B1E23]/10 bg-white p-6 sm:p-10 dark:border-white/10 dark:bg-[#20242B]"
              >
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="group inline-flex cursor-pointer items-center gap-2 text-[11.5px] font-semibold tracking-[0.1em] text-[#2557D6] uppercase hover:underline dark:text-[#5B87FF]"
                >
                  <ArrowLeft
                    className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>BACK TO ALL INSIGHTS</span>
                </button>

              <div className="mt-6 flex flex-wrap items-center gap-2 text-[12px] text-[#6B7280] dark:text-[#9CA3AF]">
                <span className="font-semibold text-[#2557D6] dark:text-[#5B87FF]">
                  {activeArticle.topic}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
                <span aria-hidden="true">·</span>
                <span>By {PROFILE.fullName}</span>
              </div>

              <h2 className="font-display mt-3 text-[24px] leading-[1.25] font-bold text-[#1B1E23] text-balance sm:text-[28px] dark:text-[#F2F4F7]">
                {activeArticle.title}
              </h2>

              <div className="mt-6 space-y-4 text-[15px] leading-[1.78] text-[#4B515C] dark:text-[#C5CCD6]">
                {activeArticle.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 rounded-[6px] border border-[#1B1E23]/8 bg-[#F4F6F8] p-5 dark:border-white/8 dark:bg-[#171A20]">
                <h3 className="font-display text-[11px] font-bold tracking-[0.14em] text-[#1B1E23] uppercase dark:text-[#F2F4F7]">
                  KEY TAKEAWAYS
                </h3>
                <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.6] text-[#4B515C] dark:text-[#B4BCC8]">
                  {activeArticle.keyTakeaways.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2557D6] dark:bg-[#5B87FF]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
            ) : (
              <motion.div
                key="insights-list"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              >
                {/* Technical Articles List */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  {INSIGHT_ARTICLES.map((article, index) => (
                    <motion.article
                      key={article.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={VIEWPORT_ONCE}
                      transition={{ duration: 0.38, delay: index * 0.05, ease: EASE_OUT_EXPO }}
                      className="group flex flex-col justify-between rounded-[8px] border border-[#1B1E23]/10 bg-white p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#2557D6]/40 hover:shadow-[0_12px_26px_-14px_rgba(27,30,35,0.16)] dark:border-white/10 dark:bg-[#20242B] dark:hover:border-[#5B87FF]/45"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#6B7280] dark:text-[#9CA3AF]">
                          <span className="font-semibold text-[#2557D6] dark:text-[#5B87FF]">
                            {article.topic}
                          </span>
                          <span className="shrink-0">{article.readTime}</span>
                        </div>

                        <h2 className="font-display mt-3 text-[17px] leading-[1.35] font-bold text-[#1B1E23] transition-colors duration-150 group-hover:text-[#2557D6] dark:text-[#F2F4F7] dark:group-hover:text-[#5B87FF]">
                          {article.title}
                        </h2>

                        <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#5C626D] dark:text-[#9CA3AF]">
                          {article.summary}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-[#1B1E23]/8 pt-4 dark:border-white/8">
                        <button
                          type="button"
                          onClick={() => setActiveArticle(article)}
                          className="group/btn inline-flex cursor-pointer items-center gap-2 text-[11.5px] font-semibold tracking-[0.1em] text-[#2557D6] uppercase hover:underline dark:text-[#5B87FF]"
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>READ NOTE</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-1"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </motion.article>
                  ))}
                </div>

                {/* Three Core Engineering Principles (Sage Band Cards) */}
                <div className="mt-12">
                  <Reveal>
                    <h2 className="font-display text-[13px] font-bold tracking-[0.14em] text-[#1B1E23] uppercase dark:text-[#F2F4F7]">
                      GUIDING ENGINEERING PHILOSOPHY
                    </h2>
                  </Reveal>
                  <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
                    {PHILOSOPHY_SLIDES.map((slide, index) => (
                      <motion.div
                        key={slide.id}
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={VIEWPORT_ONCE}
                        transition={{ duration: 0.38, delay: index * 0.06, ease: EASE_OUT_EXPO }}
                        className="flex flex-col justify-between rounded-[8px] bg-[#99A292] p-6 text-white dark:bg-[#5B6455]"
                      >
                        <div>
                          <span
                            className="block font-display text-2xl leading-none font-bold text-white/35"
                            aria-hidden="true"
                          >
                            &ldquo;
                          </span>
                          <p className="mt-2 text-[13.5px] leading-[1.65] text-white/95">
                            {slide.quote}
                          </p>
                        </div>
                        <p className="mt-5 font-display text-[10.5px] font-bold tracking-[0.12em] text-white/80 uppercase">
                          {slide.sublabel}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#1B1E23]/8 pt-8 dark:border-white/8">
                  <p className="text-[13.5px] text-[#5C626D] dark:text-[#9CA3AF]">
                    Want to discuss full-stack architecture, Java engineering, or applied AI projects?
                  </p>
                  <button
                    type="button"
                    onClick={onContactClick}
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#2557D6] px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3] active:scale-[0.98]"
                  >
                    <span>LET&apos;S TALK</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </Reveal>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
