import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { FadeUp } from '@/src/components/motion/Reveal';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { MOTION_EASE } from '@/src/lib/motionConfig';
import type { Testimonial } from '@/src/types/portfolio';

export function TestimonialsSection({ testimonials }: { testimonials: Testimonial[] }) {
  const { setCursorState } = usePortfolio();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = testimonials.length;
  const safeIndex = count > 0 ? index % count : 0;
  const current = testimonials[safeIndex];

  useEffect(() => {
    if (count <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [count, paused]);

  if (!current) return null;

  const goPrev = () => {
    setPaused(true);
    setIndex((prev) => (prev - 1 + count) % count);
  };

  const goNext = () => {
    setPaused(true);
    setIndex((prev) => (prev + 1) % count);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta > 45) goPrev();
    if (delta < -45) goNext();
    touchStartX.current = null;
  };

  const initials = current.clientName
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="py-20 sm:py-28 bg-[#FAF8F4]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeUp className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium text-[var(--accent)] mb-3">05. Executive Endorsements</p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#141413]">
              Voices from partner leadership
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              onMouseEnter={() => setCursorState('pointer')}
              onMouseLeave={() => setCursorState('default')}
              aria-label="Previous testimonial"
              className="w-11 h-11 rounded-lg border border-[#E3DFD7] bg-[#F2EFE9] hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              onMouseEnter={() => setCursorState('pointer')}
              onMouseLeave={() => setCursorState('default')}
              aria-label="Next testimonial"
              className="w-11 h-11 rounded-lg border border-[#E3DFD7] bg-[#F2EFE9] hover:bg-[var(--accent)] hover:text-white hover:border-[var(--accent)] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </FadeUp>

        <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-7 sm:p-12 lg:p-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: MOTION_EASE.settle }}
              className="space-y-8"
            >
              <Quote className="w-9 h-9 text-[var(--accent)] opacity-80" aria-hidden="true" />

              <blockquote className="font-display text-xl sm:text-3xl lg:text-[2rem] font-medium leading-[1.32] text-[#141413] max-w-4xl">
                “{current.quote}”
              </blockquote>

              <div className="pt-6 border-t border-[#E3DFD7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {current.avatarUrl ? (
                    <img
                      src={current.avatarUrl}
                      alt={current.clientName}
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border border-[#E3DFD7]"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#141413] text-[#FAF8F4] flex items-center justify-center font-display text-sm font-semibold">
                      {initials}
                    </div>
                  )}
                  <div>
                    <p className="font-display text-base font-semibold text-[#141413]">
                      {current.clientName}
                    </p>
                    <p className="text-xs text-[#5C5A55]">
                      {current.designation} · {current.companyName}
                    </p>
                  </div>
                </div>

                {current.outcome && (
                  <p className="text-xs font-medium text-[var(--accent)]">{current.outcome}</p>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Pagination Indicators */}
          {count > 1 && (
            <div className="mt-8 flex items-center gap-2" role="tablist" aria-label="Testimonial slides">
              {testimonials.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setIndex(idx);
                  }}
                  aria-label={`View testimonial ${idx + 1}`}
                  aria-selected={idx === safeIndex}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === safeIndex ? 'w-8 bg-[var(--accent)]' : 'w-3 bg-[#141413]/20 hover:bg-[#141413]/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
