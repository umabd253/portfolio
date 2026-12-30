import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Instagram, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <footer id="contact" className="relative scroll-mt-16 bg-[#0a0a0c]">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            {/* Status indicator */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#06b6d4]/30 bg-[#06b6d4]/[0.08] px-3.5 py-1.5">
              <span
                className="h-2 w-2 rounded-full bg-[#06b6d4] animate-telemetry-pulse"
                aria-hidden="true"
              />
              <span className="font-mono-telemetry text-[11px] uppercase tracking-[0.12em] text-zinc-200">
                {SITE_CONFIG.availability}
              </span>
            </div>

            <h2 className="mt-5 max-w-xl font-display text-3xl font-bold tracking-[-0.025em] text-zinc-50 sm:text-5xl">
              Let&apos;s cut something worth replaying.
            </h2>
          </div>

          {/* Direct actions */}
          <div className="flex flex-wrap items-center gap-3 lg:justify-end">
            <div className="inline-flex h-12 w-fit items-center gap-1 rounded-full border border-[#06b6d4]/45 bg-[#06b6d4]/10 p-1 pl-1.5 pr-1.5 transition-colors duration-200 hover:border-[#06b6d4]/75 hover:bg-[#06b6d4]/[0.14]">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex h-full items-center gap-2.5 rounded-full px-3.5 text-sm font-medium text-zinc-50 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#06b6d4]" />
                <span className="whitespace-nowrap">{SITE_CONFIG.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-zinc-300 transition-colors hover:bg-[#06b6d4]/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
                aria-label={copied ? 'Email copied' : 'Copy email address'}
                title={copied ? 'Copied!' : 'Copy email'}
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 w-fit items-center gap-2 rounded-full border border-white/12 bg-[#111115] px-5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
            >
              <Instagram className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-white" />
              <span className="whitespace-nowrap">{SITE_CONFIG.instagramHandle}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>

            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 w-fit items-center gap-2 rounded-full border border-white/12 bg-[#111115] px-5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.06] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06b6d4]"
            >
              <Linkedin className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-white" />
              <span className="whitespace-nowrap">{SITE_CONFIG.linkedinLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </div>
        </div>

        {/* Bottom sign-off bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 pt-6 font-mono-telemetry text-[11px] uppercase tracking-[0.14em] text-zinc-500 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.name} · {SITE_CONFIG.handle}
          </span>
          <span>{SITE_CONFIG.location} · Built for speed &amp; clarity</span>
        </div>
      </div>
    </footer>
  );
}
