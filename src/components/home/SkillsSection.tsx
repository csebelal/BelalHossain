import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { FadeUp } from '@/src/components/motion/Reveal';
import { prefersReducedMotion } from '@/src/lib/motionConfig';
import type { Skill } from '@/src/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const bars = gsap.utils.toArray<HTMLElement>('.skill-bar-fill');
      const counters = gsap.utils.toArray<HTMLElement>('.skill-counter');

      bars.forEach((bar) => {
        const pct = Number(bar.dataset.percentage || 0);
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: pct / 100,
            duration: 1.0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      });

      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const obj = { value: 0 };
        gsap.to(obj, {
          value: target,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.value)}%`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [skills]);

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeUp className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <p className="text-xs font-medium text-[var(--accent)]">03. Technical Proficiency</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413]">
              Core disciplines across strategy & execution
            </h2>
            <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed">
              Calibrated over 14 years of production launches, enterprise cloud migrations, and high-frequency interactive interfaces.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
            {skills.map((skill) => (
              <div key={skill.id} className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#141413]">
                      {skill.name}
                    </h3>
                    <p className="text-xs text-[#5C5A55]">{skill.category}</p>
                  </div>
                  <span
                    data-target={skill.percentage}
                    className="skill-counter font-tabular text-sm font-medium text-[#141413]"
                  >
                    {prefersReducedMotion() ? `${skill.percentage}%` : '0%'}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#E3DFD7] overflow-hidden">
                  <div
                    data-percentage={skill.percentage}
                    style={
                      prefersReducedMotion()
                        ? { transform: `scaleX(${skill.percentage / 100})` }
                        : undefined
                    }
                    className="skill-bar-fill h-full w-full bg-[var(--accent)] origin-left rounded-full will-change-transform"
                  />
                </div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
