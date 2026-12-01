import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface BrandMarkProps {
  className?: string;
  animated?: boolean;
}

interface PortfolioLogoProps {
  variant?: 'navbar' | 'footer';
}

const STROKE_N =
  'M6.5 34.5 C10.5 26.5 14.5 18.5 18 12.2 C18.8 10.8 19.4 11.2 19.6 12.8 L20.9 29.8 C21 31.3 21.8 31.5 22.6 30.1 C26.8 22.6 31.4 14.4 36.2 6.5';
const STROKE_S =
  'M46.5 13.6 C47.8 10.6 45.6 9.3 42.6 10.2 C38.5 11.5 34.6 15.2 34.2 18.6 C33.9 21.1 36.6 21.7 39.8 22.1 C43.1 22.5 45.2 23.6 44.5 26.8 C43.7 30.5 38.6 34.8 33.8 34.2 C32.1 34 31.1 33.1 30.6 32';
const SWOOSH_PATH =
  'M15.4 42.3 C26.2 38.3 38.8 36.3 51.4 36.2 C51.9 36.2 51.9 36.8 51.3 36.9 C39.4 37.9 27.3 40.3 16.4 44.0 C15.2 44.4 14.4 42.7 15.4 42.3 Z';

export function BrandMark({ className = 'h-[30px] w-[35px]', animated = false }: BrandMarkProps) {
  if (animated) {
    return (
      <svg
        viewBox="0 0 56 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <motion.path
          d={STROKE_N}
          stroke="currentColor"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d={STROKE_S}
          stroke="currentColor"
          strokeWidth="3.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.32, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d={SWOOSH_PATH}
          fill="currentColor"
          initial={{ opacity: 0, scaleX: 0.3 }}
          animate={{ opacity: 1, scaleX: 1 }}
          style={{ transformOrigin: '16px 42px' }}
          transition={{ duration: 0.24, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 56 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Handwritten signature N */}
      <path
        d={STROKE_N}
        stroke="currentColor"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Handwritten signature S */}
      <path
        d={STROKE_S}
        stroke="currentColor"
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tapered signature underline swoosh */}
      <path d={SWOOSH_PATH} fill="currentColor" />
    </svg>
  );
}

export function PortfolioLogo({ variant = 'navbar' }: PortfolioLogoProps) {
  const isFooter = variant === 'footer';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3">
      <BrandMark
        className={
          isFooter
            ? 'h-[34px] w-[40px] shrink-0 text-[#2E6BFF]'
            : 'h-[30px] w-[35px] shrink-0 text-[#0B5FFF] dark:text-[#4D8BFF]'
        }
      />
      <span
        className={
          isFooter
            ? 'h-[24px] w-[1.5px] shrink-0 bg-white/30'
            : 'h-[21px] w-[1.5px] shrink-0 bg-[#9CA3AF]/75 dark:bg-white/25'
        }
        aria-hidden="true"
      />
      <span
        className={
          isFooter
            ? 'font-display text-[17px] font-bold tracking-[0.14em] text-white uppercase'
            : 'font-display text-[14.5px] font-bold tracking-[0.14em] text-[#1B2432] uppercase sm:text-[15.5px] dark:text-[#F2F4F7]'
        }
      >
        {PROFILE.firstName} {PROFILE.lastName}
      </span>
    </span>
  );
}
