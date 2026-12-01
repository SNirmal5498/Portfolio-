import { motion } from 'motion/react';
import { BrainCircuit, Coffee, Layers, Server } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/portfolioData';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './MotionPrimitives';

function ServiceIcon({
  iconKey,
  featured,
}: {
  iconKey: ServiceItem['iconKey'];
  featured: boolean;
}) {
  const iconClass = featured
    ? 'h-4 w-4 text-white'
    : 'h-4 w-4 text-[#4B515C] dark:text-[#CBD2D9]';
  switch (iconKey) {
    case 'fullstack':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'backend':
      return <Server className={iconClass} aria-hidden="true" />;
    case 'java':
      return <Coffee className={iconClass} aria-hidden="true" />;
    case 'aiml':
      return <BrainCircuit className={iconClass} aria-hidden="true" />;
  }
}

export function WhatIDoSection() {
  return (
    <section
      id="about"
      className="border-b border-[#1B1E23]/6 bg-[#ECEEEF] py-12 transition-colors duration-200 sm:py-14 dark:border-white/8 dark:bg-[#15181C]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: WHAT I DO / Design. Build. Innovate. */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.44, ease: EASE_OUT_EXPO }}
            className="lg:col-span-3 lg:pr-4"
          >
            <p className="font-display text-[11px] font-bold tracking-[0.16em] text-[#5C626D] uppercase dark:text-[#9CA3AF]">
              WHAT I DO
            </p>
            <h2 className="font-display mt-2 text-[22px] leading-[1.2] font-bold tracking-[-0.015em] text-[#1B1E23] text-balance dark:text-[#F2F4F7]">
              Design. Build. Innovate.
            </h2>
            <p className="mt-2.5 text-[12.5px] leading-[1.6] text-[#5C626D] dark:text-[#9CA3AF]">
              End-to-end software solutions tailored for clarity, scalability, and practical impact.
            </p>
          </motion.div>

          {/* Right Area: 4 Horizontal Service Columns with Thin Vertical Separators */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#1B1E23]/10 dark:lg:divide-white/10">
            {SERVICES.map((service, index) => {
              const isFirst = index === 0;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="group flex flex-col lg:px-5 lg:first:pl-2 lg:last:pr-0"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[5px] transition-transform duration-200 group-hover:-translate-y-0.5 ${
                        isFirst
                          ? 'bg-[#98A291] dark:bg-[#6A7563]'
                          : 'border border-[#1B1E23]/12 bg-white/60 group-hover:border-[#2557D6]/40 dark:border-white/12 dark:bg-[#22262E] dark:group-hover:border-[#5B87FF]/45'
                      }`}
                    >
                      <ServiceIcon iconKey={service.iconKey} featured={isFirst} />
                    </div>
                    <h3 className="font-display pt-0.5 text-[11.5px] leading-[1.35] font-bold tracking-[0.06em] text-[#1B1E23] uppercase transition-colors duration-150 group-hover:text-[#2557D6] dark:text-[#F2F4F7] dark:group-hover:text-[#5B87FF]">
                      {service.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-[12px] leading-[1.6] text-[#5C626D] dark:text-[#9CA3AF]">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
