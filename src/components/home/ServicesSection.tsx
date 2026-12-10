import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FadeUp } from '@/src/components/motion/Reveal';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { MOTION_EASE } from '@/src/lib/motionConfig';
import type { Service } from '@/src/types/portfolio';

export function ServicesSection({ services }: { services: Service[] }) {
  const { setCursorState } = usePortfolio();
  const [hoveredId, setHoveredId] = useState<string | null>(services[0]?.id || null);

  const activeService = services.find((s) => s.id === hoveredId) || services[0];

  return (
    <section className="py-20 sm:py-28 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-medium text-[var(--accent)] mb-3">01. Capabilities & Practice</p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#141413] max-w-2xl">
              Specialized leadership & interactive engineering services
            </h2>
          </div>
          <AnimatedButton to="/services" variant="outline">
            Explore All Services
          </AnimatedButton>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Interactive Service Index List */}
          <div className="lg:col-span-8 divide-y divide-[#E3DFD7] border-y border-[#E3DFD7]">
            {services.map((service) => {
              const isHovered = hoveredId === service.id;
              return (
                <Link
                  key={service.id}
                  to={`/services/${service.slug}`}
                  onMouseEnter={() => {
                    setHoveredId(service.id);
                    setCursorState('pointer');
                  }}
                  onMouseLeave={() => setCursorState('default')}
                  onFocus={() => setHoveredId(service.id)}
                  className={`group block py-7 sm:py-9 px-3 sm:px-5 -mx-3 sm:-mx-5 rounded-xl transition-colors duration-200 ${
                    isHovered ? 'bg-[#F2EFE9]' : 'hover:bg-[#F2EFE9]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <div className="flex items-start gap-5 sm:gap-8">
                      <span className="font-tabular text-sm font-medium text-[var(--accent)] pt-1.5 shrink-0">
                        {service.indexLabel}.
                      </span>
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-semibold text-[#141413] transition-transform duration-200 group-hover:translate-x-1.5">
                          {service.title}
                        </h3>
                        <p className="text-sm sm:text-base text-[#5C5A55] mt-2.5 max-w-xl leading-relaxed">
                          {service.shortDescription}
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C5A55]">
                          {service.architectureStack.slice(0, 4).map((tech, idx) => (
                            <span key={tech} className="inline-flex items-center gap-3">
                              <span>{tech}</span>
                              {idx < Math.min(service.architectureStack.length, 4) - 1 && (
                                <span aria-hidden="true">·</span>
                              )}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <span
                      className={`w-11 h-11 rounded-lg border border-[#E3DFD7] flex items-center justify-center shrink-0 transition-all duration-200 ${
                        isHovered
                          ? 'bg-[var(--accent)] text-white border-[var(--accent)] rotate-45'
                          : 'bg-white text-[#141413]'
                      }`}
                    >
                      <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Sticky Preview Panel on Desktop */}
          <div className="hidden lg:block lg:col-span-4 sticky top-28">
            {activeService && (
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0.7, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: MOTION_EASE.settle }}
                className="rounded-2xl overflow-hidden bg-[#F2EFE9] border border-[#E3DFD7] p-4"
              >
                <div className="rounded-xl overflow-hidden aspect-[4/3] mb-4">
                  <SafeMedia
                    src={activeService.previewImage}
                    alt={activeService.title}
                    fallbackTitle={activeService.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs font-tabular text-[var(--accent)]">
                  Practice {activeService.indexLabel}
                </p>
                <h4 className="font-display text-lg font-semibold text-[#141413] mt-1">
                  {activeService.title}
                </h4>
                <ul className="mt-3 space-y-1.5 text-xs text-[#5C5A55]">
                  {activeService.deliverables.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[var(--accent)]" aria-hidden="true">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
