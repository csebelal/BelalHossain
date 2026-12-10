import { useEffect, useRef, useState } from 'react';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { prefersReducedMotion } from '@/src/lib/motionConfig';

export function CustomCursor() {
  const { cursorMode, cursorLabel } = usePortfolio();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (!isFine || prefersReducedMotion()) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    let rafId = 0;
    const tick = () => {
      const p = posRef.current;
      p.x += (p.targetX - p.x) * 0.2;
      p.y += (p.targetY - p.y) * 0.2;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  const isProject = cursorMode === 'project';
  const isPointer = cursorMode === 'pointer';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[90] pointer-events-none transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-200 ease-out ${
          isProject
            ? 'px-4 py-2 bg-[var(--accent)] text-white shadow-lg scale-100'
            : isPointer
              ? 'w-9 h-9 border border-[var(--accent)] bg-[var(--accent)]/10 scale-100'
              : 'w-3.5 h-3.5 bg-[#141413] scale-100'
        }`}
      >
        {isProject && (
          <span className="text-[11px] font-medium tracking-wide whitespace-nowrap">
            {cursorLabel || 'View Case'}
          </span>
        )}
      </div>
    </div>
  );
}
