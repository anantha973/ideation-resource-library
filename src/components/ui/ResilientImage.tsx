import {useEffect, useState} from 'react';
import type {SourcePlatform} from '../../types/library';
import {isSafeMediaSrc} from '../../utils/url';
import {PlatformIcon} from './PlatformIcon';

interface ResilientImageProps {
  src: string | null | undefined;
  alt: string;
  platform: SourcePlatform;
  fallbackTitle?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  platform,
  fallbackTitle,
  className = '',
}: ResilientImageProps) {
  const safeSrc = isSafeMediaSrc(src) ? src! : null;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [safeSrc]);

  if (!safeSrc || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--astryx-bg-subtle)] via-[var(--astryx-bg-surface)] to-[var(--astryx-accent-soft)] p-3 text-center ${className}`}
      >
        <div className="mb-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--astryx-bg-surface)]/90 shadow-xs">
          <PlatformIcon platform={platform} size={18} />
        </div>
        {fallbackTitle && (
          <p className="line-clamp-2 max-w-[90%] font-serif text-xs font-medium text-[var(--astryx-text-secondary)]">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
