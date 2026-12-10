import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeUp } from '@/src/components/motion/Reveal';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';
import type { BlogPost } from '@/src/types/portfolio';

export function BlogSection({ posts }: { posts: BlogPost[] }) {
  const { setCursorState } = usePortfolio();
  const displayPosts = posts.slice(0, 3);

  return (
    <section className="py-20 sm:py-28 bg-[#F2EFE9] border-t border-[#E3DFD7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-medium text-[var(--accent)] mb-3">06. Technical Writing</p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#141413] max-w-2xl">
              Essays on systems architecture & interface craft
            </h2>
          </div>
          <AnimatedButton to="/blog" variant="outline">
            All Articles
          </AnimatedButton>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayPosts.map((post, idx) => (
            <FadeUp key={post.id} delay={idx * 0.07}>
              <article className="group h-full flex flex-col justify-between bg-[#FAF8F4] rounded-2xl border border-[#E3DFD7] overflow-hidden p-4 hover:border-[var(--accent)]/60 transition-colors">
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

                  <div className="flex items-center gap-2 text-xs text-[#5C5A55] mb-2.5">
                    <span className="text-[var(--accent)] font-medium">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-tabular">{post.publishedAt}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <Link to={`/blog/${post.slug}`}>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#141413] group-hover:text-[var(--accent)] transition-colors leading-snug">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-sm text-[#5C5A55] mt-2.5 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#E3DFD7]">
                  <Link
                    to={`/blog/${post.slug}`}
                    onMouseEnter={() => setCursorState('pointer')}
                    onMouseLeave={() => setCursorState('default')}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#141413] group-hover:text-[var(--accent)] transition-colors"
                  >
                    <span>Read More</span>
                    <ArrowUpRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
