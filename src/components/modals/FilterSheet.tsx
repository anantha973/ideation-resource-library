import {useEffect, useState} from 'react';
import {Check, Film, Globe, Heart, Play} from 'lucide-react';
import {useLibrary} from '../../context/LibraryContext';
import type {SearchFilters, SortOption} from '../../types/library';
import {BottomSheet} from '../ui/BottomSheet';
import {PlatformIcon} from '../ui/PlatformIcon';

interface FilterSheetProps {
  open: boolean;
  filters: SearchFilters;
  onApply: (next: SearchFilters) => void;
  onClose: () => void;
}

export function FilterSheet({open, filters, onApply, onClose}: FilterSheetProps) {
  const {collections, tags} = useLibrary();
  const [draft, setDraft] = useState<SearchFilters>(filters);

  useEffect(() => {
    if (open) setDraft(filters);
  }, [open, filters]);

  const handleReset = () => {
    const cleared: SearchFilters = {
      query: draft.query,
      contentType: 'all',
      platform: 'all',
      status: 'all',
      collectionId: 'all',
      tagId: 'all',
      favouritesOnly: false,
      sortBy: 'recent',
    };
    setDraft(cleared);
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Filter by"
      footer={
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[46px] rounded-full border border-[var(--astryx-border-strong)] px-5 py-2.5 text-sm font-medium text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)] whitespace-nowrap"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
            className="min-h-[46px] flex-1 rounded-full bg-[var(--astryx-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--astryx-accent-ink)] shadow-xs transition-colors hover:bg-[var(--astryx-accent-hover)] whitespace-nowrap"
          >
            Apply filters
          </button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Content type — matches Mockup 3 Filter sheet */}
        <section>
          <h3 className="text-sm font-semibold text-[var(--astryx-text-primary)]">Content type</h3>
          <div className="mt-2.5 divide-y divide-[var(--astryx-border)] overflow-hidden rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)]">
            {(
              [
                {value: 'all', label: 'All', icon: null},
                {value: 'video', label: 'Videos', icon: <Play size={15} />},
                {value: 'reel', label: 'Reels', icon: <Film size={15} />},
                {value: 'blog', label: 'Blogs', icon: <Globe size={15} />},
              ] as const
            ).map((opt) => {
              const selected = draft.contentType === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDraft((prev) => ({...prev, contentType: opt.value}))}
                  className={`flex min-h-[48px] w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                    selected
                      ? 'bg-[var(--astryx-accent-soft)] font-semibold text-[var(--astryx-text-primary)]'
                      : 'text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]/60'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {opt.icon && (
                      <span className="text-[var(--astryx-text-secondary)]">{opt.icon}</span>
                    )}
                    <span>{opt.label}</span>
                  </span>
                  {selected && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Platform */}
        <section>
          <h3 className="text-sm font-semibold text-[var(--astryx-text-primary)]">Platform</h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {(
              [
                {value: 'all', label: 'All platforms'},
                {value: 'youtube', label: 'YouTube'},
                {value: 'instagram', label: 'Instagram'},
                {value: 'web', label: 'Web'},
              ] as const
            ).map((opt) => {
              const selected = draft.platform === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDraft((prev) => ({...prev, platform: opt.value}))}
                  className={`flex min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    selected
                      ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                      : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]'
                  }`}
                >
                  {opt.value !== 'all' && <PlatformIcon platform={opt.value} size={14} />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Status */}
        <section>
          <h3 className="text-sm font-semibold text-[var(--astryx-text-primary)]">Status</h3>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {(
              [
                {value: 'all', label: 'All'},
                {value: 'unconsumed', label: 'Unread / Unwatched'},
                {value: 'in_progress', label: 'In Progress'},
                {value: 'consumed', label: 'Read / Watched'},
              ] as const
            ).map((opt) => {
              const selected = draft.status === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDraft((prev) => ({...prev, status: opt.value}))}
                  className={`min-h-[42px] rounded-full border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    selected
                      ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                      : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setDraft((prev) => ({...prev, favouritesOnly: !prev.favouritesOnly}))}
            aria-pressed={draft.favouritesOnly}
            className={`mt-3 flex min-h-[44px] w-full items-center justify-between rounded-2xl border px-4 py-2.5 text-sm font-medium transition-colors ${
              draft.favouritesOnly
                ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent-soft)] text-[var(--astryx-text-primary)]'
                : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <Heart
                size={16}
                className={
                  draft.favouritesOnly
                    ? 'fill-[var(--astryx-accent)] text-[var(--astryx-accent)]'
                    : 'text-[var(--astryx-text-secondary)]'
                }
              />
              <span>Favourites only</span>
            </span>
            <span
              className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors ${
                draft.favouritesOnly ? 'bg-[var(--astryx-accent)]' : 'bg-[var(--astryx-border-strong)]'
              }`}
            >
              <span
                className={`h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                  draft.favouritesOnly ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </span>
          </button>
        </section>

        {/* Collection */}
        {collections.length > 0 && (
          <section>
            <h3 className="text-sm font-semibold text-[var(--astryx-text-primary)]">Collection</h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraft((prev) => ({...prev, collectionId: 'all'}))}
                className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  draft.collectionId === 'all'
                    ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                    : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]'
                }`}
              >
                All collections
              </button>
              {collections.map((col) => {
                const selected = draft.collectionId === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => setDraft((prev) => ({...prev, collectionId: col.id}))}
                    className={`min-h-[40px] rounded-full border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                      selected
                        ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                        : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]'
                    }`}
                  >
                    {col.name}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Tag */}
        {tags.length > 0 && (
          <section>
            <h3 className="text-sm font-semibold text-[var(--astryx-text-primary)]">Tag</h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setDraft((prev) => ({...prev, tagId: 'all'}))}
                className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  draft.tagId === 'all'
                    ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                    : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]'
                }`}
              >
                All tags
              </button>
              {tags.map((tag) => {
                const selected = draft.tagId === tag.id;
                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => setDraft((prev) => ({...prev, tagId: tag.id}))}
                    className={`min-h-[38px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                      selected
                        ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                        : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]'
                    }`}
                  >
                    #{tag.name}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Sort order */}
        <section>
          <h3 className="text-sm font-semibold text-[var(--astryx-text-primary)]">Sort by</h3>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            {(
              [
                {value: 'recent', label: 'Recent'},
                {value: 'oldest', label: 'Oldest'},
                {value: 'alphabetical', label: 'A – Z'},
              ] as Array<{value: SortOption; label: string}>
            ).map((opt) => {
              const selected = draft.sortBy === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDraft((prev) => ({...prev, sortBy: opt.value}))}
                  className={`min-h-[42px] rounded-full border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    selected
                      ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                      : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </BottomSheet>
  );
}
