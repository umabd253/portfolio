import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import type { Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project, triggerEl: HTMLButtonElement | null) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.05, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full"
    >
      <button
        type="button"
        onClick={(e) => onSelect(project, e.currentTarget)}
        className="project-card-surface group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111115] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0c]"
        aria-label={`Open case study for ${project.title}`}
      >
        {/* Thumbnail frame */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0d0d11]">
          <img
            src={project.thumbnail}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111115]/90 via-transparent to-[#0a0a0c]/30 opacity-85 transition-opacity duration-300 group-hover:opacity-70" />

          {/* Top-left category tag */}
          <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0a0a0c]/75 px-2.5 py-1 font-mono-telemetry text-[10px] uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-md">
              <span className="h-1 w-1 rounded-full bg-[#06b6d4]" aria-hidden="true" />
              {project.categoryLabel}
            </span>
          </div>

          {/* Top-right duration badge */}
          <span className="absolute right-3.5 top-3.5 rounded-full border border-white/10 bg-[#0a0a0c]/75 px-2.5 py-1 font-mono-telemetry text-[10px] tracking-[0.1em] text-zinc-300 backdrop-blur-md">
            {project.duration}
          </span>

          {/* Centered hover play affordance */}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            aria-hidden="true"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#0a0a0c]/70 text-white shadow-[0_0_28px_rgba(6,182,212,0.55)] backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
              <Play className="ml-0.5 h-4 w-4 fill-current" />
            </span>
          </div>
        </div>

        {/* Metadata body */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-semibold tracking-[-0.015em] text-zinc-100 transition-colors group-hover:text-white">
              {project.title}
            </h3>
            <div className="flex shrink-0 items-center gap-1.5 pt-0.5 font-mono-telemetry text-xs text-zinc-500">
              <span>{project.year}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-600 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#06b6d4]" />
            </div>
          </div>

          <p className="mt-1.5 font-mono-telemetry text-[11px] uppercase tracking-[0.1em] text-zinc-500">
            {project.format}
          </p>

          {/* Tools row */}
          <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
            {project.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[11px] font-medium text-zinc-300"
              >
                {tool}
              </span>
            ))}
            {project.tools.length > 3 && (
              <span className="rounded-md border border-white/[0.06] bg-transparent px-2 py-1 font-mono-telemetry text-[10px] text-zinc-500">
                +{project.tools.length - 3}
              </span>
            )}
          </div>
        </div>
      </button>
    </motion.article>
  );
}
