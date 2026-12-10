import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ClipReveal, FadeUp } from '@/src/components/motion/Reveal';
import { AnimatedButton } from '@/src/components/ui/AnimatedButton';
import { SafeMedia } from '@/src/components/ui/SafeMedia';
import { usePortfolio } from '@/src/context/PortfolioContext';
import { MOTION_EASE } from '@/src/lib/motionConfig';
import type { Project } from '@/src/types/portfolio';

export function ProjectsShowcase({ projects }: { projects: Project[] }) {
  const { setCursorState } = usePortfolio();
  const displayProjects = projects.slice(0, 4);

  return (
    <section className="py-20 sm:py-28 bg-[#F2EFE9] border-t border-[#E3DFD7]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-xs font-medium text-[var(--accent)] mb-3">04. Selected Portfolio</p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#141413] max-w-2xl">
              Production platforms & interactive architectures
            </h2>
          </div>
          <AnimatedButton to="/projects" variant="primary">
            View All Projects
          </AnimatedButton>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
          {displayProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2, ease: MOTION_EASE.settle }}
              className="group"
            >
              <Link
                to={`/projects/${project.slug}`}
                onMouseEnter={() => setCursorState('project', 'View Case')}
                onMouseLeave={() => setCursorState('default')}
                className="block"
              >
                <ClipReveal delay={idx * 0.06}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#ECE8DF] border border-[#E3DFD7]">
                    <SafeMedia
                      src={project.coverImage}
                      alt={project.title}
                      fallbackTitle={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <span className="text-xs font-medium text-white inline-flex items-center gap-1.5">
                        <span>{project.impactMetric || 'Read full architectural case study'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </ClipReveal>

                <div className="mt-5 space-y-2">
                  {/* Unboxed editorial metadata */}
                  <div className="flex items-center gap-2 text-xs text-[#5C5A55]">
                    <span className="text-[var(--accent)] font-medium">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-tabular">{project.projectDate}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#141413] group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      className="w-5 h-5 text-[#141413] shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-sm text-[#5C5A55] leading-relaxed line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
