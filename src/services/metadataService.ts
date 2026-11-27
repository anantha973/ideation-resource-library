import type {MetadataLookupResult} from '../types/library';
import {detectPlatformAndType, ensureHttpProtocol} from '../utils/url';

export async function lookupUrlMetadata(rawUrl: string): Promise<MetadataLookupResult> {
  const normalizedInput = ensureHttpProtocol(rawUrl);
  const clientDetected = detectPlatformAndType(normalizedInput);

  try {
    const response = await fetch('/api/metadata', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({url: normalizedInput}),
    });

    if (response.ok) {
      const payload = (await response.json()) as {
        ok?: boolean;
        extractionStatus?: 'success' | 'partial' | 'fallback';
        message?: string;
        metadata?: MetadataLookupResult['metadata'];
      };
      if (payload.ok && payload.metadata) {
        return {
          extractionStatus: payload.extractionStatus || 'partial',
          message: payload.message,
          metadata: payload.metadata,
        };
      }
    }
  } catch {
    // Graceful client-side fallback when offline or network call fails
  }

  return {
    extractionStatus: 'fallback',
    message:
      clientDetected.sourcePlatform === 'instagram'
        ? 'Instagram limits automated previews. Add a title and creator to save this Reel.'
        : 'Automatic preview was unavailable. Enter a title below and save right away.',
    metadata: {
      title: '',
      description: '',
      creator: clientDetected.sourcePlatform === 'web' ? clientDetected.hostname : '',
      thumbnailUrl: null,
      durationOrReadTime: clientDetected.isYouTubeShort ? 'Short' : null,
      sourcePlatform: clientDetected.sourcePlatform,
      contentType: clientDetected.contentType,
      siteName: clientDetected.hostname,
    },
  };
}
