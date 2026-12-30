export type EmbedInfo =
  | { kind: 'iframe'; provider: 'YouTube' | 'Vimeo' | 'Instagram'; src: string; isVertical?: boolean }
  | { kind: 'video'; provider: 'Direct'; src: string }
  | { kind: 'placeholder' };

/**
 * Converts common YouTube, Vimeo, Instagram, or direct video URLs
 * into responsive embed players. Returns `placeholder` when empty or unsupported.
 */
export function resolveVideoEmbed(
  rawUrl?: string | null,
  youtubeId?: string | null,
  vimeoId?: string | null
): EmbedInfo {
  const explicitVimeoId = (vimeoId ?? '').trim();
  if (explicitVimeoId) {
    return {
      kind: 'iframe',
      provider: 'Vimeo',
      src: `https://player.vimeo.com/video/${encodeURIComponent(explicitVimeoId)}?autoplay=1&title=0&byline=0&portrait=0`,
    };
  }

  const explicitYoutubeId = (youtubeId ?? '').trim();
  if (explicitYoutubeId) {
    return {
      kind: 'iframe',
      provider: 'YouTube',
      src: `https://www.youtube.com/embed/${encodeURIComponent(explicitYoutubeId)}?autoplay=1&mute=0&controls=1&rel=0`,
    };
  }

  const url = (rawUrl ?? '').trim();
  if (!url) {
    return { kind: 'placeholder' };
  }

  // Direct video files (for optional lightweight remote MP4/WebM links)
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: 'video', provider: 'Direct', src: url };
  }

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return { kind: 'placeholder' };
  }

  const host = parsed.hostname.replace(/^www\./, '').toLowerCase();
  const path = parsed.pathname;

  // YouTube (watch, youtu.be, shorts, embed)
  if (host === 'youtu.be') {
    const id = path.split('/').filter(Boolean)[0];
    if (id) {
      return {
        kind: 'iframe',
        provider: 'YouTube',
        src: `https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&mute=0&controls=1&rel=0`,
      };
    }
  }

  if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    const v = parsed.searchParams.get('v');
    if (v) {
      return {
        kind: 'iframe',
        provider: 'YouTube',
        src: `https://www.youtube.com/embed/${encodeURIComponent(v)}?autoplay=1&mute=0&controls=1&rel=0`,
      };
    }

    const shortMatch = path.match(/^\/shorts\/([^/?#]+)/);
    if (shortMatch?.[1]) {
      return {
        kind: 'iframe',
        provider: 'YouTube',
        src: `https://www.youtube.com/embed/${encodeURIComponent(shortMatch[1])}?autoplay=1&mute=0&controls=1&rel=0`,
        isVertical: true,
      };
    }

    const embedMatch = path.match(/^\/embed\/([^/?#]+)/);
    if (embedMatch?.[1]) {
      return {
        kind: 'iframe',
        provider: 'YouTube',
        src: `https://www.youtube.com/embed/${encodeURIComponent(embedMatch[1])}?autoplay=1&mute=0&controls=1&rel=0`,
      };
    }
  }

  // Vimeo (vimeo.com/123456, vimeo.com/123456/hash, player.vimeo.com/video/123456)
  if (host === 'vimeo.com') {
    const match = path.match(/^\/(\d+)(?:\/([a-zA-Z0-9]+))?/);
    if (match?.[1]) {
      const hashParam = match[2] ? `&h=${encodeURIComponent(match[2])}` : '';
      return {
        kind: 'iframe',
        provider: 'Vimeo',
        src: `https://player.vimeo.com/video/${encodeURIComponent(match[1])}?autoplay=1&title=0&byline=0&portrait=0${hashParam}`,
      };
    }
  }

  if (host === 'player.vimeo.com') {
    return {
      kind: 'iframe',
      provider: 'Vimeo',
      src: url,
    };
  }

  // Instagram (/reel/, /p/, /tv/)
  if (host === 'instagram.com') {
    const igMatch = path.match(/^\/(reel|p|tv)\/([^/?#]+)/);
    if (igMatch?.[1] && igMatch[2]) {
      return {
        kind: 'iframe',
        provider: 'Instagram',
        src: `https://www.instagram.com/${igMatch[1]}/${encodeURIComponent(igMatch[2])}/embed/captioned/`,
        isVertical: true,
      };
    }
  }

  return { kind: 'placeholder' };
}
