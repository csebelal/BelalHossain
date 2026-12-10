import { AboutSection } from '@/src/components/home/AboutSection';
import { BlogSection } from '@/src/components/home/BlogSection';
import { ClientLogosSection } from '@/src/components/home/ClientLogosSection';
import { ContactSection } from '@/src/components/home/ContactSection';
import { HeroSection } from '@/src/components/home/HeroSection';
import { MarqueeSection } from '@/src/components/home/MarqueeSection';
import { ProjectsShowcase } from '@/src/components/home/ProjectsShowcase';
import { ServicesSection } from '@/src/components/home/ServicesSection';
import { SkillsSection } from '@/src/components/home/SkillsSection';
import { TestimonialsSection } from '@/src/components/home/TestimonialsSection';
import { DocumentMeta } from '@/src/components/seo/DocumentMeta';
import { usePortfolio } from '@/src/context/PortfolioContext';

export function HomePage() {
  const { bootstrap, isLoading, isError, refetchBootstrap } = usePortfolio();

  if (isLoading || !bootstrap) {
    return (
      <div className="min-h-screen pt-32 px-5 sm:px-8 max-w-7xl mx-auto space-y-8">
        <div className="h-6 w-48 bg-[#ECE8DF] rounded animate-pulse" />
        <div className="h-28 w-3/4 bg-[#ECE8DF] rounded-xl animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 h-64 bg-[#ECE8DF] rounded-2xl animate-pulse" />
          <div className="lg:col-span-5 h-96 bg-[#ECE8DF] rounded-2xl animate-pulse" />
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen pt-36 px-5 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#141413]">
          Unable to load portfolio data
        </h1>
        <button
          type="button"
          onClick={refetchBootstrap}
          className="px-5 py-2.5 rounded-lg bg-[#141413] text-white text-sm font-medium cursor-pointer"
        >
          Retry
        </button>
      </div>
    );
  }

  const featuredProjects = bootstrap.projects.filter((p) => p.featured);
  const showcaseProjects = featuredProjects.length > 0 ? featuredProjects : bootstrap.projects;

  return (
    <>
      <DocumentMeta
        title={bootstrap.settings.seoTitle}
        description={bootstrap.settings.seoDescription}
      />
      <HeroSection settings={bootstrap.settings} />
      <MarqueeSection items={bootstrap.settings.marqueeItems} />
      <ServicesSection services={bootstrap.services} />
      <AboutSection settings={bootstrap.settings} />
      <SkillsSection skills={bootstrap.skills} />
      <ProjectsShowcase projects={showcaseProjects} />
      <ClientLogosSection logos={bootstrap.clientLogos} />
      <TestimonialsSection testimonials={bootstrap.testimonials} />
      <BlogSection posts={bootstrap.blogPosts} />
      <ContactSection settings={bootstrap.settings} socialLinks={bootstrap.socialLinks} />
    </>
  );
}
