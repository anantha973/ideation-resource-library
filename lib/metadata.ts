import dns from 'node:dns/promises';
import net from 'node:net';

const MAX_HTML_BYTES = 512 * 1024;
const FETCH_TIMEOUT_MS = 5000;

export interface ExtractedMetadata {
  title: string;
  description: string;
  creator: string;
  thumbnailUrl: string | null;
  durationOrReadTime: string | null;
  sourcePlatform: 'youtube' | 'instagram' | 'web';
  contentType: 'video' | 'reel' | 'blog';
  siteName: string;
}

export interface MetadataResponsePayload {
  ok: boolean;
  extractionStatus?: 'success' | 'partial' | 'fallback';
  message?: string;
  metadata?: ExtractedMetadata;
  error?: string;
}

function isPrivateOrRestrictedIPv4(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
  if (a === 127) return true; // loopback 127.0.0.0/8
  if (a === 169 && b === 254) return true; // link-local / cloud metadata 169.254.0.0/16
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 192 && b === 0 && parts[2] === 2) return true;
  if (a === 198 && (b === 18 || b === 19)) return true; // benchmark
  if (a >= 224) return true; // multicast & reserved
  return false;
}

function isPrivateOrRestrictedIPv6(ip: string): boolean {
  const lower = ip.toLowerCase();
  if (lower === '::1' || lower === '::') return true;
  if (lower.startsWith('fc') || lower.startsWith('fd')) return true;
  if (
    lower.startsWith('fe8') ||
    lower.startsWith('fe9') ||
    lower.startsWith('fea') ||
    lower.startsWith('feb')
  ) {
    return true;
  }
  if (lower.startsWith('ff')) return true;
  if (lower.startsWith('::ffff:')) {
    const mapped = lower.slice(7);
    if (net.isIPv4(mapped)) return isPrivateOrRestrictedIPv4(mapped);
  }
  return false;
}

function isRestrictedIp(ip: string): boolean {
  const kind = net.isIP(ip);
  if (kind === 4) return isPrivateOrRestrictedIPv4(ip);
  if (kind === 6) return isPrivateOrRestrictedIPv6(ip);
  return true;
}

export async function assertSafePublicUrl(rawUrl: string): Promise<URL> {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Invalid URL format');
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Only http and https URLs are supported');
  }

  const host = parsed.hostname.toLowerCase();
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    throw new Error('Local or internal hostnames are not permitted');
  }

  if (net.isIP(host)) {
    if (isRestrictedIp(host)) {
      throw new Error('Private or restricted network addresses are not permitted');
    }
    return parsed;
  }

  const records = await dns.lookup(host, {all: true});
  if (!records.length) {
    throw new Error('Hostname could not be resolved');
  }
  for (const rec of records) {
    if (isRestrictedIp(rec.address)) {
      throw new Error('Resolved address is in a restricted network range');
    }
  }

  return parsed;
}

async function safeFetchWithRedirects(url: URL, accept: string, maxRedirects = 2): Promise<Response> {
  let current = url;
  for (let hop = 0; hop <= maxRedirects; hop++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
    try {
      const res = await fetch(current.toString(), {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'LibraryResourceBot/1.0 (+personal-library)',
          Accept: accept,
        },
      });

      if (res.status >= 300 && res.status < 400) {
        const location = res.headers.get('location');
        if (!location || hop === maxRedirects) {
          return res;
        }
        const nextUrl = new URL(location, current);
        current = await assertSafePublicUrl(nextUrl.toString());
        continue;
      }

      return res;
    } finally {
      clearTimeout(timer);
    }
  }
  throw new Error('Too many redirects');
}

async function readLimitedText(res: Response, maxBytes: number): Promise<string> {
  if (!res.body) return '';
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const {done, value} = await reader.read();
    if (done) break;
    if (!value) continue;
    const remaining = maxBytes - total;
    if (remaining <= 0) break;
    chunks.push(value.byteLength > remaining ? value.subarray(0, remaining) : value);
    total += value.byteLength;
    if (total >= maxBytes) {
      await reader.cancel();
      break;
    }
  }

  return Buffer.concat(chunks).toString('utf8');
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/&#([0-9]+);/g, (_, num) => {
      const code = parseInt(num, 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : '';
    })
    .replace(/\s+/g, ' ')
    .trim();
}

function extractMetaTag(html: string, attrName: string, attrValue: string): string | null {
  const escaped = attrValue.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const patternA = new RegExp(
    `<meta[^>]*${attrName}=["']${escaped}["'][^>]*content=["']([^"']+)["'][^>]*>`,
    'i',
  );
  const patternB = new RegExp(
    `<meta[^>]*content=["']([^"']+)["'][^>]*${attrName}=["']${escaped}["'][^>]*>`,
    'i',
  );
  const match = html.match(patternA) || html.match(patternB);
  return match?.[1] ? decodeHtmlEntities(match[1]) : null;
}

