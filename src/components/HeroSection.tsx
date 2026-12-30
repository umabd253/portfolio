import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Play, VolumeX } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import type { Showreel } from '../types/project';

interface HeroSectionProps {
  showreel: Showreel | null;
  onWatchShowreel: () => void;
}

export function HeroSection({ showreel, onWatchShowreel }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 1.09]);
  const mediaY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const poster = showreel?.poster || '/images/showreel-poster.jpg';

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-4rem)] w-full items-center overflow-hidden bg-[#0a0a0c]"
    >
      {/* Looping muted showreel placeholder container */}
      <motion.div
        style={{ scale: mediaScale, y: mediaY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={poster}
          alt=""
          className="h-full w-full object-cover object-center opacity-58 animate-reel-drift will-change-transform"
        />

        {/* Subtle anamorphic electric cyan sheen sweep */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="animate-scan-sweep h-full w-1/3 bg-gradient-to-r from-transparent via-[#06b6d4]/14 to-transparent blur-2xl" />
        </div>

        {/* Cinema letterbox, cyan ambient glow & vignette grading */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_44%,rgba(6,182,212,0.14),transparent_48%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c]/80 via-[#0a0a0c]/45 to-[#0a0a0c]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/92 via-[#0a0a0c]/55 to-[#0a0a0c]/35" />
      </motion.div>

      {/* Static bottom dissolve pinned to section edge so glows/lines never clip on scroll */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-48 bg-[linear-gradient(to_bottom,transparent_0%,rgba(10,10,12,0.55)_45%,rgba(10,10,12,0.92)_82%,#0a0a0c_100%)] sm:h-56"
        aria-hidden="true"
      />

      {/* Main hero content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24"
      >
        <div className="max-w-3xl">
          {/* Telemetry eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3 font-mono-telemetry text-[11px] uppercase tracking-[0.16em] text-zinc-400"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#111115]/80 px-3 py-1 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-[#06b6d4] animate-telemetry-pulse" />
              <span className="text-zinc-200">Showreel {showreel?.year ?? '2026'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-zinc-400">
              <VolumeX className="h-3.5 w-3.5 text-zinc-500" />
              Muted Preview
            </span>
          </motion.div>

          {/* Bold headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-zinc-50 sm:text-6xl lg:text-[4.5rem]"
          >
            {SITE_CONFIG.role}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
          >
            {SITE_CONFIG.tagline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={onWatchShowreel}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#06b6d4] px-6 py-3.5 text-sm font-semibold text-[#050507] shadow-[0_0_32px_-8px_rgba(6,182,212,0.75)] transition-all duration-200 hover:bg-[#22d3ee] hover:shadow-[0_0_42px_-6px_rgba(6,182,212,0.9)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0c]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-black/12 transition-transform duration-200 group-hover:scale-110">
                <Play className="h-3 w-3 fill-current ml-0.5" />
              </span>
              Watch Showreel
            </button>

            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3.5 text-sm font-medium text-zinc-100 backdrop-blur-md transition-all duration-200 hover:border-white/30 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0c]"
            >
              View Selected Work
              <ArrowDownRight className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-white" />
            </a>
          </motion.div>
        </div>

        {/* Bottom hero telemetry strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.38 }}
          className="mt-16 flex flex-wrap items-center justify-between gap-4 pt-5 font-mono-telemetry text-[11px] uppercase tracking-[0.14em] text-zinc-500 sm:mt-24"
        >
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{SITE_CONFIG.location}</span>
          </div>
          <div className="flex items-center gap-2 text-zinc-400">
            <span className="h-px w-6 bg-[#06b6d4]" aria-hidden="true" />
            <span>Scroll to explore</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
