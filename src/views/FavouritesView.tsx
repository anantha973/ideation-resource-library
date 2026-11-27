import {useMemo, useState} from 'react';
import {Film, Globe, Heart, Play} from 'lucide-react';
import {CompactResourceRow} from '../components/cards/ResourceCards';
import {EmptyState} from '../components/ui/EmptyState';
import {useLibrary} from '../context/LibraryContext';
import type {ContentType} from '../types/library';

interface FavouritesViewProps {
  onSelectResource: (id: string) => void;
  onGoToLibrary: () => void;
}

export function FavouritesView({onSelectResource, onGoToLibrary}: FavouritesViewProps) {
  const {resources, toggleFavourite} = useLibrary();
  const [typeFilter, setTypeFilter] = useState<'all' | ContentType>('all');

  const favourites = useMemo(
    () =>
      resources
        .filter((r) => r.isFavourite && (typeFilter === 'all' || r.contentType === typeFilter))
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
    [resources, typeFilter],
  );

  const totalFavourites = resources.filter((r) => r.isFavourite).length;

  return (
    <div className="space-y-6">
      <section>
        <h1 className="font-serif text-[32px] font-semibold leading-tight tracking-tight text-[var(--astryx-text-primary)] sm:text-[38px]">
          Favourites
        </h1>
        <p className="mt-1 text-sm text-[var(--astryx-text-secondary)]">
          The videos, reels, and articles you return to most.
        </p>
      </section>

      {totalFavourites > 0 && (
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
            const active = typeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTypeFilter(tab.id)}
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
      )}

      {favourites.length === 0 ? (
        <EmptyState
          title={totalFavourites === 0 ? 'No favourites yet' : 'No matching favourites'}
          description={
            totalFavourites === 0
              ? 'Tap the heart or bookmark icon on any saved resource to pin it here for instant access.'
              : 'Try switching the filter above to see your other favourited resources.'
          }
          actionLabel={totalFavourites === 0 ? 'Browse library' : 'Show all favourites'}
          onAction={totalFavourites === 0 ? onGoToLibrary : () => setTypeFilter('all')}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {favourites.map((resource) => (
            <CompactResourceRow
              key={resource.id}
              resource={resource}
              onSelect={onSelectResource}
              onToggleFavourite={toggleFavourite}
              rightSlot={
                <button
                  type="button"
                  onClick={() => toggleFavourite(resource.id)}
                  aria-label={`Remove ${resource.title} from favourites`}
                  title="Remove from favourites"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--astryx-accent)] transition-colors hover:bg-[var(--astryx-accent-soft)]"
                >
                  <Heart size={19} className="fill-current" />
                </button>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
