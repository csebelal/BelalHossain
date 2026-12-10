export const MOTION_EASE = {
  settle: [0.16, 1, 0.3, 1] as const,
  smooth: [0.22, 1, 0.36, 1] as const,
};

export const MOTION_DURATION = {
  fast: 0.18,
  base: 0.42,
  slow: 0.7,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.18 as const,
};

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
