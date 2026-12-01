import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2 } from 'lucide-react';
import { FEATURED_PROJECTS, type ProjectItem } from '../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from './MotionPrimitives';

interface FeaturedWorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onViewAllProjects: () => void;
}

export function FeaturedWorkSection({
  onSelectProject,
  onViewAllProjects,
}: FeaturedWorkSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="work"
      className="border-b border-[#1B1E23]/6 bg-[#F7F8FA] py-12 transition-colors duration-200 sm:py-14 dark:border-white/8 dark:bg-[#191C21]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header Row: FEATURED WORK left, VIEW ALL PROJECTS right */}
        <Reveal className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-display text-[13px] font-bold tracking-[0.14em] text-[#1B1E23] uppercase dark:text-[#F2F4F7]">
            FEATURED WORK
          </h2>
          <button
            type="button"
            onClick={onViewAllProjects}
            className="group inline-flex cursor-pointer items-center gap-2 whitespace-nowrap text-[11px] font-semibold tracking-[0.12em] text-[#4B515C] uppercase transition-colors duration-150 hover:text-[#2557D6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2557D6] dark:text-[#9CA3AF] dark:hover:text-[#5B87FF]"
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </Reveal>

        {/* Four Equal-Width Horizontal Project Cards in One Row */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.44,
                delay: index * 0.06,
                ease: EASE_OUT_EXPO,
              }}
              className="group flex flex-col overflow-hidden rounded-[8px] border border-[#1B1E23]/10 bg-white transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#2557D6]/40 hover:shadow-[0_14px_30px_-12px_rgba(27,30,35,0.16)] dark:border-white/10 dark:bg-[#20242B] dark:hover:border-[#5B87FF]/45 dark:hover:shadow-[0_14px_30px_-12px_rgba(0,0,0,0.45)]"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2557D6]"
              >
                {/* Mockup Preview Container */}
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden border-b border-[#1B1E23]/8 dark:border-white/8 ${
                    project.darkSurface
                      ? 'bg-[#16181D]'
                      : 'bg-[#E9ECEF] dark:bg-[#282D36]'
                  }`}
                >
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
                      <Code2 className="h-7 w-7 text-[#2557D6]" aria-hidden="true" />
                      <span className="font-display text-xs font-bold tracking-[0.12em] text-[#1B1E23] dark:text-[#F2F4F7]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Meta Body */}
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-[12.5px] font-bold tracking-[0.06em] text-[#1B1E23] transition-colors duration-150 group-hover:text-[#2557D6] dark:text-[#F2F4F7] dark:group-hover:text-[#5B87FF]">
                        {project.title}
                      </h3>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#2557D6] dark:group-hover:text-[#5B87FF]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-[11.5px] leading-[1.45] text-[#5C626D] dark:text-[#9CA3AF]">
                      {project.subtitle}
                    </p>
                  </div>
                  <p className="mt-2.5 text-[11px] font-medium text-[#7C838F] dark:text-[#868E9B]">
                    {project.shortStack}
                  </p>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
