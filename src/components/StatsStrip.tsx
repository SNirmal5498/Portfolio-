import { Cpu, FolderGit2, GraduationCap, Layers } from 'lucide-react';
import { VERIFIED_STATS } from '../data/portfolioData';
import { StaggerContainer, StaggerItem } from './MotionPrimitives';

function StatIcon({
  iconKey,
}: {
  iconKey: (typeof VERIFIED_STATS)[number]['iconKey'];
}) {
  const iconClass = 'h-6 w-6 text-white/85 shrink-0';
  switch (iconKey) {
    case 'projects':
      return <FolderGit2 className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'tech':
      return <Cpu className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'degree':
      return <GraduationCap className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
    case 'focus':
      return <Layers className={iconClass} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function StatsStrip() {
  return (
    <section
      aria-label="Verified highlights"
      className="bg-[#959E8E] py-7 text-white transition-colors duration-200 dark:bg-[#5B6455]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <StaggerContainer stagger={0.07} className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {VERIFIED_STATS.map((item) => (
            <StaggerItem
              key={item.label}
              className="flex items-center justify-start gap-3.5 sm:justify-center"
            >
              <StatIcon iconKey={item.iconKey} />
              <div>
                <p className="font-display text-[20px] leading-tight font-bold tracking-[-0.01em] text-white tabular-nums sm:text-[22px]">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold tracking-[0.14em] text-white/85 uppercase">
                  {item.label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
