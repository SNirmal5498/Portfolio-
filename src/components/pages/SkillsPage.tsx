import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { TECHNOLOGIES, type PageKey, type TechItem } from '../../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from '../MotionPrimitives';

interface SkillsPageProps {
  onNavigate: (page: PageKey) => void;
}

type GroupFilter = 'All' | TechItem['group'];

const GROUPS: GroupFilter[] = [
  'All',
  'Languages',
  'Frontend & Mobile',
  'Backend & APIs',
  'Databases',
  'DevOps & CI/CD',
];

export function SkillsPage({ onNavigate }: SkillsPageProps) {
  const [selectedGroup, setSelectedGroup] = useState<GroupFilter>('All');

  const visibleTech =
    selectedGroup === 'All'
      ? TECHNOLOGIES
      : TECHNOLOGIES.filter((item) => item.group === selectedGroup);

  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-[#1B1E23]/6 bg-[#EAECEF] py-12 sm:py-16 dark:border-white/8 dark:bg-[#15181C]">
        <Reveal immediate className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
            TECHNICAL STACK
          </p>
          <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#1B1E23] text-balance dark:text-[#F2F4F7]">
            Technologies &amp; Engineering Tools.
          </h1>
          <p className="mt-3 max-w-[580px] text-[14.5px] leading-[1.65] text-[#5C626D] dark:text-[#9CA3AF]">
            All 18 core languages, frameworks, databases, and DevOps tools I work with to build full-stack web applications, Java backend systems, and applied machine learning workflows.
          </p>

          {/* Interactive Category Filter */}
          <div
            className="mt-7 flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter technologies by category"
          >
            {GROUPS.map((group) => {
              const count =
                group === 'All'
                  ? TECHNOLOGIES.length
                  : TECHNOLOGIES.filter((t) => t.group === group).length;
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedGroup(group)}
                  className={`relative cursor-pointer rounded-[4px] px-3.5 py-2 text-[11.5px] font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-white'
                      : 'border border-[#1B1E23]/10 bg-white/75 text-[#4B515C] hover:border-[#2557D6]/40 hover:text-[#1B1E23] dark:border-white/10 dark:bg-[#20242B] dark:text-[#9CA3AF] dark:hover:text-[#F2F4F7]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-[4px] bg-[#2557D6]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {group} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Clean Technology Cards Matrix */}
      <section className="border-b border-[#1B1E23]/6 bg-[#F7F8FA] py-12 sm:py-16 dark:border-white/8 dark:bg-[#191C21]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleTech.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.34, delay: Math.min(index, 8) * 0.03, ease: EASE_OUT_EXPO }}
                className="group flex flex-col justify-between rounded-[8px] border border-[#1B1E23]/10 bg-white p-5 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#2557D6]/40 hover:shadow-[0_10px_24px_-12px_rgba(27,30,35,0.14)] dark:border-white/10 dark:bg-[#20242B] dark:hover:border-[#5B87FF]/45"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-[15px] font-bold text-[#1B1E23] transition-colors duration-150 group-hover:text-[#2557D6] dark:text-[#F2F4F7] dark:group-hover:text-[#5B87FF]">
                      {tech.name}
                    </h2>
                    <span className="text-[10.5px] font-semibold tracking-[0.1em] text-[#7A8473] uppercase dark:text-[#9AA892]">
                      {tech.group}
                    </span>
                  </div>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#5C626D] dark:text-[#9CA3AF]">
                    {tech.usage}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#1B1E23]/8 pt-8 dark:border-white/8">
            <p className="text-[13.5px] text-[#5C626D] dark:text-[#9CA3AF]">
              See how these technologies come together across real full-stack and machine learning projects.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('work')}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#2557D6] px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3] active:scale-[0.98]"
            >
              <span>VIEW FEATURED WORK</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
