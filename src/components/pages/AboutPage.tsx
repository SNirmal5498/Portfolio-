import { motion } from 'motion/react';
import { ArrowRight, Github, GraduationCap, Linkedin, Mail, MapPin } from 'lucide-react';
import { PROFILE, type PageKey } from '../../data/portfolioData';
import { EASE_OUT_EXPO } from '../MotionPrimitives';
import { WhatIDoSection } from '../WhatIDoSection';

interface AboutPageProps {
  onNavigate: (page: PageKey) => void;
  onContactClick: () => void;
}

export function AboutPage({ onNavigate, onContactClick }: AboutPageProps) {
  return (
    <div>
      {/* Editorial About Header */}
      <section className="border-b border-[#1B1E23]/6 bg-[#EAECEF] py-12 sm:py-16 dark:border-white/8 dark:bg-[#15181C]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Portrait over Sage Disc */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="flex justify-center lg:col-span-5"
            >
              <div className="relative flex w-full max-w-[360px] items-end justify-center pt-6">
                <motion.div
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
                  className="pointer-events-none absolute top-[14%] left-1/2 h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-[#9AA493] ring-[8px] ring-white/55 sm:h-[290px] sm:w-[290px] dark:bg-[#667060] dark:ring-white/10"
                  aria-hidden="true"
                />
                <img
                  src={PROFILE.portrait}
                  alt={PROFILE.fullName}
                  referrerPolicy="no-referrer"
                  className="relative z-10 h-[360px] w-auto object-contain object-bottom sm:h-[400px]"
                />
              </div>
            </motion.div>

            {/* Right Story & Verified Credentials */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7"
            >
              <p className="font-display text-[11px] font-bold tracking-[0.18em] text-[#2557D6] uppercase dark:text-[#5B87FF]">
                ABOUT ME
              </p>
              <h1 className="font-display mt-2 text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-extrabold tracking-[-0.02em] text-[#1B1E23] text-balance dark:text-[#F2F4F7]">
                {PROFILE.tagline}
              </h1>
              <p className="mt-4 text-[14.5px] leading-[1.7] text-[#4B515C] dark:text-[#B4BCC8]">
                I&apos;m <strong className="text-[#1B1E23] dark:text-[#F2F4F7]">{PROFILE.fullName}</strong>, a Computer Science and Engineering undergraduate at{' '}
                <strong className="text-[#1B1E23] dark:text-[#F2F4F7]">{PROFILE.college}</strong> in Coimbatore, Tamil Nadu, India. {PROFILE.bio}
              </p>
              <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C626D] dark:text-[#9CA3AF]">
                My focus spans responsive frontend experiences with React and Tailwind CSS, dependable backend APIs with Node.js, Express.js, and Spring Boot, structured data modeling in MongoDB and PostgreSQL, and applied Python machine learning workflows backed by Docker and CI/CD automation.
              </p>

              {/* Verified Academic & Location Details */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-y border-[#1B1E23]/10 py-5 sm:grid-cols-2 dark:border-white/10">
                <div className="flex items-start gap-3">
                  <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#2557D6] dark:text-[#5B87FF]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-[10.5px] font-bold tracking-[0.14em] text-[#6B7280] uppercase dark:text-[#9CA3AF]">
                      EDUCATION
                    </p>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#1B1E23] dark:text-[#F2F4F7]">
                      {PROFILE.education}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#5C626D] dark:text-[#9CA3AF]">
                      {PROFILE.college}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2557D6] dark:text-[#5B87FF]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-[10.5px] font-bold tracking-[0.14em] text-[#6B7280] uppercase dark:text-[#9CA3AF]">
                      LOCATION &amp; CONNECT
                    </p>
                    <p className="mt-1 text-[13.5px] font-semibold text-[#1B1E23] dark:text-[#F2F4F7]">
                      {PROFILE.locationFull}
                    </p>
                    <div className="mt-1.5 flex items-center gap-3 text-[12px] text-[#5C626D] dark:text-[#9CA3AF]">
                      <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#2557D6]">
                        <Github className="h-3.5 w-3.5" /> GitHub
                      </a>
                      <span aria-hidden="true">·</span>
                      <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#2557D6]">
                        <Linkedin className="h-3.5 w-3.5" /> LinkedIn
                      </a>
                      <span aria-hidden="true">·</span>
                      <a href={`mailto:${PROFILE.email}`} className="inline-flex items-center gap-1 hover:text-[#2557D6]">
                        <Mail className="h-3.5 w-3.5" /> Email
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onContactClick}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-[4px] bg-[#2557D6] px-6 py-3 text-[11.5px] font-semibold tracking-[0.12em] text-white uppercase transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D46B3] active:scale-[0.98]"
                >
                  <span>GET IN TOUCH</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('skills')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] border border-[#1B1E23]/15 bg-white px-5 py-3 text-[11.5px] font-semibold tracking-[0.12em] text-[#1B1E23] uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2557D6] hover:text-[#2557D6] dark:border-white/15 dark:bg-[#20242B] dark:text-[#F2F4F7]"
                >
                  <span>EXPLORE SKILLS</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Capabilities Strip */}
      <WhatIDoSection />
    </div>
  );
}
