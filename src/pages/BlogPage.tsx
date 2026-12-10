import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight, Search } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FadeUp } from '@/src/components/motion/Reveal';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { portfolioApi } from '@/src/lib/api';

export function BlogPage() {
  const { bootstrap, setCursorState } = usePortfolio();
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const blogCategories =
    bootstrap?.categories.filter((c) => c.type === 'blog').map((c) => c.name) || [];

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['blog-list', category, search, page],
    queryFn: () =>
      portfolioApi.getBlogPosts({
        category,
        search,
        page,
        limit: 6,
      }),
  });

  return (
    <>
      <DocumentMeta
        title={`Blog — ${bootstrap?.settings.brandName || 'Md Belal Hossain'}`}
        description="Essays and architectural notes on enterprise IT governance, distributed systems, and interactive motion craft."
      />
      <section className="pt-28 md:pt-36 pb-24 bg-[#FAF8F4] min-h-screen">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <FadeUp className="max-w-3xl mb-12">
            <p className="text-xs font-medium text-[var(--accent)] mb-3">Editorial Journal</p>
            <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#141413]">
              Notes on architecture, leadership & craft
            </h1>
          </FadeUp>

          {/* Filter & Search Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-10 mb-10 border-b border-[#E3DFD7]">
            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2EFE9] border border-[#E3DFD7] rounded-lg w-fit">
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setPage(1);
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  category === 'all'
                    ? 'bg-[#141413] text-white'
                    : 'text-[#5C5A55] hover:text-[#141413]'
                }`}
              >
                All Articles
              </button>
              {blogCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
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
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search essays..."
                aria-label="Search blog articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#E3DFD7] bg-[#F2EFE9] text-sm text-[#141413] placeholder:text-[#5C5A55] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[0, 1, 2].map((n) => (
                <div key={n} className="h-80 rounded-2xl bg-[#ECE8DF] animate-pulse" />
              ))}
            </div>
          ) : isError ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm text-[#5C5A55]">Unable to load articles.</p>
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
                No articles match this filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearch('');
                  setPage(1);
                }}
                className="px-4 py-2 rounded-lg bg-[#141413] text-white text-xs font-medium cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {data.items.map((post) => (
                  <article
                    key={post.id}
                    className="group flex flex-col justify-between bg-[#F2EFE9] rounded-2xl border border-[#E3DFD7] p-4 hover:border-[var(--accent)]/60 transition-colors"
                  >
                    <div>
                      <Link
                        to={`/blog/${post.slug}`}
                        onMouseEnter={() => setCursorState('pointer')}
                        onMouseLeave={() => setCursorState('default')}
                        className="block rounded-xl overflow-hidden aspect-[4/3] mb-5 bg-[#ECE8DF]"
                      >
                        <SafeMedia
                          src={post.featuredImage}
                          alt={post.title}
                          fallbackTitle={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </Link>

                      <div className="flex items-center gap-2 text-xs text-[#5C5A55] mb-2">
                        <span className="text-[var(--accent)] font-medium">{post.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-tabular">{post.publishedAt}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTime}</span>
                      </div>

                      <Link to={`/blog/${post.slug}`}>
                        <h2 className="font-display text-xl font-semibold text-[#141413] group-hover:text-[var(--accent)] transition-colors">
                          {post.title}
                        </h2>
                      </Link>
                      <p className="text-sm text-[#5C5A55] mt-2.5 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 mt-5 border-t border-[#E3DFD7]">
                      <Link
                        to={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] group-hover:text-[var(--accent)] transition-colors"
                      >
                        <span>Read Article</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>

              {data.totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setPage(num)}
                      className={`w-10 h-10 rounded-lg font-tabular text-xs font-medium transition-colors cursor-pointer ${
                        num === page
                          ? 'bg-[#141413] text-white'
                          : 'border border-[#E3DFD7] bg-[#F2EFE9] text-[#141413] hover:border-[var(--accent)]'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
