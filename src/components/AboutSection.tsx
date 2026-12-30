import { motion } from 'framer-motion';
import { AudioWaveform, Box, Download, Film, Layers, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const ABOUT_INFO = [
  {
    label: 'EXPERIENCE',
    value: 'Freelance Video Editor — Instagram Creators',
  },
  {
    label: 'AVAILABILITY',
    value: 'Open for freelance edits & agency roles',
  },
  {
    label: 'LOCATION',
    value: 'Mumbai, India — Open to relocation',
  },
];

const CORE_TOOLKIT = [
  {
    name: 'Adobe Premiere Pro 2026',
    detail: 'Offline / Online Cut & Color',
    Icon: Film,
  },
  {
    name: 'After Effects 2026',
    detail: 'Motion Graphics & Compositing',
    Icon: Layers,
  },
  {
    name: 'AI Workflows & Tools',
    detail: 'ChatGPT, Gemini, Claude & Midjourney',
    Icon: Sparkles,
  },
  {
    name: '3D & Real-Time',
    detail: 'Maya, Houdini & Unreal Engine',
    Icon: Box,
  },
  {
    name: 'Sound Design & Audio',
    detail: 'SFX Layering, Mixing & Pacing (Epidemic Sound, Myinstants & Mirelo Studio)',
    Icon: AudioWaveform,
    spanFull: true,
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-16 overflow-hidden bg-[#0a0a0c] pt-20 pb-24 sm:pt-24 sm:pb-28"
    >
      {/* Atmospheric cinema background matching HeroSection */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Deep radial teal/cyan ambient glows */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_76%_36%,rgba(6,182,212,0.14),transparent_68%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_48%_52%_at_54%_52%,rgba(6,182,212,0.085),transparent_72%)]" />

        {/* Soft wide heavily blurred radial ambient glow (no sharp edges) */}
        <div className="pointer-events-none absolute -right-32 top-1/2 h-[640px] w-[860px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.12)_0%,rgba(6,182,212,0.045)_38%,transparent_72%)] blur-3xl" />

        {/* Subtle low-opacity film-grain texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 240 240' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'repeat',
            backgroundSize: '180px 180px',
          }}
        />

        {/* Smooth top & bottom border vignette fade into pure #0a0a0c */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#0a0a0c_0%,transparent_24%,transparent_76%,#0a0a0c_100%)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0c]/75 via-transparent to-[#0a0a0c]/40" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Short bio column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5 font-mono-telemetry text-[11px] uppercase tracking-[0.18em] text-zinc-500">
              <span className="h-px w-6 bg-[#06b6d4]" aria-hidden="true" />
              <span>About &amp; Toolkit</span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-zinc-50 sm:text-4xl">
              Edits that hold attention.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              I’m Umar Abdullah, a video editor and motion graphics artist. I cut beat-synced
              short-form reels, high-contrast film edits, and kinetic motion graphics with custom
              sound design—built to keep viewers watching past the first three seconds.
            </p>

            {/* CV download */}
            <div className="mt-7 pb-4 lg:pb-2">
              <a
                href={SITE_CONFIG.resumeUrl}
                download
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-100 transition-all duration-200 hover:border-[#06b6d4]/60 hover:bg-[#06b6d4]/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0a0c]"
              >
                <Download className="h-4 w-4 text-[#06b6d4] transition-transform duration-200 group-hover:translate-y-0.5" />
                Download CV
                <span className="font-mono-telemetry text-[11px] text-zinc-500">PDF</span>
              </a>
            </div>
          </motion.div>

          {/* Experience + Core toolkit strip */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 lg:col-span-6"
          >
            {/* Info rows */}
            <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-[#0e0f12]/80 backdrop-blur-sm">
              {ABOUT_INFO.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <span className="font-mono-telemetry text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                    {item.label}
                  </span>
                  <span className="text-sm font-medium text-zinc-100">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Toolkit grid */}
            <div>
              <p className="mb-3 font-mono-telemetry text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                Core Toolkit
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {CORE_TOOLKIT.map(({ name, detail, Icon, spanFull }) => (
                  <div
                    key={name}
                    className={`rounded-xl border border-white/[0.08] bg-[#0e0f12]/80 p-4 backdrop-blur-sm transition-colors duration-200 hover:border-white/15${
                      spanFull ? ' md:col-span-2' : ''
                    }`}
                  >
                    <Icon className="h-4 w-4 text-[#06b6d4]" aria-hidden="true" />
                    <p className="mt-3 font-display text-sm font-semibold leading-snug text-zinc-100">
                      {name}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">{detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
