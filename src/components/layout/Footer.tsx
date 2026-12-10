import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePortfolio } from '@/src/context/PortfolioContext';

export function Footer() {
  const { bootstrap, setCursorState } = usePortfolio();
  const settings = bootstrap?.settings;
  const socialLinks = bootstrap?.socialLinks || [];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141413] text-[#FAF8F4] pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-16 border-b border-white/15">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-white p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={settings?.logoUrl || '/assets/aistudio/Belal_Logo_2_9a95ec9b.png'}
                  alt={settings?.brandName || 'Md Belal Hossain'}
                  className="w-full h-full object-contain"
                />
              </div>
              <p className="text-sm text-white/75">
                {settings?.brandName || 'Md Belal Hossain'} · {settings?.location || 'Dhaka, Bangladesh'}
              </p>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.04]">
              {settings?.footerHeading || "Let's Work Together"}
            </h2>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-4">
            <a
              href={`mailto:${settings?.contactEmail || 'csebelal9@gmail.com'}`}
              onMouseEnter={() => setCursorState('pointer')}
              onMouseLeave={() => setCursorState('default')}
              className="group inline-flex items-center gap-2.5 text-lg sm:text-2xl font-display font-medium text-[#FAF8F4] hover:text-[var(--accent)] transition-colors"
            >
              <span className="border-b border-white/30 group-hover:border-[var(--accent)] pb-0.5 transition-colors">
                {settings?.contactEmail || 'csebelal9@gmail.com'}
              </span>
              <ArrowUpRight
                className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setCursorState('pointer')}
                  onMouseLeave={() => setCursorState('default')}
                  className="text-sm text-white/70 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-white/60">
          <p>{settings?.footerCopyright || '© 2026 Md Belal Hossain. All rights reserved.'}</p>

          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors whitespace-nowrap">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors whitespace-nowrap">
              Terms & Conditions
            </Link>
            <Link to="/admin" className="hover:text-[var(--accent)] transition-colors whitespace-nowrap">
              Admin CMS
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-[var(--accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
