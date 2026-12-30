# Umar Abdullah (`@wannbe_u`) — Portfolio Website

A sleek, dark-mode portfolio built with **Vite + React + TypeScript + Tailwind CSS v4 + Framer Motion** featuring dynamic JSON project loading, `?focus=` URL filtering, subtle film-grain texture, crimson telemetry accents, and responsive video embed modals.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Editing Portfolio Content

### 1. Add or Update Projects (`public/projects.json`)
All projects and showreel metadata load dynamically from `public/projects.json` — no component edits required.

```json
{
  "id": "unique-slug",
  "title": "Project Title",
  "category": "short-form",
  "categoryLabel": "Short-Form",
  "year": "2026",
  "duration": "00:34",
  "format": "9:16 · 60fps",
  "client": "Client or Personal",
  "role": "Video Editor & Sound Designer",
  "thumbnail": "/images/your-thumb.jpg",
  "videoUrl": "https://www.youtube.com/watch?v=YOUR_ID",
  "summary": "Brief breakdown of pacing, style, and goals.",
  "tools": ["Premiere Pro 2026", "After Effects 2026", "Sound Design"],
  "highlights": ["Highlight 1", "Highlight 2"]
}
```

Supported `category` values: `motion-graphics`, `short-form`, `film-amv`.  
Supported `videoUrl` providers: **YouTube** (standard, `youtu.be`, `shorts`, `embed`), **Vimeo**, **Instagram** (`/reel/`, `/p/`, `/tv/`), direct `.mp4`/`.webm` links, or leave `""` to show the clean placeholder state.

### 2. Shareable Category Links (`?focus=`)
Link directly to a filtered view:
- `/?focus=motion-graphics`
- `/?focus=short-form`
- `/?focus=film-amv`

### 3. Update Profile, Email & Toolkit (`src/config/site.ts`)
Replace the placeholder email (`umar@wannbeu.studio`), bio, experience, or toolkit entries in `src/config/site.ts`.

### 4. Replace CV (`public/resume.pdf`)
Overwrite `public/resume.pdf` with your latest formatted resume (the **Download CV** button points directly to `/resume.pdf`).

## Deploy

- **Netlify**: Push this repo to GitHub and connect on Netlify (`netlify.toml` is pre-configured with `npm run build`, publish dir `dist`, and SPA rewrites).
- **Vercel**: Import this repo in Vercel (`vercel.json` is pre-configured while preserving `/projects.json`, `/resume.pdf`, and `/images/*`).
