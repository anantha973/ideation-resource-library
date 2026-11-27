import {useMemo, useState} from 'react';
import {
  ChevronRight,
  Film,
  Globe,
  Heart,
  Play,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  BlogEditorialCard,
  RecentEditorialCard,
  ReelTileCard,
  VideoListCard,
} from '../components/cards/ResourceCards';
import {ConfirmDialog} from '../components/ui/ConfirmDialog';
import {EmptyState} from '../components/ui/EmptyState';
import {ResilientImage} from '../components/ui/ResilientImage';
import {useLibrary} from '../context/LibraryContext';
import type {LibrarySubTab, Resource} from '../types/library';
import {isConsumed} from '../utils/format';

interface LibraryViewProps {
  activeSubTab: LibrarySubTab;
  onChangeSubTab: (tab: LibrarySubTab) => void;
  onSelectResource: (id: string) => void;
  onSelectCollection: (id: string) => void;
  onNavigateToCollections: () => void;
  onNavigateToFavourites: () => void;
  onOpenSearch: (initialQuery?: string) => void;
  onOpenFilters: () => void;
  onOpenAdd: () => void;
}

export function LibraryView({
  activeSubTab,
  onChangeSubTab,
  onSelectResource,
  onSelectCollection,
  onNavigateToCollections,
  onNavigateToFavourites,
  onOpenSearch,
  onOpenFilters,
  onOpenAdd,
}: LibraryViewProps) {
  const {
    resources,
    collections,
    toggleFavourite,
    quickToggleConsumed,
    deleteResource,
    restoreDemoContent,
  } = useLibrary();

  const [videoStatusFilter, setVideoStatusFilter] = useState<'all' | 'unwatched' | 'in_progress' | 'watched'>('all');
  const [blogStatusFilter, setBlogStatusFilter] = useState<'all' | 'unread' | 'in_progress' | 'read'>('all');
  const [pendingDelete, setPendingDelete] = useState<Resource | null>(null);

  const sortedByRecent = useMemo(
    () =>
      [...resources].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      ),
    [resources],
  );

  const videos = useMemo(
    () =>
      sortedByRecent.filter((r) => {
        if (r.contentType !== 'video') return false;
        if (videoStatusFilter === 'unwatched') return r.consumptionStatus === 'unwatched';
        if (videoStatusFilter === 'in_progress') return r.consumptionStatus === 'in_progress';
        if (videoStatusFilter === 'watched') return isConsumed(r.consumptionStatus);
        return true;
      }),
    [sortedByRecent, videoStatusFilter],
  );

  const reels = useMemo(
    () => sortedByRecent.filter((r) => r.contentType === 'reel'),
    [sortedByRecent],
  );

  const blogs = useMemo(
    () =>
      sortedByRecent.filter((r) => {
        if (r.contentType !== 'blog') return false;
        if (blogStatusFilter === 'unread') return r.consumptionStatus === 'unread';
        if (blogStatusFilter === 'in_progress') return r.consumptionStatus === 'in_progress';
        if (blogStatusFilter === 'read') return isConsumed(r.consumptionStatus);
        return true;
      }),
    [sortedByRecent, blogStatusFilter],
  );

  const favourites = useMemo(
    () => sortedByRecent.filter((r) => r.isFavourite),
    [sortedByRecent],
  );

  const filterTabs: Array<{
    id: LibrarySubTab;
    label: string;
    icon?: typeof Play;
  }> = [
    {id: 'all', label: 'All'},
    {id: 'videos', label: 'Videos', icon: Play},
    {id: 'reels', label: 'Reels', icon: Film},
    {id: 'blogs', label: 'Blogs', icon: Globe},
  ];

  // Complete library empty state matching Mockup 3
  if (resources.length === 0) {
    return (
      <div className="pt-4">
        <EmptyState
          title="Your library is empty"
          description="Save videos, reels, links and articles to build your personal calm collection."
          actionLabel="Save something"
          onAction={onOpenAdd}
          secondaryActionLabel="Load sample demo library"
          onSecondaryAction={restoreDemoContent}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Editorial Hero Header — matches Mockup 1 & 2 */}
      <section className="space-y-4">
        <div>
          <h1 className="font-serif text-[34px] font-semibold leading-[1.12] tracking-tight text-[var(--astryx-text-primary)] sm:text-[40px]">
            Your library
          </h1>
          <p className="mt-1.5 font-serif text-[15px] text-[var(--astryx-text-secondary)] sm:text-base">
            A little space for everything worth keeping.
          </p>
        </div>

        {/* Search Input Trigger + Filter Sheet Button */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-[var(--astryx-text-secondary)]"
            />
            <input
              type="search"
              aria-label="Search your library"
              placeholder="Search your library..."
              onFocus={() => onOpenSearch('')}
              onChange={(e) => onOpenSearch(e.target.value)}
              className="min-h-[48px] w-full rounded-[16px] bg-[var(--astryx-bg-subtle)] py-3 pr-4 pl-11 text-[15px] text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] transition-colors hover:bg-[var(--astryx-border)]/70 focus:bg-[var(--astryx-bg-surface)] focus:ring-2 focus:ring-[var(--astryx-accent)] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={onOpenFilters}
            aria-label="Open filters"
            title="Filter resources"
            className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[16px] bg-[var(--astryx-bg-subtle)] text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-border)]/80 hover:text-[var(--astryx-text-primary)]"
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Four Interactive Content Filter Buttons: All | Videos | Reels | Blogs */}
        <div
          role="tablist"
          aria-label="Content type filter"
          className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 py-0.5 sm:mx-0 sm:px-0"
        >
          {filterTabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeSubTab(tab.id)}
                className={`flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium transition-all duration-150 whitespace-nowrap ${
                  active
                    ? 'bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)] shadow-xs'
                    : 'bg-[var(--astryx-bg-subtle)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-border)]'
                }`}
              >
                {Icon && <Icon size={14} strokeWidth={1.9} aria-hidden="true" />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── ALL TAB ──────────────────────────────────────────────────────── */}
      {activeSubTab === 'all' && (
        <div className="space-y-8">
          {/* Recently saved horizontal rail (mobile) / 4-col grid (desktop) */}
          <section aria-labelledby="recent-heading">
            <div className="mb-3.5 flex items-center justify-between">
              <h2
                id="recent-heading"
                className="font-serif text-[22px] font-semibold tracking-tight text-[var(--astryx-text-primary)]"
              >
                Recently saved
              </h2>
              <button
                type="button"
                onClick={() => onOpenSearch('')}
                className="flex min-h-[40px] items-center gap-0.5 text-sm font-medium text-[var(--astryx-accent)] transition-opacity hover:opacity-80 whitespace-nowrap"
              >
                <span>See all</span>
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:pb-0">
              {sortedByRecent.slice(0, 8).map((resource) => (
                <RecentEditorialCard
                  key={resource.id}
                  resource={resource}
                  onSelect={onSelectResource}
                />
              ))}
            </div>
          </section>

          {/* Collections shortcuts — matches Mockup 1 */}
          {collections.length > 0 && (
            <section aria-labelledby="collections-shortcut-heading">
              <div className="mb-3.5 flex items-center justify-between">
                <h2
                  id="collections-shortcut-heading"
                  className="font-serif text-[22px] font-semibold tracking-tight text-[var(--astryx-text-primary)]"
                >
                  Collections
                </h2>
                <button
                  type="button"
                  onClick={onNavigateToCollections}
                  className="flex min-h-[40px] items-center gap-0.5 text-sm font-medium text-[var(--astryx-accent)] transition-opacity hover:opacity-80 whitespace-nowrap"
                >
                  <span>See all</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4">
                {collections.slice(0, 4).map((col) => {
                  const colItems = resources.filter((r) => r.collectionId === col.id);
                  const previewItems = colItems.slice(0, 3);
                  return (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => onSelectCollection(col.id)}
                      className="group flex flex-col overflow-hidden rounded-[20px] bg-[var(--astryx-bg-surface)] p-3 text-left shadow-[var(--astryx-shadow-card)] transition-transform duration-150 hover:-translate-y-0.5"
                    >
                      {/* 3-slice collage preview strip matching Mockup 1 */}
                      <div className="grid h-[76px] w-full grid-cols-3 gap-1 overflow-hidden rounded-[12px] bg-[var(--astryx-bg-subtle)] sm:h-[88px]">
                        {[0, 1, 2].map((slot) => {
                          const item = previewItems[slot];
                          if (!item) {
                            return (
                              <div
                                key={slot}
                                className="h-full w-full bg-[var(--astryx-bg-subtle)]"
                              />
                            );
                          }
                          return (
                            <ResilientImage
                              key={item.id}
                              src={item.thumbnailUrl}
                              alt=""
                              platform={item.sourcePlatform}
                              className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
                            />
                          );
                        })}
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold text-[var(--astryx-text-primary)]">
                            {col.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[var(--astryx-text-muted)] tabular-nums">
                            {colItems.length} {colItems.length === 1 ? 'item' : 'items'}
                          </p>
                        </div>
                        <ChevronRight
                          size={16}
                          className="shrink-0 text-[var(--astryx-text-muted)] transition-transform group-hover:translate-x-0.5"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Quick access to Favourites */}
          {favourites.length > 0 && (
            <section aria-labelledby="favourites-shortcut-heading">
              <div className="mb-3.5 flex items-center justify-between">
                <h2
                  id="favourites-shortcut-heading"
                  className="font-serif text-[22px] font-semibold tracking-tight text-[var(--astryx-text-primary)]"
                >
                  Favourites
                </h2>
                <button
                  type="button"
                  onClick={onNavigateToFavourites}
                  className="flex min-h-[40px] items-center gap-0.5 text-sm font-medium text-[var(--astryx-accent)] transition-opacity hover:opacity-80 whitespace-nowrap"
                >
                  <span>See all</span>
                  <ChevronRight size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {favourites.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectResource(item.id)}
                    className="group flex items-center gap-3 rounded-[18px] bg-[var(--astryx-bg-surface)] p-2.5 text-left shadow-[var(--astryx-shadow-card)] transition-colors hover:bg-[var(--astryx-bg-surface-hover)]"
                  >
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-[12px] bg-[var(--astryx-bg-subtle)]">
                      <ResilientImage
                        src={item.thumbnailUrl}
                        alt={item.title}
                        platform={item.sourcePlatform}
                        className="h-full w-full transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-sm font-semibold text-[var(--astryx-text-primary)]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[var(--astryx-text-secondary)]">
                        {item.creator || 'Saved resource'}
                      </p>
                    </div>
                    <Heart
                      size={15}
                      className="mr-1.5 shrink-0 fill-[var(--astryx-accent)] text-[var(--astryx-accent)]"
                      aria-hidden="true"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {/* ─── VIDEOS TAB (Vertical List Only — Never 2-Column Grid) ────────── */}
      {activeSubTab === 'videos' && (
        <section aria-labelledby="videos-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="videos-heading"
              className="font-serif text-[22px] font-semibold tracking-tight text-[var(--astryx-text-primary)]"
            >
              Videos
            </h2>
            <div className="flex items-center gap-1.5">
              {(
                [
                  {id: 'all', label: 'All'},
                  {id: 'unwatched', label: 'Unwatched'},
                  {id: 'in_progress', label: 'In Progress'},
                  {id: 'watched', label: 'Watched'},
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setVideoStatusFilter(st.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    videoStatusFilter === st.id
                      ? 'bg-[var(--astryx-accent-soft)] text-[var(--astryx-text-primary)] font-semibold'
                      : 'text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {videos.length === 0 ? (
            <EmptyState
              title="No videos here yet"
              description="Save YouTube videos or Shorts to watch later without losing them in tabs."
              actionLabel="Save a video"
              onAction={onOpenAdd}
            />
          ) : (
            <div className="flex flex-col gap-3">
              {videos.map((video) => (
                <VideoListCard
                  key={video.id}
                  resource={video}
                  onSelect={onSelectResource}
                  onToggleWatched={quickToggleConsumed}
                  onToggleFavourite={toggleFavourite}
                  onRequestDelete={setPendingDelete}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* ─── REELS TAB (2-Column 9:16 Portrait Grid) ──────────────────────── */}
      {activeSubTab === 'reels' && (
        <section aria-labelledby="reels-heading" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2
              id="reels-heading"
              className="font-serif text-[22px] font-semibold tracking-tight text-[var(--astryx-text-primary)]"
            >
              Reels
            </h2>
            <span className="text-xs font-medium text-[var(--astryx-text-muted)] tabular-nums">
              {reels.length} saved
            </span>
          </div>

          {reels.length === 0 ? (
            <EmptyState
              title="No Reels saved yet"
              description="Keep inspiring Instagram Reels organised in a calm portrait grid."
              actionLabel="Save a Reel"
              onAction={onOpenAdd}
            />
          ) : (
            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 lg:grid-cols-4">
              {reels.map((reel) => (
                <ReelTileCard
                  key={reel.id}
                  resource={reel}
                  onSelect={onSelectResource}
                  onToggleFavourite={toggleFavourite}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* ─── BLOGS TAB (Editorial Reading List) ───────────────────────────── */}
      {activeSubTab === 'blogs' && (
        <section aria-labelledby="blogs-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="blogs-heading"
              className="font-serif text-[22px] font-semibold tracking-tight text-[var(--astryx-text-primary)]"
            >
              Blogs & articles
            </h2>
            <div className="flex items-center gap-1.5">
              {(
                [
                  {id: 'all', label: 'All'},
                  {id: 'unread', label: 'Unread'},
                  {id: 'in_progress', label: 'In Progress'},
                  {id: 'read', label: 'Read'},
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setBlogStatusFilter(st.id)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    blogStatusFilter === st.id
                      ? 'bg-[var(--astryx-accent-soft)] text-[var(--astryx-text-primary)] font-semibold'
                      : 'text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {blogs.length === 0 ? (
            <EmptyState
              title="Your reading list is clear"
              description="Save thoughtful essays, guides, and blog posts to read at your own pace."
              actionLabel="Save an article"
              onAction={onOpenAdd}
            />
          ) : (
            <div className="flex flex-col gap-3.5">
              {blogs.map((blog) => (
                <BlogEditorialCard
                  key={blog.id}
                  resource={blog}
                  onSelect={onSelectResource}
                  onToggleRead={quickToggleConsumed}
                  onToggleFavourite={toggleFavourite}
                />
              ))}
            </div>
          )}
        </section>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete resource?"
        description={
          pendingDelete
            ? `“${pendingDelete.title}” will be permanently removed from your library.`
            : ''
        }
        confirmLabel="Delete"
        destructive
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            deleteResource(pendingDelete.id);
            setPendingDelete(null);
          }
        }}
      />
    </div>
  );
}
