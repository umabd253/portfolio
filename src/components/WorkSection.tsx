import { AnimatePresence, motion } from 'framer-motion';
import { CATEGORIES, type CategoryId, type Project } from '../types/project';
import { ProjectCard } from './ProjectCard';

interface WorkSectionProps {
  projects: Project[];
  loading: boolean;
  error: string | null;
  activeCategory: CategoryId;
  onSelectCategory: (category: CategoryId) => void;
  onSelectProject: (project: Project, triggerEl: HTMLButtonElement | null) => void;
}

export function WorkSection({
  projects,
  loading,
  error,
  activeCategory,
  onSelectCategory,
  onSelectProject,
}: WorkSectionProps) {
  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="work" className="relative scroll-mt-16 bg-[#0a0a0c] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section header + filters */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-2.5 font-mono-telemetry text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              <span className="h-px w-6 bg-[#06b6d4]" aria-hidden="true" />
              <span>Selected Work</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-zinc-50 sm:text-4xl">
              Featured Work.
            </h2>
          </div>

          {/* Category filter pills synced with ?focus= */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-[#111115] p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] ${
                    isActive ? 'text-[#050507] font-semibold' : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-category-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#06b6d4] shadow-[0_0_12px_-4px_rgba(6,182,212,0.45)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 whitespace-nowrap">{category.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Loading skeleton */}
        {loading && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-white/[0.06] bg-[#111115]"
              >
                <div className="aspect-[16/10] w-full animate-pulse bg-white/[0.04]" />
                <div className="space-y-3 p-5">
                  <div className="h-5 w-2/3 animate-pulse rounded bg-white/[0.05]" />
                  <div className="h-3 w-1/3 animate-pulse rounded bg-white/[0.04]" />
                  <div className="flex gap-2 pt-2">
                    <div className="h-6 w-20 animate-pulse rounded bg-white/[0.04]" />
                    <div className="h-6 w-24 animate-pulse rounded bg-white/[0.04]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="mt-12 rounded-2xl border border-[#06b6d4]/30 bg-[#06b6d4]/[0.06] p-8 text-center">
            <p className="font-display text-lg font-semibold text-zinc-100">
              Unable to load project catalog
            </p>
            <p className="mt-2 text-sm text-zinc-400">{error}</p>
          </div>
        )}

        {/* Empty filter state */}
        {!loading && !error && filteredProjects.length === 0 && (
          <div className="mt-12 rounded-2xl border border-white/[0.08] bg-[#111115] p-12 text-center">
            <p className="font-display text-lg font-semibold text-zinc-100">
              No edits in this category yet.
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              Try switching filters or add an entry to{' '}
              <code className="font-mono-telemetry text-zinc-200">public/projects.json</code>.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="mt-6 cursor-pointer rounded-full border border-white/15 px-5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-[#06b6d4] hover:text-white"
            >
              Show All Projects
            </button>
          </div>
        )}

        {/* Project grid */}
        {!loading && !error && filteredProjects.length > 0 && (
          <motion.div
            layout
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={onSelectProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
