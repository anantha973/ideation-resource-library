import React, {useEffect, useRef, useState} from 'react';
import {
  Bookmark,
  Check,
  Clock,
  ExternalLink,
  Heart,
  MoreVertical,
  Play,
  Trash2,
} from 'lucide-react';
import type {Resource} from '../../types/library';
import {
  formatRelativeDate,
  getPlatformLabel,
  getStatusLabel,
  isConsumed,
} from '../../utils/format';
import {getDisplayDomain, isSafeHttpUrl} from '../../utils/url';
import {PlatformIcon} from '../ui/PlatformIcon';
import {ResilientImage} from '../ui/ResilientImage';

/* ────────────────────────────────────────────────────────────────────────────
 * 1. RECENTLY SAVED EDITORIAL CARD (All Tab Horizontal Rail & Grid)
 * Matches Mockup 1 & 3: clean image top, platform icon+name, title, creator, timestamp.
 * ──────────────────────────────────────────────────────────────────────────── */
interface RecentCardProps {
  resource: Resource;
  onSelect: (id: string) => void;
}

export function RecentEditorialCard({resource, onSelect}: RecentCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(resource.id)}
      className="group flex w-[182px] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] bg-[var(--astryx-bg-surface)] text-left shadow-[var(--astryx-shadow-card)] transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99] sm:w-[210px] lg:w-full"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--astryx-bg-subtle)]">
        <ResilientImage
          src={resource.thumbnailUrl}
          alt={resource.title}
          platform={resource.sourcePlatform}
          fallbackTitle={resource.title}
          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {resource.isFavourite && (
          <span
            aria-label="Favourited"
            className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs"
          >
            <Heart size={13} className="fill-current" />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-3.5">
        <div className="flex items-center gap-1.5 text-xs text-[var(--astryx-text-secondary)]">
          <PlatformIcon platform={resource.sourcePlatform} size={14} />
          <span className="truncate">{getPlatformLabel(resource.sourcePlatform)}</span>
        </div>

        <h3 className="mt-1.5 line-clamp-2 text-[15px] font-semibold leading-snug text-[var(--astryx-text-primary)]">
          {resource.title}
        </h3>

        <p className="mt-1 truncate text-xs text-[var(--astryx-text-secondary)]">
          {resource.creator || getDisplayDomain(resource.originalUrl)}
        </p>

        <div className="mt-auto flex items-center gap-1.5 pt-2.5 text-[11px] text-[var(--astryx-text-muted)] tabular-nums">
          <Clock size={12} aria-hidden="true" className="shrink-0" />
          <span>{formatRelativeDate(resource.createdAt)}</span>
        </div>
      </div>
    </button>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
 * 2. VIDEO LIST CARD (Videos Tab — Vertical List Only, 16:9 Landscape Thumb)
 * Matches Mockup 2: left 16:9 thumb with duration overlay, middle title/channel/date,
 * green dot (watched) / amber dot (in progress) / muted grey dot (unwatched) + status text,
 * and working 3-dot quick action menu.
 * ──────────────────────────────────────────────────────────────────────────── */
interface VideoListCardProps {
  resource: Resource;
  onSelect: (id: string) => void;
  onToggleWatched: (id: string) => void;
  onToggleFavourite: (id: string) => void;
  onRequestDelete: (resource: Resource) => void;
}

export function VideoListCard({
  resource,
  onSelect,
  onToggleWatched,
  onToggleFavourite,
  onRequestDelete,
}: VideoListCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, [menuOpen]);

  const watched = isConsumed(resource.consumptionStatus);
  const inProgress = resource.consumptionStatus === 'in_progress';
  const statusText = getStatusLabel(resource.consumptionStatus, resource.contentType);

  const dotColor = watched
    ? 'bg-[var(--astryx-status-done)]'
    : inProgress
      ? 'bg-[var(--astryx-status-progress)]'
      : 'bg-[var(--astryx-status-idle)]';

  return (
    <article className="relative flex items-stretch gap-3 rounded-[18px] bg-[var(--astryx-bg-surface)] p-2.5 shadow-[var(--astryx-shadow-card)] transition-colors hover:bg-[var(--astryx-bg-surface-hover)] sm:gap-4 sm:p-3">
      {/* Main clickable area */}
      <button
        type="button"
        onClick={() => onSelect(resource.id)}
        className="group flex min-w-0 flex-1 items-center gap-3 text-left sm:gap-4"
      >
        <div className="relative aspect-video w-[132px] shrink-0 overflow-hidden rounded-[12px] bg-[var(--astryx-bg-subtle)] sm:w-[176px]">
          <ResilientImage
            src={resource.thumbnailUrl}
            alt={resource.title}
            platform="youtube"
            fallbackTitle={resource.title}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />
          {resource.durationOrReadTime && (
            <span className="absolute right-1.5 bottom-1.5 rounded-md bg-black/75 px-1.5 py-0.5 text-[11px] font-medium text-white tabular-nums backdrop-blur-xs">
              {resource.durationOrReadTime}
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-0.5 pr-1">
          <h3 className="line-clamp-2 text-[14px] font-semibold leading-snug text-[var(--astryx-text-primary)] sm:text-[15px]">
            {resource.title}
          </h3>

          <div className="mt-1.5 space-y-0.5">
            <p className="truncate text-xs font-medium text-[var(--astryx-text-secondary)]">
              {resource.creator || 'YouTube'}
            </p>
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-[var(--astryx-text-muted)] tabular-nums">
              <span>{formatRelativeDate(resource.createdAt)}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[var(--astryx-text-secondary)]">{statusText}</span>
            </div>
          </div>
        </div>
      </button>

      {/* Right rail: Watched dot + 3-dot action menu */}
      <div className="flex shrink-0 flex-col items-center justify-between py-0.5">
        <button
          type="button"
          onClick={() => onToggleWatched(resource.id)}
          title={`${statusText} — tap to toggle`}
          aria-label={`Status: ${statusText}. Toggle watched status`}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-[var(--astryx-bg-subtle)]"
        >
          <span className={`h-2.5 w-2.5 rounded-full ${dotColor}`} />
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={`More actions for ${resource.title}`}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
          >
            <MoreVertical size={16} />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 bottom-10 z-30 w-48 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] p-1.5 shadow-[var(--astryx-shadow-float)]"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onToggleWatched(resource.id);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]"
              >
                <Check size={14} className="text-[var(--astryx-status-done)]" />
                <span>{watched ? 'Mark unwatched' : 'Mark watched'}</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  onToggleFavourite(resource.id);
                  setMenuOpen(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]"
              >
                <Heart
                  size={14}
                  className={resource.isFavourite ? 'fill-[var(--astryx-accent)] text-[var(--astryx-accent)]' : ''}
                />
                <span>{resource.isFavourite ? 'Remove favourite' : 'Add to favourites'}</span>
              </button>
              {isSafeHttpUrl(resource.originalUrl) && (
                <a
                  href={resource.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]"
                >
                  <ExternalLink size={14} />
                  <span>Open on YouTube</span>
                </a>
              )}
              <div className="my-1 border-t border-[var(--astryx-border)]" />
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onRequestDelete(resource);
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium text-[var(--astryx-danger)] hover:bg-[var(--astryx-danger-soft)]"
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
 * 3. REEL TILE CARD (Reels Tab — 2-Column 9:16 Portrait Grid)
 * Matches Mockup 2: distortion-free 9:16 photo, top-left IG icon + creator/count,
 * top-right favourite bookmark toggle, bottom dark scrim with play + duration + caption.
 * ──────────────────────────────────────────────────────────────────────────── */
interface ReelTileCardProps {
  resource: Resource;
  onSelect: (id: string) => void;
  onToggleFavourite: (id: string) => void;
}

export function ReelTileCard({resource, onSelect, onToggleFavourite}: ReelTileCardProps) {
  return (
    <div className="group relative aspect-[9/16] w-full overflow-hidden rounded-[20px] bg-[var(--astryx-bg-subtle)] shadow-[var(--astryx-shadow-card)]">
      <button
        type="button"
        onClick={() => onSelect(resource.id)}
        className="block h-full w-full text-left"
        aria-label={`Open reel: ${resource.title}`}
      >
        <ResilientImage
          src={resource.thumbnailUrl}
          alt={resource.title}
          platform="instagram"
          fallbackTitle={resource.title}
          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
        />

        {/* Top scrim for IG handle legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 via-black/20 to-transparent"
        />

        {/* Bottom contrast scrim ensuring >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/45 to-transparent"
        />

        {/* Top-left Instagram badge + creator/metric */}
        <div className="pointer-events-none absolute top-3 left-3 flex max-w-[72%] items-center gap-1.5 text-white">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/95 shadow-xs">
            <PlatformIcon platform="instagram" size={14} />
          </span>
          <span className="truncate text-xs font-medium drop-shadow-xs">
            {resource.creator || resource.metricLabel || 'Reel'}
          </span>
        </div>

        {/* Bottom overlay: duration + caption */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 text-white">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-white/90 tabular-nums">
            <Play size={11} className="fill-current" aria-hidden="true" />
            <span>{resource.durationOrReadTime || 'Reel'}</span>
            {isConsumed(resource.consumptionStatus) && (
              <>
                <span aria-hidden="true">·</span>
                <span>Watched</span>
              </>
            )}
          </div>
          <p className="mt-1 line-clamp-2 text-[13px] font-semibold leading-snug text-white">
            {resource.title}
          </p>
        </div>
      </button>

      {/* Top-right Favourite/Bookmark indicator */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavourite(resource.id);
        }}
        aria-label={resource.isFavourite ? 'Remove from favourites' : 'Save to favourites'}
        aria-pressed={resource.isFavourite}
        className="absolute top-1.5 right-1.5 flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform active:scale-90"
      >
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full backdrop-blur-xs transition-colors ${
            resource.isFavourite
              ? 'bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
              : 'bg-black/40 text-white hover:bg-black/60'
          }`}
        >
          <Bookmark size={14} className={resource.isFavourite ? 'fill-current' : ''} />
        </span>
      </button>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
 * 4. BLOG EDITORIAL CARD (Blogs Tab — Reading List Layout)
 * Editorial preview image, serif-accented or clean title, publication, reading time,
 * read/unread indicator, date saved.
 * ──────────────────────────────────────────────────────────────────────────── */
interface BlogEditorialCardProps {
  resource: Resource;
  onSelect: (id: string) => void;
  onToggleRead: (id: string) => void;
  onToggleFavourite: (id: string) => void;
}

export function BlogEditorialCard({
  resource,
  onSelect,
  onToggleRead,
  onToggleFavourite,
}: BlogEditorialCardProps) {
  const read = isConsumed(resource.consumptionStatus);
  const inProgress = resource.consumptionStatus === 'in_progress';
  const statusText = getStatusLabel(resource.consumptionStatus, 'blog');

  return (
    <article className="group flex flex-col overflow-hidden rounded-[20px] bg-[var(--astryx-bg-surface)] shadow-[var(--astryx-shadow-card)] transition-colors hover:bg-[var(--astryx-bg-surface-hover)] sm:flex-row">
      <button
        type="button"
        onClick={() => onSelect(resource.id)}
        className="flex flex-1 flex-col text-left sm:flex-row"
      >
        {/* Editorial thumbnail */}
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-[var(--astryx-bg-subtle)] sm:aspect-[4/3] sm:w-[172px]">
          <ResilientImage
            src={resource.thumbnailUrl}
            alt={resource.title}
            platform="web"
            fallbackTitle={resource.title}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* Reading list copy */}
        <div className="flex flex-1 flex-col justify-between p-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--astryx-text-secondary)]">
              <PlatformIcon platform="web" size={13} />
              <span className="font-medium truncate">
                {resource.creator || getDisplayDomain(resource.originalUrl)}
              </span>
              {resource.durationOrReadTime && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums whitespace-nowrap">
                    {resource.durationOrReadTime}
                  </span>
                </>
              )}
            </div>

            <h3 className="mt-1.5 font-serif text-[18px] font-semibold leading-snug text-[var(--astryx-text-primary)]">
              {resource.title}
            </h3>

            {resource.description && (
              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--astryx-text-secondary)]">
                {resource.description}
              </p>
            )}
          </div>

          <div className="mt-3 flex items-center gap-2 text-[11px] text-[var(--astryx-text-muted)] tabular-nums">
            <span
              className={`inline-flex items-center gap-1.5 font-medium ${
                read
                  ? 'text-[var(--astryx-status-done)]'
                  : inProgress
                    ? 'text-[var(--astryx-status-progress)]'
                    : 'text-[var(--astryx-text-secondary)]'
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  read
                    ? 'bg-[var(--astryx-status-done)]'
                    : inProgress
                      ? 'bg-[var(--astryx-status-progress)]'
                      : 'bg-[var(--astryx-status-idle)]'
                }`}
              />
              {statusText}
            </span>
            <span aria-hidden="true">·</span>
            <span>Saved {formatRelativeDate(resource.createdAt)}</span>
          </div>
        </div>
      </button>

      {/* Editorial quick actions */}
      <div className="flex items-center justify-end gap-1 border-t border-[var(--astryx-border)] px-3 py-1.5 sm:flex-col sm:justify-center sm:border-t-0 sm:border-l sm:px-2">
        <button
          type="button"
          onClick={() => onToggleRead(resource.id)}
          aria-label={read ? 'Mark as unread' : 'Mark as read'}
          title={read ? 'Mark as unread' : 'Mark as read'}
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
            read
              ? 'text-[var(--astryx-status-done)] hover:bg-[var(--astryx-status-done-soft)]'
              : 'text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]'
          }`}
        >
          <Check size={17} />
        </button>
        <button
          type="button"
          onClick={() => onToggleFavourite(resource.id)}
          aria-label={resource.isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          title={resource.isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          className={`flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
            resource.isFavourite
              ? 'text-[var(--astryx-accent)] hover:bg-[var(--astryx-accent-soft)]'
              : 'text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]'
          }`}
        >
          <Heart size={17} className={resource.isFavourite ? 'fill-current' : ''} />
        </button>
      </div>
    </article>
  );
}

/* ────────────────────────────────────────────────────────────────────────────
 * 5. COMPACT SEARCH / UNIFIED LIST ROW (Search Results, Favourites, Inbox, Collection Detail)
 * Matches Mockup 3 Search Results screen.
 * ──────────────────────────────────────────────────────────────────────────── */
interface CompactResourceRowProps {
  resource: Resource;
  onSelect: (id: string) => void;
  onToggleFavourite: (id: string) => void;
  rightSlot?: React.ReactNode;
}

export function CompactResourceRow({
  resource,
  onSelect,
  onToggleFavourite,
  rightSlot,
}: CompactResourceRowProps) {
  const isMedia = resource.contentType === 'video' || resource.contentType === 'reel';
  const statusText = getStatusLabel(resource.consumptionStatus, resource.contentType);

  return (
    <div className="flex items-center gap-3 rounded-[18px] bg-[var(--astryx-bg-surface)] p-2.5 shadow-[var(--astryx-shadow-card)] transition-colors hover:bg-[var(--astryx-bg-surface-hover)] sm:p-3">
      <button
        type="button"
        onClick={() => onSelect(resource.id)}
        className="group flex min-w-0 flex-1 items-center gap-3.5 text-left"
      >
        <div className="relative h-[68px] w-[86px] shrink-0 overflow-hidden rounded-[12px] bg-[var(--astryx-bg-subtle)]">
          <ResilientImage
            src={resource.thumbnailUrl}
            alt={resource.title}
            platform={resource.sourcePlatform}
            fallbackTitle={resource.title}
            className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
          />
          {isMedia && (
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center bg-black/15"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-xs">
                <Play size={12} className="ml-0.5 fill-current" />
              </span>
            </span>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-xs text-[var(--astryx-text-secondary)]">
            <PlatformIcon platform={resource.sourcePlatform} size={13} />
            <span className="truncate">
              {resource.creator || getPlatformLabel(resource.sourcePlatform)}
            </span>
          </div>

          <h3 className="mt-0.5 line-clamp-2 text-[14px] font-semibold leading-snug text-[var(--astryx-text-primary)] sm:text-[15px]">
            {resource.title}
          </h3>

          <div className="mt-1 flex flex-wrap items-center gap-x-1.5 text-[11px] text-[var(--astryx-text-muted)] tabular-nums">
            {resource.durationOrReadTime && (
              <>
                <span>{resource.durationOrReadTime}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{formatRelativeDate(resource.createdAt)}</span>
            <span aria-hidden="true">·</span>
            <span>{statusText}</span>
          </div>
        </div>
      </button>

      {rightSlot ?? (
        <button
          type="button"
          onClick={() => onToggleFavourite(resource.id)}
          aria-label={resource.isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          aria-pressed={resource.isFavourite}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
            resource.isFavourite
              ? 'text-[var(--astryx-accent)] hover:bg-[var(--astryx-accent-soft)]'
              : 'text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]'
          }`}
        >
          <Bookmark size={18} className={resource.isFavourite ? 'fill-current' : ''} />
        </button>
      )}
    </div>
  );
}
