import type {ContentType, SourcePlatform} from '../types/library';

const TRACKING_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
  'igsh',
  'igshid',
  'si',
  'feature',
  'ref',
  'ref_src',
  's',
];

export function ensureHttpProtocol(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

export function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(ensureHttpProtocol(raw));
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isSafeMediaSrc(src: string | null | undefined): boolean {
  if (!src) return false;
  if (src.startsWith('/src/assets/') || src.startsWith('/assets/')) return true;
  try {
    const parsed = new URL(src);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizeUrl(raw: string): string {
  const withProto = ensureHttpProtocol(raw);
  try {
    const url = new URL(withProto);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return raw.trim().toLowerCase();
    }

    const host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');

    // Normalise YouTube links to canonical watch or shorts URL
    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      if (id) return `https://youtube.com/watch?v=${id}`;
    }
    if (host === 'youtube.com' || host === 'music.youtube.com') {
      if (url.pathname.startsWith('/shorts/')) {
        const id = url.pathname.split('/').filter(Boolean)[1];
        if (id) return `https://youtube.com/shorts/${id}`;
      }
      if (url.pathname.startsWith('/embed/')) {
        const id = url.pathname.split('/').filter(Boolean)[1];
        if (id) return `https://youtube.com/watch?v=${id}`;
      }
      const v = url.searchParams.get('v');
      if (v) return `https://youtube.com/watch?v=${v}`;
    }

    // Normalise Instagram Reels links
    if (host === 'instagram.com') {
      const parts = url.pathname.split('/').filter(Boolean);
      const reelIdx = parts.findIndex((p) => p === 'reel' || p === 'reels' || p === 'p');
      if (reelIdx !== -1 && parts[reelIdx + 1]) {
        return `https://instagram.com/reel/${parts[reelIdx + 1]}`;
      }
    }

    for (const key of TRACKING_PARAMS) {
      url.searchParams.delete(key);
    }
    url.hash = '';
    const cleanPath = url.pathname.replace(/\/+$/, '') || '';
    const sortedParams = [...url.searchParams.entries()].sort(([a], [b]) => a.localeCompare(b));
    const query = sortedParams.length
      ? `?${sortedParams.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&')}`
      : '';

    return `https://${host}${cleanPath}${query}`;
  } catch {
    return raw.trim().toLowerCase();
  }
}

export function detectPlatformAndType(raw: string): {
  sourcePlatform: SourcePlatform;
  contentType: ContentType;
  hostname: string;
  isYouTubeShort: boolean;
} {
  try {
    const url = new URL(ensureHttpProtocol(raw));
    const host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
    if (host === 'youtu.be' || host === 'youtube.com' || host === 'music.youtube.com') {
      return {
        sourcePlatform: 'youtube',
        contentType: 'video',
        hostname: 'YouTube',
        isYouTubeShort: url.pathname.startsWith('/shorts/'),
      };
    }
    if (host === 'instagram.com') {
      return {
        sourcePlatform: 'instagram',
        contentType: 'reel',
        hostname: 'Instagram',
        isYouTubeShort: false,
      };
    }
    return {
      sourcePlatform: 'web',
      contentType: 'blog',
      hostname: host,
      isYouTubeShort: false,
    };
  } catch {
    return {
      sourcePlatform: 'web',
      contentType: 'blog',
      hostname: 'Web',
      isYouTubeShort: false,
    };
  }
}

export function getDisplayDomain(raw: string): string {
  try {
    const url = new URL(ensureHttpProtocol(raw));
    return url.hostname.replace(/^www\./i, '');
  } catch {
    return raw;
  }
}
