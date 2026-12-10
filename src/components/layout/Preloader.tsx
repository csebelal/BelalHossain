import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { MOTION_EASE, prefersReducedMotion } from '@/src/lib/motionConfig';

export function Preloader({
  brandName,
  logoUrl = '/assets/aistudio/Belal_Logo_2_9a95ec9b.png',
}: {
  brandName: string;
  logoUrl?: string;
}) {
  const [done, setDone] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (done) return;
    const timer = window.setTimeout(() => setDone(true), 650);
    return () => window.clearTimeout(timer);
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.55, ease: MOTION_EASE.settle } }}
          className="fixed inset-0 z-[100] bg-[#141413] text-[#FAF8F4] flex flex-col items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: MOTION_EASE.settle }}
            className="flex flex-col items-center gap-4"
          >
            {logoUrl && (
              <div className="w-14 h-14 rounded-xl bg-white p-2 flex items-center justify-center">
                <img src={logoUrl} alt="" className="w-full h-full object-contain" />
              </div>
            )}
            <span className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              {brandName}
            </span>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.48, ease: MOTION_EASE.settle }}
              className="w-24 h-0.5 bg-[var(--accent)] origin-left"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