function extractHtmlTitle(html: string): string | null {
  const match = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match?.[1] ? decodeHtmlEntities(match[1]) : null;
}

function sanitizeHttpImageUrl(candidate: string | null, base: URL): string | null {
  if (!candidate) return null;
  try {
    const resolved = new URL(candidate, base);
    if (resolved.protocol === 'http:' || resolved.protocol === 'https:') {
      return resolved.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function detectSource(parsed: URL): {
  sourcePlatform: 'youtube' | 'instagram' | 'web';
  contentType: 'video' | 'reel' | 'blog';
  youtubeId?: string;
  isShort?: boolean;
} {
  const host = parsed.hostname.replace(/^(www|m)\./i, '').toLowerCase();
  const pathname = parsed.pathname;
  const segments = pathname.split('/').filter(Boolean);

  if (
    host === 'youtu.be' ||
    host === 'youtube.com' ||
    host.endsWith('.youtube.com') ||
    host === 'youtube-nocookie.com'
  ) {
    let youtubeId: string | undefined;
    let isShort = false;
    if (host === 'youtu.be') {
      youtubeId = segments[0];
    } else if (segments[0] === 'shorts' && segments[1]) {
      youtubeId = segments[1];
      isShort = true;
    } else if ((segments[0] === 'embed' || segments[0] === 'live') && segments[1]) {
      youtubeId = segments[1];
    } else {
      youtubeId = parsed.searchParams.get('v') || undefined;
    }
    return {sourcePlatform: 'youtube', contentType: 'video', youtubeId, isShort};
  }

  if (host === 'instagram.com' || host.endsWith('.instagram.com')) {
    return {sourcePlatform: 'instagram', contentType: 'reel'};
  }

  return {sourcePlatform: 'web', contentType: 'blog'};
}

function buildReadableHost(parsed: URL): string {
  return parsed.hostname.replace(/^www\./i, '');
}

/**
 * Extracts public metadata for YouTube, Instagram, and web URLs while enforcing
 * SSRF protections and returning graceful fallbacks when platforms limit scraping.
 */
export async function extractUrlMetadata(rawInput: string): Promise<{
  status: number;
  payload: MetadataResponsePayload;
}> {
  const rawUrl = rawInput.trim();
  if (!rawUrl || rawUrl.length > 2048) {
    return {status: 400, payload: {ok: false, error: 'Please provide a valid URL.'}};
  }

  const withProtocol = /^https?:\/\//i.test(rawUrl) ? rawUrl : `https://${rawUrl}`;
  let parsed: URL;
  try {
    parsed = await assertSafePublicUrl(withProtocol);
  } catch (err) {
    return {
      status: 400,
      payload: {
        ok: false,
        error: err instanceof Error ? err.message : 'Invalid or restricted URL.',
      },
    };
  }

  const detected = detectSource(parsed);
  const siteName = buildReadableHost(parsed);

  // 1. YouTube oEmbed lookup (normalize /live, /shorts, youtu.be, and strip tracking params)
  if (detected.sourcePlatform === 'youtube') {
    const oembedLookupUrl = detected.youtubeId
      ? `https://www.youtube.com/watch?v=${encodeURIComponent(detected.youtubeId)}`
      : parsed.toString();

    try {
      const oembedTarget = new URL('https://www.youtube.com/oembed');
      oembedTarget.searchParams.set('url', oembedLookupUrl);
      oembedTarget.searchParams.set('format', 'json');
      const oembedRes = await safeFetchWithRedirects(oembedTarget, 'application/json');
      if (oembedRes.ok) {
        const data = (await oembedRes.json()) as {
          title?: string;
          author_name?: string;
          thumbnail_url?: string;
        };
        const cleanTitle = (data.title || '').trim();
        const thumb =
          sanitizeHttpImageUrl(data.thumbnail_url || null, parsed) ||
          (detected.youtubeId ? `https://i.ytimg.com/vi/${detected.youtubeId}/hqdefault.jpg` : null);

        if (cleanTitle) {
          return {
            status: 200,
            payload: {
              ok: true,
              extractionStatus: 'success',
              metadata: {
                title: cleanTitle,
                description: detected.isShort ? 'YouTube Short' : '',
                creator: data.author_name?.trim() || 'YouTube',
                thumbnailUrl: thumb,
                durationOrReadTime: detected.isShort ? 'Short' : null,
                sourcePlatform: 'youtube',
                contentType: 'video',
                siteName: 'YouTube',
              },
            },
          };
        }
      }
    } catch {
      // Fall through to graceful fallback below
    }

    return {
      status: 200,
      payload: {
        ok: true,
        extractionStatus: 'fallback',
        message: 'Could not auto-fetch YouTube details. You can still enter a title below and save.',
        metadata: {
          title: '',
          description: '',
          creator: '',
          thumbnailUrl: detected.youtubeId
            ? `https://i.ytimg.com/vi/${detected.youtubeId}/hqdefault.jpg`
            : null,
          durationOrReadTime: detected.isShort ? 'Short' : null,
          sourcePlatform: 'youtube',
          contentType: 'video',
          siteName: 'YouTube',
        },
      },
    };
  }

  // 2. Instagram Reels (respect privacy/anti-bot restrictions gracefully)
  if (detected.sourcePlatform === 'instagram') {
    const pathParts = parsed.pathname.split('/').filter(Boolean);
    const reservedPrefixes = new Set(['reel', 'reels', 'p', 'tv', 'share', 'stories', 'explore']);
    const possibleCreator =
      pathParts.length >= 2 && !reservedPrefixes.has(pathParts[0].toLowerCase())
        ? `@${pathParts[0]}`
        : '';

    try {
      const igRes = await safeFetchWithRedirects(parsed, 'text/html,application/xhtml+xml');
      if (igRes.ok) {
        const html = await readLimitedText(igRes, MAX_HTML_BYTES);
        const ogTitle = extractMetaTag(html, 'property', 'og:title');
        const ogDesc = extractMetaTag(html, 'property', 'og:description');
        const ogImage = sanitizeHttpImageUrl(extractMetaTag(html, 'property', 'og:image'), parsed);
        if (ogTitle && !/login\s*[•·-]\s*instagram/i.test(ogTitle) && !/^instagram$/i.test(ogTitle)) {
          return {
            status: 200,
            payload: {
              ok: true,
              extractionStatus: ogImage ? 'success' : 'partial',
              metadata: {
                title: ogTitle.replace(/\s+on Instagram:?/i, '').slice(0, 140),
                description: ogDesc ? ogDesc.slice(0, 260) : '',
                creator: possibleCreator || 'Instagram',
                thumbnailUrl: ogImage,
                durationOrReadTime: null,
                sourcePlatform: 'instagram',
                contentType: 'reel',
                siteName: 'Instagram',
              },
            },
          };
        }
      }
    } catch {
      // Expected on login-gated Instagram URLs
    }

    return {
      status: 200,
      payload: {
        ok: true,
        extractionStatus: 'fallback',
        message:
          'Instagram limits automated previews. Save right away or add a custom title & creator below.',
        metadata: {
          title: '',
          description: '',
          creator: possibleCreator,
          thumbnailUrl: null,
          durationOrReadTime: null,
          sourcePlatform: 'instagram',
          contentType: 'reel',
          siteName: 'Instagram',
        },
      },
    };
  }

  // 3. General Web / Blog OpenGraph lookup
  try {
    const pageRes = await safeFetchWithRedirects(parsed, 'text/html,application/xhtml+xml');
    const contentTypeHeader = pageRes.headers.get('content-type') || '';
    if (pageRes.ok && contentTypeHeader.includes('text/html')) {
      const html = await readLimitedText(pageRes, MAX_HTML_BYTES);
      const title =
        extractMetaTag(html, 'property', 'og:title') ||
        extractMetaTag(html, 'name', 'twitter:title') ||
        extractHtmlTitle(html) ||
        '';
      const description =
        extractMetaTag(html, 'property', 'og:description') ||
        extractMetaTag(html, 'name', 'description') ||
        extractMetaTag(html, 'name', 'twitter:description') ||
        '';
      const ogSite =
        extractMetaTag(html, 'property', 'og:site_name') ||
        extractMetaTag(html, 'name', 'author') ||
        siteName;
      const ogImage = sanitizeHttpImageUrl(
        extractMetaTag(html, 'property', 'og:image') || extractMetaTag(html, 'name', 'twitter:image'),
        parsed,
      );

      const plainText = html
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      const wordCount = plainText ? plainText.split(' ').length : 0;
      const estimatedMin =
        wordCount >= 180 ? Math.min(45, Math.max(1, Math.round(wordCount / 240))) : null;

      if (title) {
        return {
          status: 200,
          payload: {
            ok: true,
            extractionStatus: ogImage ? 'success' : 'partial',
            metadata: {
              title: title.slice(0, 160),
              description: description.slice(0, 320),
              creator: ogSite.slice(0, 80),
              thumbnailUrl: ogImage,
              durationOrReadTime: estimatedMin ? `${estimatedMin} min read` : null,
              sourcePlatform: 'web',
              contentType: 'blog',
              siteName,
            },
          },
        };
      }
    }
  } catch {
    // Graceful fallback
  }

  return {
    status: 200,
    payload: {
      ok: true,
      extractionStatus: 'fallback',
      message: 'Could not read page metadata automatically. Save as-is or add a title below.',
      metadata: {
        title: '',
        description: '',
        creator: siteName,
        thumbnailUrl: null,
        durationOrReadTime: null,
        sourcePlatform: 'web',
        contentType: 'blog',
        siteName,
      },
    },
  };
}
