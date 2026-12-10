import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Check, Copy, Share2 } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { portfolioApi } from '@/src/lib/api';

function renderStructuredContent(content: string) {
  const blocks = content.split(/\n\n+/).filter(Boolean);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (trimmed.startsWith('## ')) {
      return (
        <h2 key={idx} className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] pt-4">
          {trimmed.slice(3)}
        </h2>
      );
    }
    if (trimmed.startsWith('### ')) {
      return (
        <h3 key={idx} className="font-display text-xl font-semibold text-[#141413] pt-3">
          {trimmed.slice(4)}
        </h3>
      );
    }
    if (trimmed.split('\n').every((line) => /^\d+\.\s+/.test(line.trim()) || /^[-*]\s+/.test(line.trim()))) {
      const items = trimmed.split('\n').map((l) => l.trim().replace(/^(\d+\.|[-*])\s+/, ''));
      return (
        <ul key={idx} className="space-y-2.5 pl-5 list-disc text-base sm:text-lg text-[#141413]/85">
          {items.map((item, i) => (
            <li key={i} className="leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={idx} className="text-base sm:text-lg text-[#141413]/85 leading-[1.75]">
        {trimmed}
      </p>
    );
  });
}

export function BlogDetailPage() {
  const { slug = '' } = useParams();
  const { bootstrap } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['blog-detail', slug],
    queryFn: () => portfolioApi.getBlogPostBySlug(slug),
    enabled: Boolean(slug),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 max-w-4xl mx-auto px-5 space-y-6">
        <div className="h-10 w-80 bg-[#ECE8DF] rounded animate-pulse" />
        <div className="h-80 w-full bg-[#ECE8DF] rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="min-h-screen pt-36 text-center px-5 space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#141413]">Article not found</h1>
        <AnimatedButton to="/blog" variant="outline" showArrow={false}>
          Back to Journal
        </AnimatedButton>
      </div>
    );
  }

  const { post, related } = data;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success('Article link copied');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Unable to copy link');
    }
  };

  return (
    <>
      <DocumentMeta
        title={post.metaTitle || `${post.title} — ${bootstrap?.settings.brandName || 'Blog'}`}
        description={post.metaDescription || post.excerpt}
      />
      <article className="pt-28 md:pt-36 pb-24 bg-[#FAF8F4]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5A55] hover:text-[#141413] mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Articles</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5C5A55] mb-4">
            <span className="text-[var(--accent)] font-medium">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-tabular">{post.publishedAt}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141413] leading-[1.08]">
            {post.title}
          </h1>

          <p className="text-lg text-[#5C5A55] mt-5 leading-relaxed">{post.excerpt}</p>

          <div className="mt-8 rounded-2xl overflow-hidden aspect-[16/9] border border-[#E3DFD7] bg-[#ECE8DF]">
            <SafeMedia
              src={post.featuredImage}
              alt={post.title}
              fallbackTitle={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Body (XSS-safe React elements) */}
          <div className="mt-12 space-y-6">{renderStructuredContent(post.content)}</div>

          {/* Share Bar */}
          <div className="mt-14 py-6 border-y border-[#E3DFD7] flex flex-wrap items-center justify-between gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#5C5A55]">
              <Share2 className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>Share this article</span>
            </span>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E3DFD7] bg-[#F2EFE9] text-xs font-medium text-[#141413] hover:border-[var(--accent)] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[var(--accent)]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Link'}</span>
              </button>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg border border-[#E3DFD7] bg-[#F2EFE9] text-xs font-medium text-[#141413] hover:border-[var(--accent)]"
              >
                Share on LinkedIn
              </a>
              <a
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-lg border border-[#E3DFD7] bg-[#F2EFE9] text-xs font-medium text-[#141413] hover:border-[var(--accent)]"
              >
                Share on X
              </a>
            </div>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-2xl font-semibold text-[#141413] mb-6">
                Further Reading
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    to={`/blog/${item.slug}`}
                    className="rounded-2xl bg-[#F2EFE9] border border-[#E3DFD7] p-5 hover:border-[var(--accent)] transition-colors"
                  >
                    <p className="text-xs text-[var(--accent)]">{item.category}</p>
                    <h3 className="font-display text-lg font-semibold text-[#141413] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#5C5A55] mt-2 line-clamp-2">{item.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
