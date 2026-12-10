import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { portfolioApi } from '@/src/lib/api';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const { bootstrap } = usePortfolio();
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['project-detail', slug],
    queryFn: () => portfolioApi.getProjectBySlug(slug),
    enabled: Boolean(slug),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 max-w-6xl mx-auto px-5 space-y-6">
        <div className="h-10 w-80 bg-[#ECE8DF] rounded animate-pulse" />
        <div className="h-96 w-full bg-[#ECE8DF] rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="min-h-screen pt-36 text-center px-5 space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#141413]">Project not found</h1>
        <AnimatedButton to="/projects" variant="outline" showArrow={false}>
          Back to Projects
        </AnimatedButton>
      </div>
    );
  }

  const { project, prevProject, nextProject, related } = data;

  return (
    <>
      <DocumentMeta
        title={`${project.title} — ${bootstrap?.settings.brandName || 'Case Study'}`}
        description={project.summary}
      />
      <article className="pt-28 md:pt-36 pb-24 bg-[#FAF8F4]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5A55] hover:text-[#141413] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#5C5A55] mb-3">
            <span className="text-[var(--accent)] font-medium">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.client}</span>
            <span aria-hidden="true">·</span>
            <span className="font-tabular">{project.projectDate}</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#141413] max-w-4xl">
              {project.title}
            </h1>
            {project.liveUrl && (
              <AnimatedButton href={project.liveUrl} external variant="outline">
                <span>Live Platform</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </AnimatedButton>
            )}
          </div>

          {/* Cover Image */}
          <button
            type="button"
            onClick={() => setLightboxImage(project.coverImage)}
            className="w-full rounded-2xl overflow-hidden aspect-[16/9] border border-[#E3DFD7] bg-[#ECE8DF] cursor-zoom-in block"
          >
            <SafeMedia
              src={project.coverImage}
              alt={project.title}
              fallbackTitle={project.title}
              className="w-full h-full object-cover"
            />
          </button>

          {/* Metadata Summary Strip */}
          <div className="mt-10 py-6 border-y border-[#E3DFD7] grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-[#5C5A55]">Role</p>
              <p className="font-display text-base font-semibold text-[#141413] mt-1">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5C5A55]">Measured Outcome</p>
              <p className="font-display text-base font-semibold text-[var(--accent)] mt-1">
                {project.impactMetric || 'Production Launch'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#5C5A55]">Technology Stack</p>
              <p className="text-sm text-[#141413] mt-1">{project.technologies.join(' · ')}</p>
            </div>
          </div>

          {/* Overview / Challenge / Solution */}
          <div className="mt-14 space-y-12 max-w-4xl">
            <section>
              <h2 className="font-display text-2xl font-semibold text-[#141413] mb-3">Overview</h2>
              <p className="text-base sm:text-lg text-[#141413]/85 leading-relaxed">
                {project.overview}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-7">
                <h2 className="font-display text-xl font-semibold text-[#141413] mb-3">
                  Architectural Challenge
                </h2>
                <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed">
                  {project.challenge}
                </p>
              </section>

              <section className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-7">
                <h2 className="font-display text-xl font-semibold text-[#141413] mb-3">
                  Engineering Solution
                </h2>
                <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed">
                  {project.solution}
                </p>
              </section>
            </div>
          </div>

          {/* Gallery */}
          {project.gallery.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-2xl font-semibold text-[#141413] mb-6">
                Visual Documentation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setLightboxImage(imgUrl)}
                    className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#E3DFD7] bg-[#ECE8DF] cursor-zoom-in block"
                  >
                    <SafeMedia
                      src={imgUrl}
                      alt={`${project.title} gallery ${idx + 1}`}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Previous / Next Navigation */}
          <div className="mt-16 pt-10 border-t border-[#E3DFD7] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-6">
            {prevProject ? (
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group flex items-center gap-3 text-left"
              >
                <ArrowLeft className="w-5 h-5 text-[#5C5A55] group-hover:text-[var(--accent)] transition-colors" />
                <div>
                  <p className="text-xs text-[#5C5A55]">Previous Project</p>
                  <p className="font-display text-lg font-semibold text-[#141413] group-hover:text-[var(--accent)] transition-colors">
                    {prevProject.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group flex items-center gap-3 text-right sm:justify-end"
              >
                <div>
                  <p className="text-xs text-[#5C5A55]">Next Project</p>
                  <p className="font-display text-lg font-semibold text-[#141413] group-hover:text-[var(--accent)] transition-colors">
                    {nextProject.title}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-[#5C5A55] group-hover:text-[var(--accent)] transition-colors" />
              </Link>
            )}
          </div>

          {/* Related Projects */}
          {related.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[#E3DFD7]">
              <h2 className="font-display text-2xl font-semibold text-[#141413] mb-6">
                Related Case Studies
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/projects/${item.slug}`}
                    className="group rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-5 hover:border-[var(--accent)] transition-colors"
                  >
                    <p className="text-xs text-[var(--accent)]">{item.category}</p>
                    <h3 className="font-display text-xl font-semibold text-[#141413] mt-1 group-hover:text-[var(--accent)] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#5C5A55] mt-2 line-clamp-2">{item.summary}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[80] bg-black/90 p-5 sm:p-10 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => setLightboxImage(null)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 text-white hover:bg-[var(--accent)] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxImage}
            alt="Project enlarged view"
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
          />
        </div>
      )}
    </>
  );
}
