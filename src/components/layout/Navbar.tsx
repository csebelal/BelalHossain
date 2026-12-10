import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { MOTION_EASE } from '@/src/lib/motionConfig';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Blog', to: '/blog' },
];

export function Navbar() {
  const { bootstrap, setCursorState } = usePortfolio();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const brandName = bootstrap?.settings.brandName || 'Md Belal Hossain';
  const logoUrl = bootstrap?.settings.logoUrl || '/assets/aistudio/Belal_Logo_2_9a95ec9b.png';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF8F4]/90 backdrop-blur-md border-b border-[#E3DFD7]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand mark */}
          <Link
            to="/"
            aria-label={`${brandName} — Home`}
            onMouseEnter={() => setCursorState('pointer')}
            onMouseLeave={() => setCursorState('default')}
            className="inline-flex items-center shrink-0 transition-transform duration-200 hover:scale-[1.03]"
          >
            <img
              src={logoUrl}
              alt={brandName}
              className="h-9 w-9 sm:h-10 sm:w-10 object-contain shrink-0"
            />
          </Link>

          {/* Zone 2: Center navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5A55]"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onMouseEnter={() => setCursorState('pointer')}
                  onMouseLeave={() => setCursorState('default')}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 ${
                    active ? 'text-[#141413]' : 'text-[#5C5A55] hover:text-[#141413]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.28, ease: MOTION_EASE.settle }}
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[var(--accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/contact"
              onMouseEnter={() => setCursorState('pointer')}
              onMouseLeave={() => setCursorState('default')}
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#141413] text-[#FAF8F4] hover:bg-[var(--accent)] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] text-[#141413] cursor-pointer"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-5 h-0.5 bg-current block origin-center"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="w-5 h-0.5 bg-current block origin-center"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#141413] text-[#FAF8F4] pt-24 pb-10 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {[...NAV_ITEMS, { label: 'Contact', to: '/contact' }].map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{
                    duration: 0.32,
                    delay: idx * 0.045,
                    ease: MOTION_EASE.settle,
                  }}
                >
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between py-3 border-b border-white/10 font-display text-3xl font-semibold tracking-tight ${
                      isActive(item.to) ? 'text-[var(--accent)]' : 'text-[#FAF8F4]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-6 h-6 opacity-60" aria-hidden="true" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 flex flex-col gap-3 text-sm text-white/70">
              <p>{bootstrap?.settings.contactEmail || 'csebelal9@gmail.com'}</p>
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span>{bootstrap?.settings.location || 'Dhaka, Bangladesh'}</span>
                <Link
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-white hover:text-[var(--accent)] transition-colors"
                >
                  Admin CMS
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
