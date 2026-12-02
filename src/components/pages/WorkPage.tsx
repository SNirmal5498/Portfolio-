import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { FEATURED_PROJECTS, PROFILE, type ProjectItem } from '../../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from '../MotionPrimitives';

interface WorkPageProps {
  onSelectProject: (project: ProjectItem) => void;
  onContactClick: () => void;
}

type CategoryFilter = 'All' | 'Full Stack' | 'AI & ML';

export function WorkPage({ onSelectProject, onContactClick }: WorkPageProps) {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const visibleProjects =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((project) => project.category === filter);

  return (
    <div>
      {/* Page Header Band */}
      <section className="border-b border-[#1B1E23]/6 bg-[#EAECEF] py-12 sm:py-16 dark:border-white/8 dark:bg-[#15181C]">
        <Reveal immediate className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
            SELECTED WORK
          </p>
          <div className="mt-2.5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#1B1E23] text-balance dark:text-[#F2F4F7]">
                Projects Built With Purpose.
              </h1>
              <p className="mt-3 max-w-[560px] text-[14.5px] leading-[1.65] text-[#5C626D] dark:text-[#9CA3AF]">
                Full-stack web platforms and machine learning systems engineered for multilingual healthcare accessibility, local commerce, oceanographic forecasting, and cloud security.
              </p>
            </div>

            {/* Interactive Category Filter */}
            <div
              className="inline-flex w-fit items-center gap-1 rounded-[6px] bg-white/80 p-1 shadow-xs ring-1 ring-[#1B1E23]/8 dark:bg-[#20242B] dark:ring-white/10"
              role="tablist"
              aria-label="Filter projects"
            >
              {(['All', 'Full Stack', 'AI & ML'] as CategoryFilter[]).map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab)}
                    className={`relative cursor-pointer rounded-[4px] px-4 py-2 text-[11.5px] font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'text-white'
                        : 'text-[#4B515C] hover:text-[#1B1E23] dark:text-[#9CA3AF] dark:hover:text-[#F2F4F7]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="work-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-[4px] bg-[#2557D6]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">
                      {tab === 'All' ? `All (${FEATURED_PROJECTS.length})` : tab}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Expanded Case Study Grid */}
      <section className="border-b border-[#1B1E23]/6 bg-[#F7F8FA] py-12 sm:py-16 dark:border-white/8 dark:bg-[#191C21]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {visibleProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.42, delay: index * 0.05, ease: EASE_OUT_EXPO }}
                className="group flex flex-col overflow-hidden rounded-[8px] border border-[#1B1E23]/10 bg-white transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#2557D6]/40 hover:shadow-[0_14px_30px_-14px_rgba(27,30,35,0.16)] dark:border-white/10 dark:bg-[#20242B] dark:hover:border-[#5B87FF]/45"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#2557D6]"
                >
                  <div
                    className={`aspect-[16/10] w-full overflow-hidden border-b border-[#1B1E23]/8 dark:border-white/8 ${
                      project.darkSurface ? 'bg-[#16181D]' : 'bg-[#E9ECEF] dark:bg-[#282D36]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-display text-[10.5px] font-bold tracking-[0.14em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
                        {project.category}
                      </span>
                      <span className="text-[11.5px] text-[#7C838F] dark:text-[#9CA3AF]">
                        {project.technologies.slice(0, 3).join(' · ')}
                      </span>
                    </div>

                    <h2 className="font-display mt-2 text-[18px] font-bold tracking-[0.02em] text-[#1B1E23] dark:text-[#F2F4F7]">
                      {project.title} — <span className="font-medium text-[#5C626D] dark:text-[#B4BCC8]">{project.subtitle}</span>
                    </h2>

                    <p className="mt-2.5 text-[13.5px] leading-[1.65] text-[#5C626D] dark:text-[#9CA3AF]">
                      {project.overview}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-[12.5px] leading-[1.55] text-[#4B515C] dark:text-[#B4BCC8]">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#959E8E]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1B1E23]/8 pt-4 dark:border-white/8">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="group/btn inline-flex cursor-pointer items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.1em] text-[#2557D6] uppercase hover:underline dark:text-[#5B87FF]"
                    >
                      <span>VIEW CASE DETAILS</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/gh inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4B515C] transition-colors hover:text-[#1B1E23] dark:text-[#9CA3AF] dark:hover:text-white"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover/gh:translate-x-0.5 group-hover/gh:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="inline-flex cursor-not-allowed items-center gap-1.5 text-[11.5px] font-medium text-[#7C838F] dark:text-[#6B7280]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Repository Coming Soon</span>
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Bottom Collaboration Strip */}
          <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[8px] border border-[#1B1E23]/10 bg-[#ECEEEF] p-6 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#15181C]">
            <div>
              <p className="font-display text-[14px] font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                Interested in collaborating or seeing more code?
              </p>
              <p className="mt-1 text-[13px] text-[#5C626D] dark:text-[#9CA3AF]">
                Explore repositories on GitHub or start a conversation directly.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-[4px] border border-[#1B1E23]/15 bg-white px-4 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#1B1E23] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2557D6] hover:text-[#2557D6] dark:border-white/15 dark:bg-[#20242B] dark:text-[#F2F4F7]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GITHUB PROFILE</span>
              </a>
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
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
