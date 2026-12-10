import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { FadeUp } from '@/src/components/motion/Reveal';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { prefersReducedMotion } from '@/src/lib/motionConfig';
import type { SiteSettings } from '@/src/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection({ settings }: { settings: SiteSettings }) {
  const imageWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !imageWrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-parallax-img',
        { y: -18, scale: 1.06 },
        {
          y: 18,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, imageWrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-20 sm:py-28 bg-[#F2EFE9] border-y border-[#E3DFD7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Studio Portrait + Signature */}
          <div ref={imageWrapRef} className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="relative rounded-2xl overflow-hidden border border-[#E3DFD7] bg-[#ECE8DF] h-full min-h-[360px]">
              <SafeMedia
                src={settings.studioImage}
                alt={`${settings.brandName} studio workspace`}
                fallbackTitle={settings.brandName}
                aspectClass="h-full"
                className="about-parallax-img w-full h-full object-cover will-change-transform"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#E3DFD7] pt-4">
              <span className="font-editorial italic text-2xl text-[#141413]">
                {settings.signatureText}
              </span>
              <span className="text-xs text-[#5C5A55]">{settings.location}</span>
            </div>
          </div>

          {/* Right Column: Editable Biography & Track Record */}
          <FadeUp className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-xs font-medium text-[var(--accent)]">02. Executive Profile</p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#141413] leading-[1.08]">
                {settings.aboutHeading}
              </h2>
              <p className="text-base sm:text-lg text-[#141413]/85 leading-relaxed max-w-2xl">
                {settings.aboutBiography}
              </p>
              {settings.aboutSecondaryBio && (
                <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed max-w-2xl">
                  {settings.aboutSecondaryBio}
                </p>
              )}
            </div>

            <div className="space-y-6 pt-4 border-t border-[#E3DFD7]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {settings.careerHistory.slice(0, 2).map((item) => (
                  <div key={item.period}>
                    <p className="font-tabular text-xs text-[var(--accent)]">{item.period}</p>
                    <p className="font-display text-base font-semibold text-[#141413] mt-1">
                      {item.role}
                    </p>
                    <p className="text-xs text-[#5C5A55] mt-0.5">{item.organization}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <AnimatedButton to="/about" variant="primary">
                  More About Me
                </AnimatedButton>
                {settings.cvUrl && (
                  <AnimatedButton
                    href={settings.cvUrl}
                    download="Md_Belal_Hossain_CV.pdf"
                    variant="outline"
                    showArrow={false}
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </AnimatedButton>
                )}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
