import { useEffect, useState } from 'react';
import type { PortfolioData, Project, Showreel } from '../types/project';

const DEFAULT_SHOWREEL: Showreel = {
  title: 'Showreel — 2026 Cut',
  year: '2026',
  duration: '01:08',
  format: '16:9 · 24fps',
  poster: '/images/showreel-poster.jpg',
  videoUrl: '',
  summary:
    'A fast-paced compilation of motion graphics, beat-synced short-form hooks, and cinematic color-graded sequences built for viewer retention.',
  tools: ['Premiere Pro 2026', 'After Effects 2026', 'Epidemic Sound', 'Sound Design'],
  highlights: [
    'Frame-accurate beat markers & rhythmic speed ramps',
    'Custom kinetic typography and minimalist telemetry overlays',
    'Layered risers, foley impacts, and sub-bass transitions',
  ],
};

function normalizeCategory(raw: string): Project['category'] {
  const value = raw.toLowerCase().trim();
  if (value === 'motion-graphics') {
    return 'motion-graphics';
  }
  // Map 'short-form', 'film-amv', and any legacy category into 'short-form'
  return 'short-form';
}

function normalizeProject(raw: Partial<Project>, index: number): Project {
  const rawCat = (raw.category ?? 'short-form').toLowerCase().trim();
  const category = normalizeCategory(rawCat);
  const categoryLabels: Record<Project['category'], string> = {
    'motion-graphics': 'Motion Graphics',
    'short-form': 'Short-Form',
  };

  const resolvedLabel =
    rawCat === 'film-amv' ? 'Short-Form' : (raw.categoryLabel ?? categoryLabels[category]);

  return {
    id: raw.id ?? `project-${index + 1}`,
    title: raw.title ?? 'Untitled Edit',
    category,
    categoryLabel: resolvedLabel,
    year: String(raw.year ?? '2026'),
    duration: raw.duration ?? '00:30',
    format: raw.format ?? '16:9 · 24fps',
    client: raw.client ?? 'Personal Edit',
    role: raw.role ?? 'Editor & Motion Designer',
    thumbnail: raw.thumbnail ?? '/images/showreel-poster.jpg',
    videoUrl: raw.videoUrl ?? '',
    youtubeId: raw.youtubeId,
    vimeoId: raw.vimeoId,
    summary: raw.summary ?? '',
    tools: Array.isArray(raw.tools) ? raw.tools : [],
    highlights: Array.isArray(raw.highlights) ? raw.highlights : [],
    featured: Boolean(raw.featured),
  };
}

export function usePortfolioData() {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch('/projects.json', { signal: controller.signal });
        if (!res.ok) {
          throw new Error(`Failed to load projects.json (${res.status})`);
        }
        const json = await res.json();

        // Supports either { showreel, projects: [...] } or a plain array [...]
        if (Array.isArray(json)) {
          setData({
            showreel: DEFAULT_SHOWREEL,
            projects: json.map((item, idx) => normalizeProject(item, idx)),
          });
        } else {
          setData({
            showreel: { ...DEFAULT_SHOWREEL, ...(json?.showreel ?? {}) },
            projects: Array.isArray(json?.projects)
              ? json.projects.map((item: Partial<Project>, idx: number) => normalizeProject(item, idx))
              : [],
          });
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError((err as Error).message || 'Could not load portfolio projects.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    load();
    return () => controller.abort();
  }, []);

  return { data, loading, error };
}
