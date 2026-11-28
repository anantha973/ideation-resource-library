import {useMemo} from 'react';
import {
  ArrowLeft,
  Film,
  Globe,
  Play,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {CompactResourceRow} from '../components/cards/ResourceCards';
import {EmptyState} from '../components/ui/EmptyState';
import {useLibrary} from '../context/LibraryContext';
import type {SearchFilters, SortOption} from '../types/library';
import {isConsumed} from '../utils/format';
import {getDisplayDomain} from '../utils/url';

interface SearchViewProps {
  filters: SearchFilters;
  onChangeFilters: (next: SearchFilters) => void;
  onOpenFilterSheet: () => void;
  onSelectResource: (id: string) => void;
  onBack: () => void;
}

export function SearchView({
  filters,
  onChangeFilters,
  onOpenFilterSheet,
  onSelectResource,
  onBack,
}: SearchViewProps) {
  const {resources, collections, tags, toggleFavourite} = useLibrary();

  const tagMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const tag of tags) map.set(tag.id, tag.name.toLowerCase());
    return map;
  }, [tags]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.contentType !== 'all') count++;
    if (filters.platform !== 'all') count++;
    if (filters.status !== 'all') count++;
    if (filters.collectionId !== 'all') count++;
    if (filters.tagId !== 'all') count++;
    if (filters.favouritesOnly) count++;
    if (filters.sortBy !== 'recent') count++;
    return count;
  }, [filters]);

  const results = useMemo(() => {
    const q = filters.query.trim().toLowerCase();

    const filtered = resources.filter((item) => {
      if (filters.contentType !== 'all' && item.contentType !== filters.contentType) {
        return false;
      }
      if (filters.platform !== 'all' && item.sourcePlatform !== filters.platform) {
        return false;
      }
      if (filters.collectionId !== 'all' && item.collectionId !== filters.collectionId) {
        return false;
      }
      if (filters.tagId !== 'all' && !item.tagIds.includes(filters.tagId)) {
        return false;
      }
      if (filters.favouritesOnly && !item.isFavourite) {
        return false;
      }
      if (filters.status === 'unconsumed') {
        if (item.consumptionStatus !== 'unwatched' && item.consumptionStatus !== 'unread') {
          return false;
        }
      } else if (filters.status === 'in_progress') {
        if (item.consumptionStatus !== 'in_progress') return false;
      } else if (filters.status === 'consumed') {
        if (!isConsumed(item.consumptionStatus)) return false;
      }

      if (!q) return true;

      const titleMatch = item.title.toLowerCase().includes(q);
      const descMatch = (item.description || '').toLowerCase().includes(q);
      const creatorMatch = (item.creator || '').toLowerCase().includes(q);
      const domainMatch = getDisplayDomain(item.originalUrl).toLowerCase().includes(q);
      const notesMatch = item.personalNotes.toLowerCase().includes(q);
      const aiSummaryMatch = (item.aiSummary || '').toLowerCase().includes(q);
      const tagMatch = item.tagIds.some((id) => (tagMap.get(id) || '').includes(q));

      return (
        titleMatch ||
        descMatch ||
        creatorMatch ||
        domainMatch ||
        notesMatch ||
        aiSummaryMatch ||
        tagMatch
      );
    });

    return [...filtered].sort((a, b) => {
      if (filters.sortBy === 'oldest') {
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      }
      if (filters.sortBy === 'alphabetical') {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [resources, filters, tagMap]);

  const resetAllFilters = () =>
    onChangeFilters({
      query: '',
      contentType: 'all',
      platform: 'all',
      status: 'all',
      collectionId: 'all',
      tagId: 'all',
      favouritesOnly: false,
      sortBy: 'recent',
    });

  const activeCollectionName =
    filters.collectionId !== 'all'
      ? collections.find((c) => c.id === filters.collectionId)?.name
      : null;
  const activeTagName =
    filters.tagId !== 'all' ? tags.find((t) => t.id === filters.tagId)?.name : null;

  return (
    <div className="space-y-5">
      {/* Top Search Header — matches Mockup 3 Search screen */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to library"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)]"
        >
          <ArrowLeft size={20} />
        </button>

        <div className="relative flex-1">
          <Search
            size={17}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--astryx-text-secondary)]"
          />
          <input
            type="search"
            autoFocus
            aria-label="Search titles, creators, sites, or tags"
            placeholder="Search titles, creators, tags..."
            value={filters.query}
            onChange={(e) => onChangeFilters({...filters, query: e.target.value})}
            className="min-h-[46px] w-full rounded-[16px] bg-[var(--astryx-bg-subtle)] py-2.5 pr-10 pl-10 text-[15px] text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:bg-[var(--astryx-bg-surface)] focus:ring-2 focus:ring-[var(--astryx-accent)] focus:outline-none"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => onChangeFilters({...filters, query: ''})}
              aria-label="Clear search query"
              className="absolute top-1/2 right-1.5 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-border)]"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenFilterSheet}
          aria-label="Open filter options"
          className={`relative flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[16px] transition-colors ${
            activeFilterCount > 0
              ? 'bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
              : 'bg-[var(--astryx-bg-subtle)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-border)]'
          }`}
        >
          <SlidersHorizontal size={18} />
          {activeFilterCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[var(--astryx-text-primary)] px-1 text-[10px] font-bold text-[var(--astryx-bg-surface)] tabular-nums">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      {/* Quick Content Type Filter Bar */}
      <div className="no-scrollbar -mx-4 flex items-center gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {(
          [
            {id: 'all', label: 'All', icon: null},
            {id: 'video', label: 'Videos', icon: Play},
            {id: 'reel', label: 'Reels', icon: Film},
            {id: 'blog', label: 'Blogs', icon: Globe},
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = filters.contentType === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeFilters({...filters, contentType: tab.id})}
              className={`flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                  : 'bg-[var(--astryx-bg-subtle)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-border)]'
              }`}
            >
              {Icon && <Icon size={13} aria-hidden="true" />}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Collection / Tag Chips */}
      {(activeCollectionName || activeTagName) && (
        <div className="flex flex-wrap items-center gap-2">
          {activeCollectionName && (
            <button
              type="button"
              onClick={() => onChangeFilters({...filters, collectionId: 'all'})}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-[var(--astryx-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--astryx-text-primary)]"
            >
              <span>Collection: {activeCollectionName}</span>
              <X size={12} />
            </button>
          )}
          {activeTagName && (
            <button
              type="button"
              onClick={() => onChangeFilters({...filters, tagId: 'all'})}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-[var(--astryx-accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--astryx-text-primary)]"
            >
              <span>#{activeTagName}</span>
              <X size={12} />
            </button>
          )}
        </div>
      )}

      {/* Result Summary & Sort */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-[var(--astryx-text-primary)] tabular-nums">
          Search results ({results.length})
        </p>

        <div className="flex items-center gap-2">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-medium text-[var(--astryx-accent)] hover:underline"
            >
              Reset filters
            </button>
          )}
          <select
            aria-label="Sort results"
            value={filters.sortBy}
            onChange={(e) =>
              onChangeFilters({...filters, sortBy: e.target.value as SortOption})
            }
            className="min-h-[36px] rounded-xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] px-3 py-1 text-xs font-medium text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:outline-none"
          >
            <option value="recent">Recently added</option>
            <option value="oldest">Oldest added</option>
            <option value="alphabetical">Alphabetical (A–Z)</option>
          </select>
        </div>
      </div>

      {/* Results List */}
      {results.length === 0 ? (
        <EmptyState
          title="No matching resources"
          description="Try a different keyword, tag, creator name, or clear your active filters."
          actionLabel="Clear search & filters"
          onAction={resetAllFilters}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {results.map((resource) => (
            <CompactResourceRow
              key={resource.id}
              resource={resource}
              onSelect={onSelectResource}
              onToggleFavourite={toggleFavourite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
