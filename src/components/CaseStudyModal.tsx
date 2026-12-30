import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Clapperboard, ExternalLink, X } from 'lucide-react';
import type { Project, Showreel } from '../types/project';
import { resolveVideoEmbed } from '../utils/videoEmbed';

export type ModalTarget =
  | { kind: 'showreel'; showreel: Showreel }
  | { kind: 'project'; project: Project };

interface CaseStudyModalProps {
  target: ModalTarget | null;
  onClose: () => void;
  onNavigateProject?: (direction: 'prev' | 'next') => void;
  canNavigate?: boolean;
}

export function CaseStudyModal({
  target,
  onClose,
  onNavigateProject,
  canNavigate = false,
}: CaseStudyModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!target) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (canNavigate && onNavigateProject) {
        if (e.key === 'ArrowRight') onNavigateProject('next');
        if (e.key === 'ArrowLeft') onNavigateProject('prev');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [target, onClose, onNavigateProject, canNavigate]);

  const title = target ? (target.kind === 'showreel' ? target.showreel.title : target.project.title) : '';
  const videoUrl = target
    ? target.kind === 'showreel'
      ? target.showreel.videoUrl
      : target.project.videoUrl
    : '';
  const poster = target
    ? target.kind === 'showreel'
      ? target.showreel.poster
      : target.project.thumbnail
    : '';
  const categoryLabel = target
    ? target.kind === 'showreel'
      ? 'Showreel'
      : target.project.categoryLabel
    : '';
  const year = target ? (target.kind === 'showreel' ? target.showreel.year : target.project.year) : '';
  const duration = target
    ? target.kind === 'showreel'
      ? target.showreel.duration
      : target.project.duration
    : '';
  const format = target
    ? target.kind === 'showreel'
      ? target.showreel.format
      : target.project.format
    : '';
  const role = target
    ? target.kind === 'showreel'
      ? 'Lead Editor & Motion Graphics Artist'
      : target.project.role
    : '';
  const client = target
    ? target.kind === 'showreel'
      ? 'Umar Abdullah (@wannbe_u)'
      : target.project.client
    : '';
  const summary = target
    ? target.kind === 'showreel'
      ? target.showreel.summary
      : target.project.summary
    : '';
  const tools = target ? (target.kind === 'showreel' ? target.showreel.tools : target.project.tools) : [];
  const highlights = target
    ? target.kind === 'showreel'
      ? target.showreel.highlights
      : target.project.highlights
    : [];

  const youtubeId = target && target.kind === 'project' ? target.project.youtubeId : undefined;
  const vimeoId = target && target.kind === 'project' ? target.project.vimeoId : undefined;
  const embed = resolveVideoEmbed(videoUrl, youtubeId, vimeoId);

  return (
    <AnimatePresence>
      {target && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82 backdrop-blur-md"
          />

          {/* Modal container */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0f0f13] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)]"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-3.5 sm:px-6">
              <div className="flex min-w-0 items-center gap-3 font-mono-telemetry text-[11px] uppercase tracking-[0.14em]">
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#06b6d4]/35 bg-[#06b6d4]/10 px-2.5 py-0.5 text-[#67e8f9]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4]" aria-hidden="true" />
                  {categoryLabel}
                </span>
                <span className="truncate text-zinc-500">
                  {year} · {duration} · {format}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {canNavigate && onNavigateProject && (
                  <>
                    <button
                      type="button"
                      onClick={() => onNavigateProject('prev')}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:border-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
                      aria-label="Previous project"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateProject('next')}
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] text-zinc-400 transition-colors hover:border-white/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
                      aria-label="Next project"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/[0.08] text-zinc-300 transition-colors hover:border-[#06b6d4]/60 hover:bg-[#06b6d4]/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable modal content */}
            <div className="overflow-y-auto">
              {/* Responsive video embed / placeholder */}
              <div className="relative bg-black">
                {embed.kind === 'iframe' && embed.provider === 'Instagram' ? (
                  <div className="flex justify-center bg-[#09090b] py-6">
                    <div className="w-full max-w-[400px] overflow-hidden rounded-xl border border-white/[0.08] bg-black">
                      <iframe
                        src={embed.src}
                        title={title}
                        className="h-[520px] w-full"
                        loading="lazy"
                        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                  </div>
                ) : embed.kind === 'iframe' ? (
                  <div className="aspect-video w-full">
                    <iframe
                      src={embed.src}
                      title={title}
                      className="h-full w-full"
                      loading="lazy"
                      allow={
                        embed.provider === 'Vimeo'
                          ? 'autoplay; fullscreen; picture-in-picture'
                          : 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                      }
                      allowFullScreen
                    />
                  </div>
                ) : embed.kind === 'video' ? (
                  <div className="aspect-video w-full bg-black">
                    <video
                      src={embed.src}
                      poster={poster}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      className="h-full w-full rounded-lg object-contain"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0a0a0c]">
                    <img
                      src={poster}
                      alt={title}
                      className="h-full w-full object-cover opacity-40"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f13] via-[#0a0a0c]/55 to-[#0a0a0c]/50" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                      <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#06b6d4]/40 bg-[#06b6d4]/10 text-[#67e8f9] backdrop-blur-md">
                        <Clapperboard className="h-6 w-6" />
                      </span>
                      <p className="font-display text-lg font-semibold text-zinc-100">
                        Video Embed Ready
                      </p>
                      <p className="mt-1.5 max-w-md text-xs leading-relaxed text-zinc-400 sm:text-sm">
                        Paste a YouTube, Vimeo, or Instagram Reel link into{' '}
                        <code className="font-mono-telemetry text-zinc-200">videoUrl</code> inside{' '}
                        <code className="font-mono-telemetry text-zinc-200">public/projects.json</code>{' '}
                        to stream this cut directly here.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Case study details */}
              <div className="grid gap-8 p-6 sm:grid-cols-12 sm:p-8">
                {/* Main narrative */}
                <div className="sm:col-span-7">
                  <h2
                    id="case-study-modal-title"
                    className="font-display text-2xl font-bold tracking-[-0.02em] text-zinc-50 sm:text-3xl"
                  >
                    {title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                    {summary}
                  </p>

                  {highlights.length > 0 && (
                    <div className="mt-7">
                      <h3 className="font-mono-telemetry text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                        Key Highlights &amp; Creative Focus
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-relaxed text-zinc-300"
                          >
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#06b6d4]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Metadata sidebar */}
                <div className="space-y-6 border-t border-white/[0.08] pt-6 sm:col-span-5 sm:border-l sm:border-t-0 sm:pl-7 sm:pt-0">
                  <dl className="grid grid-cols-2 gap-4 sm:grid-cols-1">
                    <div>
                      <dt className="font-mono-telemetry text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Role
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-zinc-100">{role}</dd>
                    </div>
                    <div>
                      <dt className="font-mono-telemetry text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Context
                      </dt>
                      <dd className="mt-1 text-sm font-medium text-zinc-100">{client}</dd>
                    </div>
                  </dl>

                  {tools.length > 0 && (
                    <div>
                      <h3 className="font-mono-telemetry text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                        Tools &amp; Techniques
                      </h3>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-200"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {videoUrl.trim() !== '' && (
                    <a
                      href={videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium text-zinc-300 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white hover:decoration-[#06b6d4]"
                    >
                      Open original link
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
