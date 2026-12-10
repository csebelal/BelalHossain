import gsap from 'gsap';
import { ArrowDown, Download } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { prefersReducedMotion } from '@/src/lib/motionConfig';
import type { SiteSettings } from '@/src/types/portfolio';

export function HeroSection({ settings }: { settings: SiteSettings }) {
  const { setCursorState } = usePortfolio();
  const containerRef = useRef<HTMLElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const [activeSpecialty, setActiveSpecialty] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion() || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-intro', { opacity: 0, y: 14, duration: 0.45 })
        .from(
          '.hero-char',
          {
            opacity: 0,
            y: 44,
            rotateX: -20,
            stagger: 0.025,
            duration: 0.55,
          },
          '-=0.2'
        )
        .from(
          '.hero-portrait',
          {
            opacity: 0,
            scale: 0.94,
            duration: 0.7,
          },
          '-=0.45'
        )
        .from(
          '.hero-specialty',
          {
            opacity: 0,
            y: 12,
            stagger: 0.08,
            duration: 0.4,
          },
          '-=0.45'
        )
        .from(
          '.hero-support',
          {
            opacity: 0,
            y: 18,
            duration: 0.45,
          },
          '-=0.3'
        )
        .from(
          '.hero-scroll-cue',
          {
            opacity: 0,
            y: -8,
            duration: 0.4,
          },
          '-=0.2'
        );
    }, containerRef);

    return () => ctx.revert();
  }, [settings.heroFirstName, settings.heroLastName]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion() || !portraitRef.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    portraitRef.current.style.transform = `translate3d(${relX * 14}px, ${relY * 14}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (portraitRef.current) {
      portraitRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const renderSplitChars = (word: string, accent = false) =>
    word.split('').map((char, idx) => (
      <span
        key={`${word}-${idx}`}
        className={`hero-char inline-block will-change-transform ${
          accent ? 'text-[var(--accent)]' : ''
        }`}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Intro Label */}
        <p className="hero-intro text-sm sm:text-base font-medium text-[#5C5A55] mb-5 tracking-tight">
          {settings.introLabel}
        </p>

        {/* Oversized Split-Character Display Name */}
        <h1 className="font-display font-bold tracking-[-0.035em] leading-[0.93] text-[clamp(3.25rem,9.5vw,8.5rem)] text-[#141413] mb-10 md:mb-14">
          <span className="block">{renderSplitChars(settings.heroFirstName)}</span>
          <span className="block">{renderSplitChars(settings.heroLastName, false)}</span>
        </h1>

        {/* 2-Column Editorial Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Specialties, Signature, Tagline, Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-8">
              {/* Interactive Specialty Descriptors (Clean unboxed typography, zero pills) */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#E3DFD7] py-4">
                {settings.specialties.map((item, idx) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setActiveSpecialty(idx)}
                    onMouseEnter={() => {
                      setActiveSpecialty(idx);
                      setCursorState('pointer');
                    }}
                    onMouseLeave={() => setCursorState('default')}
                    className={`hero-specialty text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                      activeSpecialty === idx
                        ? 'text-[var(--accent)]'
                        : 'text-[#5C5A55] hover:text-[#141413]'
                    }`}
                  >
                    <span className="font-tabular text-xs mr-1.5 opacity-60">0{idx + 1}.</span>
                    {item}
                  </button>
                ))}
              </div>

              {/* Supporting Tagline */}
              <p className="hero-support text-xl sm:text-2xl lg:text-[1.75rem] font-normal leading-[1.35] text-[#141413] max-w-2xl">
                {settings.heroTagline}
              </p>

              {/* Signature Lockup */}
              <div className="hero-support pt-1">
                <p className="font-editorial italic text-2xl sm:text-3xl text-[#141413]/85 select-none">
                  {settings.signatureText}
                </p>
                <p className="text-xs text-[#5C5A55] mt-1">{settings.availabilityNote}</p>
              </div>
            </div>

            {/* CTAs + Scroll Cue */}
            <div className="hero-support flex flex-wrap items-center justify-between gap-6 pt-4">
              <div className="flex flex-wrap items-center gap-3.5">
                <AnimatedButton to="/projects" variant="primary">
                  Selected Work
                </AnimatedButton>
                {settings.cvUrl && (
                  <AnimatedButton
                    href={settings.cvUrl}
                    download="Md_Belal_Hossain_CV.pdf"
                    variant="secondary"
                    showArrow={false}
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </AnimatedButton>
                )}
                <AnimatedButton to="/contact" variant="outline">
                  Contact
                </AnimatedButton>
              </div>

              <a
                href="#marquee-band"
                aria-label="Scroll down to explore"
                onMouseEnter={() => setCursorState('pointer')}
                onMouseLeave={() => setCursorState('default')}
                className="hero-scroll-cue inline-flex items-center gap-2 text-xs font-medium text-[#5C5A55] hover:text-[#141413] transition-colors"
              >
                <span>Scroll to explore</span>
                <span className="w-8 h-8 rounded-full border border-[#E3DFD7] flex items-center justify-center animate-bounce">
                  <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait with subtle parallax */}
          <div className="lg:col-span-5 hero-portrait">
            <div
              ref={portraitRef}
              className="relative h-full min-h-[380px] lg:min-h-[480px] rounded-2xl overflow-hidden bg-gradient-to-b from-[#ECE8DF] via-[#F7F5F0] to-[#FFFFFF] border border-[#E3DFD7] transition-transform duration-300 ease-out will-change-transform"
            >
              <SafeMedia
                src={settings.profileImage}
                alt={`${settings.brandName} — ${settings.roleTitle}`}
                fallbackTitle={settings.brandName}
                aspectClass="h-full"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/80 via-black/35 to-transparent text-[#FAF8F4]">
                <p className="text-xs text-white/80">{settings.location}</p>
                <p className="text-sm font-medium mt-0.5">{settings.roleTitle}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Executive Track Record Strip */}
        <div className="mt-14 pt-8 border-t border-[#E3DFD7] grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <p className="font-tabular text-2xl sm:text-3xl font-semibold text-[#141413]">
              {settings.experienceYears}
            </p>
            <p className="text-xs text-[#5C5A55] mt-1">Enterprise IT, NOC & Full-Stack Experience</p>
          </div>
          <div>
            <p className="font-tabular text-2xl sm:text-3xl font-semibold text-[#141413]">
              {settings.systemsDelivered}
            </p>
            <p className="text-xs text-[#5C5A55] mt-1">Managed AD Accounts & ISP Connections</p>
          </div>
          <div>
            <p className="font-tabular text-2xl sm:text-3xl font-semibold text-[var(--accent)]">
              {settings.uptimeRecord}
            </p>
            <p className="text-xs text-[#5C5A55] mt-1">Infrastructure & Server Availability</p>
          </div>
        </div>
      </div>
    </section>
  );
}
