export type CategoryId = 'all' | 'motion-graphics' | 'short-form';

export interface ProjectCategory {
  id: CategoryId;
  label: string;
}

export const CATEGORIES: readonly ProjectCategory[] = [
  { id: 'all', label: 'All' },
  { id: 'motion-graphics', label: 'Motion Graphics' },
  { id: 'short-form', label: 'Short-Form' },
] as const;

export interface Project {
  id: string;
  title: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  year: string;
  duration: string;
  format: string;
  client: string;
  role: string;
  thumbnail: string;
  videoUrl: string;
  youtubeId?: string;
  vimeoId?: string;
  summary: string;
  tools: string[];
  highlights: string[];
  featured?: boolean;
}

export interface Showreel {
  title: string;
  year: string;
  duration: string;
  format: string;
  poster: string;
  videoUrl: string;
  summary: string;
  tools: string[];
  highlights: string[];
}

export interface PortfolioData {
  showreel: Showreel;
  projects: Project[];
}
