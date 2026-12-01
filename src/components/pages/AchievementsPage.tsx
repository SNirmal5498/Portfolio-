import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  Code2,
  Download,
  ExternalLink,
  Eye,
  Presentation,
  Trophy,
} from 'lucide-react';
import { ACHIEVEMENTS, type CredentialItem, type PageKey } from '../../data/portfolioData';
import { EASE_OUT_EXPO, Reveal, VIEWPORT_ONCE } from '../MotionPrimitives';

interface AchievementsPageProps {
  onViewCredential: (credential: CredentialItem) => void;
  onNavigate: (page: PageKey) => void;
}

type AchievementFilter = 'All' | 'Hackathons' | 'Coding Competition' | 'Workshops';

const FILTERS: AchievementFilter[] = [
  'All',
  'Hackathons',
  'Coding Competition',
  'Workshops',
];

function CategoryIcon({ category }: { category: CredentialItem['category'] }) {
  const iconClass = 'h-4 w-4 text-[#2557D6] dark:text-[#5B87FF]';
  if (category === 'Coding Competition') return <Trophy className={iconClass} aria-hidden="true" />;
  if (category === 'Hackathons') return <Code2 className={iconClass} aria-hidden="true" />;
  if (category === 'Workshops') return <Presentation className={iconClass} aria-hidden="true" />;
  return <Award className={iconClass} aria-hidden="true" />;
}

export function AchievementsPage({
  onViewCredential,
  onNavigate,
}: AchievementsPageProps) {
  const [filter, setFilter] = useState<AchievementFilter>('All');

  const visibleItems =
    filter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === filter);

  const countFor = (tab: AchievementFilter) =>
    tab === 'All'
      ? ACHIEVEMENTS.length
      : ACHIEVEMENTS.filter((item) => item.category === tab).length;

  return (
    <div>
      {/* Header Band */}
      <section className="border-b border-[#1B1E23]/6 bg-[#EAECEF] py-12 sm:py-16 dark:border-white/8 dark:bg-[#15181C]">
        <Reveal immediate className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
            ACHIEVEMENTS &amp; PARTICIPATION
          </p>
          <div className="mt-2.5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#1B1E23] text-balance dark:text-[#F2F4F7]">
                Hackathons, Competitions &amp; Workshops.
              </h1>
              <p className="mt-3 max-w-[600px] text-[14.5px] leading-[1.65] text-[#5C626D] dark:text-[#9CA3AF]">
                Verified competitive programming rankings, national and state-level hackathons, and technical workshops—each backed by its official certificate PDF.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="tablist"
              aria-label="Filter achievements by category"
            >
              {FILTERS.map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab)}
                    className={`relative cursor-pointer rounded-[4px] px-3.5 py-2 text-[11.5px] font-semibold whitespace-nowrap transition-colors ${
                      active
                        ? 'text-white'
                        : 'border border-[#1B1E23]/10 bg-white/80 text-[#4B515C] hover:border-[#2557D6]/40 hover:text-[#1B1E23] dark:border-white/10 dark:bg-[#20242B] dark:text-[#9CA3AF] dark:hover:text-[#F2F4F7]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="achievements-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-[4px] bg-[#2557D6]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">
                      {tab} ({countFor(tab)})
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Achievements Grid */}
      <section className="border-b border-[#1B1E23]/6 bg-[#F7F8FA] py-12 sm:py-16 dark:border-white/8 dark:bg-[#191C21]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {visibleItems.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.38, delay: index * 0.05, ease: EASE_OUT_EXPO }}
                className="flex flex-col justify-between rounded-[8px] border border-[#1B1E23]/10 bg-white p-6 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-[#2557D6]/40 hover:shadow-[0_12px_28px_-14px_rgba(27,30,35,0.16)] dark:border-white/10 dark:bg-[#20242B] dark:hover:border-[#5B87FF]/45"
              >
                <div>
                  {/* Quiet Top Metadata Line (Zero Pill Enclosures) */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
                      <CategoryIcon category={item.category} />
                      <span>{item.category}</span>
                    </div>
                    <span className="text-[11.5px] font-medium text-[#6B7280] tabular-nums dark:text-[#9CA3AF]">
                      {item.date}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h2 className="font-display mt-3 text-[17.5px] leading-[1.3] font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                    {item.title}
                  </h2>
                  {item.subtitle && (
                    <p className="mt-1 text-[13px] font-medium text-[#5C626D] dark:text-[#B4BCC8]">
                      {item.subtitle}
                    </p>
                  )}

                  {/* Highlight Callout for Verified Rank (TCS CodeVita) */}
                  {item.highlightBadge && (
                    <div className="mt-3.5 inline-flex items-baseline gap-2 border-b-2 border-[#959E8E] pb-1">
                      <span className="font-display text-[11px] font-bold tracking-[0.14em] text-[#5C626D] uppercase dark:text-[#9CA3AF]">
                        VERIFIED ACHIEVEMENT:
                      </span>
                      <span className="font-display text-[14px] font-bold text-[#1B1E23] tabular-nums dark:text-[#F2F4F7]">
                        {item.highlightBadge}
                      </span>
                    </div>
                  )}

                  {/* Structured Verified Facts */}
                  <dl className="mt-4 grid grid-cols-1 gap-x-4 gap-y-2.5 border-t border-[#1B1E23]/8 pt-4 text-[12.5px] sm:grid-cols-2 dark:border-white/8">
                    {item.details.map((row) => (
                      <div key={row.label} className="min-w-0">
                        <dt className="text-[10.5px] font-semibold tracking-[0.12em] text-[#7C838F] uppercase dark:text-[#868E9B]">
                          {row.label}
                        </dt>
                        <dd className="mt-0.5 break-words font-medium text-[#2D3139] dark:text-[#E5E7EB]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Action Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1B1E23]/8 pt-4 dark:border-white/8">
                  <button
                    type="button"
                    onClick={() => onViewCredential(item)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-[#2557D6] px-4 py-2 text-[11px] font-semibold tracking-[0.1em] text-white uppercase transition-colors hover:bg-[#1D46B3]"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>VIEW CERTIFICATE</span>
                  </button>

                  <div className="flex items-center gap-4">
                    {item.verificationUrl && (
                      <a
                        href={item.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#4B515C] transition-colors hover:text-[#2557D6] dark:text-[#9CA3AF] dark:hover:text-[#5B87FF]"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                    <a
                      href={item.pdfUrl}
                      download={item.fileName}
                      className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#4B515C] transition-colors hover:text-[#2557D6] dark:text-[#9CA3AF] dark:hover:text-[#5B87FF]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>PDF</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Cross-Link to Separate Certifications Page */}
          <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[8px] border border-[#1B1E23]/10 bg-[#ECEEEF] p-6 sm:flex-row sm:items-center dark:border-white/10 dark:bg-[#15181C]">
            <div>
              <p className="font-display text-[14px] font-bold text-[#1B1E23] dark:text-[#F2F4F7]">
                Looking for online course &amp; job simulation credentials?
              </p>
              <p className="mt-1 text-[13px] text-[#5C626D] dark:text-[#9CA3AF]">
                View my separate Certifications section featuring Coursera (UC Davis), Udemy, Forage, and HP LIFE.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('certifications')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-[4px] bg-[#2557D6] px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3] active:scale-[0.98]"
            >
              <span>VIEW CERTIFICATIONS</span>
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
