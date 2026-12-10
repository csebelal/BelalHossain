import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { FadeUp } from '@/src/components/motion/Reveal';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { portfolioApi } from '@/src/lib/api';

export function ServicesPage() {
  const { bootstrap } = usePortfolio();
  if (!bootstrap) return null;

  return (
    <>
      <DocumentMeta
        title={`Services — ${bootstrap.settings.brandName}`}
        description="Executive IT strategy, full-stack systems engineering, interactive web development, and design systems."
      />
      <section className="pt-28 md:pt-36 pb-20 bg-[#FAF8F4]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeUp className="max-w-3xl mb-16">
            <p className="text-xs font-medium text-[var(--accent)] mb-3">Services & Advisory</p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#141413]">
              Capabilities built for high-stakes delivery
            </h1>
            <p className="text-base sm:text-lg text-[#5C5A55] mt-5 leading-relaxed">
              Every engagement pairs executive technical rigor with hands-on production architecture.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {bootstrap.services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.slug}`}
                className="group rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-7 sm:p-9 flex flex-col justify-between gap-8 hover:border-[var(--accent)] transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="font-tabular text-sm font-medium text-[var(--accent)]">
                      {service.indexLabel}.
                    </span>
                    <span className="w-10 h-10 rounded-lg border border-[#E3DFD7] bg-[#FAF8F4] group-hover:bg-[var(--accent)] group-hover:text-white group-hover:border-[var(--accent)] flex items-center justify-center transition-colors">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="rounded-xl overflow-hidden aspect-[16/9] mb-6 bg-[#ECE8DF]">
                    <SafeMedia
                      src={service.previewImage}
                      alt={service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] group-hover:text-[var(--accent)] transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[#5C5A55] mt-3 leading-relaxed">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E3DFD7] flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#5C5A55]">
                  {service.architectureStack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-3">
                      <span>{tech}</span>
                      {idx < service.architectureStack.length - 1 && <span aria-hidden="true">·</span>}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ServiceDetailPage() {
  const { slug = '' } = useParams();
  const { bootstrap } = usePortfolio();

  const { data, isLoading, isError } = useQuery({
    queryKey: ['service-detail', slug],
    queryFn: () => portfolioApi.getServiceBySlug(slug),
    enabled: Boolean(slug),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 max-w-5xl mx-auto px-5 space-y-6">
        <div className="h-10 w-64 bg-[#ECE8DF] rounded animate-pulse" />
        <div className="h-80 w-full bg-[#ECE8DF] rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="min-h-screen pt-36 text-center px-5 space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#141413]">Service not found</h1>
        <AnimatedButton to="/services" variant="outline" showArrow={false}>
          Back to Services
        </AnimatedButton>
      </div>
    );
  }

  const { service, allServices } = data;
  const others = allServices.filter((s) => s.id !== service.id);

  return (
    <>
      <DocumentMeta
        title={`${service.title} — ${bootstrap?.settings.brandName || 'Portfolio'}`}
        description={service.shortDescription}
      />
      <section className="pt-28 md:pt-36 pb-20 bg-[#FAF8F4]">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5A55] hover:text-[#141413] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>All Services</span>
          </Link>

          <p className="font-tabular text-xs font-medium text-[var(--accent)] mb-3">
            Practice {service.indexLabel}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413]">
            {service.title}
          </h1>
          <p className="text-lg text-[#5C5A55] mt-5 leading-relaxed">{service.fullDescription}</p>

          <div className="mt-10 rounded-2xl overflow-hidden aspect-[16/9] border border-[#E3DFD7] bg-[#ECE8DF]">
            <SafeMedia
              src={service.previewImage}
              alt={service.title}
              fallbackTitle={service.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-7">
              <h2 className="font-display text-xl font-semibold text-[#141413] mb-5">
                Key Deliverables
              </h2>
              <ul className="space-y-3.5">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#141413]">
                    <Check className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-7 flex flex-col justify-between gap-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#141413] mb-4">
                  Core Stack & Frameworks
                </h2>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#5C5A55]">
                  {service.architectureStack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-4">
                      <span className="text-[#141413] font-medium">{tech}</span>
                      {idx < service.architectureStack.length - 1 && <span aria-hidden="true">/</span>}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-[#E3DFD7]">
                <AnimatedButton to="/contact" variant="primary">
                  Request Engagement Scope
                </AnimatedButton>
              </div>
            </div>
          </div>

          {others.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[#E3DFD7]">
              <h3 className="font-display text-2xl font-semibold text-[#141413] mb-6">
                Additional Practices
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {others.map((item) => (
                  <Link
                    key={item.id}
                    to={`/services/${item.slug}`}
                    className="rounded-xl bg-[#F2EFE9] border border-[#E3DFD7] p-5 hover:border-[var(--accent)] transition-colors"
                  >
                    <p className="font-tabular text-xs text-[var(--accent)]">{item.indexLabel}.</p>
                    <p className="font-display text-base font-semibold text-[#141413] mt-1">
                      {item.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
