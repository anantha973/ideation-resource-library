import {Globe} from 'lucide-react';
import type {SourcePlatform} from '../../types/library';

interface PlatformIconProps {
  platform: SourcePlatform;
  size?: number;
  className?: string;
}

export function PlatformIcon({platform, size = 16, className = ''}: PlatformIconProps) {
  if (platform === 'youtube') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <rect x="2" y="5" width="20" height="14" rx="4" fill="#DC2626" />
        <path d="M10 9.25L15.2 12L10 14.75V9.25Z" fill="#FFFFFF" />
      </svg>
    );
  }

  if (platform === 'instagram') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <defs>
          <linearGradient id="ig-brand-grad" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="50%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
        </defs>
        <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#ig-brand-grad)" strokeWidth="2.1" />
        <circle cx="12" cy="12" r="4" stroke="url(#ig-brand-grad)" strokeWidth="2" />
        <circle cx="17.2" cy="6.8" r="1.15" fill="#EC4899" />
      </svg>
    );
  }

  return (
    <Globe
      size={size}
      strokeWidth={1.75}
      aria-hidden="true"
      className={`shrink-0 text-[var(--astryx-text-secondary)] ${className}`}
    />
  );
}
