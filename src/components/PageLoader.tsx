import { AnimatePresence, motion } from 'motion/react';
import { BrandMark } from './BrandMark';
import { EASE_OUT_EXPO } from './MotionPrimitives';

interface PageLoaderProps {
  visible: boolean;
}

/**
 * Minimal initial loading screen using the NS signature monogram and a subtle
 * progress hairline that fades out quickly once the app is ready.
 */
export function PageLoader({ visible }: PageLoaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="portfolio-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#ECEEEF] dark:bg-[#121417]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-center"
          >
            <BrandMark
              animated
              className="h-[52px] w-[61px] text-[#0B5FFF] dark:text-[#4D8BFF]"
            />
            <div className="mt-4 h-[2px] w-16 overflow-hidden rounded-full bg-[#1B1E23]/10 dark:bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                className="h-full w-full origin-left bg-[#2557D6] dark:bg-[#5B87FF]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
