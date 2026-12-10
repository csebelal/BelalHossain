import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FadeUp } from '@/src/components/motion/Reveal';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { portfolioApi } from '@/src/lib/api';

export function ProjectsPage() {
  const { bootstrap, setCursorState } = usePortfolio();
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [limit, setLimit] = useState(4);

  const projectCategories =
    bootstrap?.categories.filter((c) => c.type === 'project').map((c) => c.name) || [];

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['projects-list', category, search, limit],
    queryFn: () =>
      portfolioApi.getProjects({
        category,
        search,
        page: 1,
        limit,
      }),
  });

  return (
    <>
      <DocumentMeta
        title={`Projects — ${bootstrap?.settings.brandName || 'Md Belal Hossain'}`}
        description="Selected full-stack platforms, cloud telemetry consoles, and interactive web architectures."
      />
      <section className="pt-28 md:pt-36 pb-24 bg-[#FAF8F4] min-h-screen">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeUp className="max-w-3xl mb-12">
            <p className="text-xs font-medium text-[var(--accent)] mb-3">Case Studies</p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#141413]">
              Selected architecture & interactive builds
            </h1>
          </FadeUp>

          {/* Filter Tabs & Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-10 mb-10 border-b border-[#E3DFD7]">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#E3DFD7] rounded-lg w-fit">
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setLimit(4);
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === 'all'
                    ? 'bg-[#141413] text-white'
                    : 'text-[#5C5A55] hover:text-[#141413]'
                }`}
              >
                All Projects
              </button>
              {projectCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setLimit(4);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    category.toLowerCase() === cat.toLowerCase()
                      ? 'bg-[#141413] text-white'
                      : 'text-[#5C5A55] hover:text-[#141413]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title or stack..."
                aria-label="Search projects"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E3DFD7] bg-[#F2EFE9] text-sm text-[#141413] placeholder:text-[#5C5A55] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[0, 1].map((n) => (
                <div key={n} className="aspect-[4/3] rounded-2xl bg-[#ECE8DF] animate-pulse" />
              ))}
            </div>
          ) : isError ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm text-[#5C5A55]">Failed to load projects.</p>
              <button
                type="button"
                onClick={() => void refetch()}
                className="px-4 py-2 rounded-lg bg-[#141413] text-white text-xs font-medium cursor-pointer"
              >
                Retry
              </button>
            </div>
          ) : !data || data.items.length === 0 ? (
            <div className="py-20 text-center rounded-2xl border border-[#E3DFD7] bg-[#F2EFE9] p-8 space-y-3">
              <p className="font-display text-xl font-semibold text-[#141413]">
                No matching projects found
              </p>
              <p className="text-sm text-[#5C5A55]">
                Try clearing your search query or switching to All Projects.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearch('');
                }}
                className="mt-2 px-4 py-2 rounded-lg bg-[#141413] text-white text-xs font-medium cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
                {data.items.map((project) => (
                  <article key={project.id} className="group">
                    <Link
                      to={`/projects/${project.slug}`}
                      onMouseEnter={() => setCursorState('project', 'View Case')}
                      onMouseLeave={() => setCursorState('default')}
                      className="block"
                    >
                      <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#ECE8DF] border border-[#E3DFD7]">
                        <SafeMedia
                          src={project.coverImage}
                          alt={project.title}
                          fallbackTitle={project.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="mt-5 space-y-2">
                        <div className="flex items-center gap-2 text-xs text-[#5C5A55]">
                          <span className="text-[var(--accent)] font-medium">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.client}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-tabular">{project.projectDate}</span>
                        </div>

                        <div className="flex items-start justify-between gap-4">
                          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#141413] group-hover:text-[var(--accent)] transition-colors">
                            {project.title}
                          </h2>
                          <ArrowUpRight className="w-5 h-5 shrink-0 mt-1" aria-hidden="true" />
                        </div>

                        <p className="text-sm text-[#5C5A55] leading-relaxed">{project.summary}</p>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>

              {data.total > data.items.length && (
                <div className="mt-14 text-center">
                  <button
                    type="button"
                    onClick={() => setLimit((prev) => prev + 4)}
                    className="px-6 py-3 rounded-lg border border-[#141413]/25 hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Load More Projects ({data.total - data.items.length} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
