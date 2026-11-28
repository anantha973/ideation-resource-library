import {useMemo, useState} from 'react';
import {Check, CheckCircle2, Folder, Heart, ListChecks} from 'lucide-react';
import {BulkActionBar, SelectableCard} from '../components/ui/BulkActionBar';
import {ConfirmDialog} from '../components/ui/ConfirmDialog';
import {EmptyState} from '../components/ui/EmptyState';
import {PlatformIcon} from '../components/ui/PlatformIcon';
import {ResilientImage} from '../components/ui/ResilientImage';
import {useLibrary} from '../context/LibraryContext';
import {formatRelativeDate, getPlatformLabel, isConsumed} from '../utils/format';

interface InboxViewProps {
  onSelectResource: (id: string) => void;
  onOpenAdd: () => void;
}

export function InboxView({onSelectResource, onOpenAdd}: InboxViewProps) {
  const {
    resources,
    collections,
    tags,
    assignCollection,
    markInboxOrganised,
    quickToggleConsumed,
    toggleFavourite,
    bulkAssignCollection,
    bulkAddTag,
    bulkMarkConsumed,
    bulkSetFavourite,
    bulkMarkInboxOrganised,
    bulkDeleteResources,
  } = useLibrary();

  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false);

  const inboxItems = useMemo(
    () =>
      resources
        .filter((r) => r.isInbox)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [resources],
  );

  const activeSelectedIds = useMemo(() => {
    const valid = new Set(inboxItems.map((i) => i.id));
    return selectedIds.filter((id) => valid.has(id));
  }, [inboxItems, selectedIds]);

  const toggleSelectItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const exitSelectMode = () => {
    setSelectMode(false);
    setSelectedIds([]);
  };

  return (
    <div className="space-y-6">
      <section className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[32px] font-semibold leading-tight tracking-tight text-[var(--astryx-text-primary)] sm:text-[38px]">
            Inbox
          </h1>
          <p className="mt-1 text-sm text-[var(--astryx-text-secondary)]">
            Newly saved resources waiting to be sorted into collections.
          </p>
        </div>
        {inboxItems.length > 0 && (
          <div className="flex shrink-0 items-center gap-2 pt-1">
            <span className="hidden text-xs font-semibold text-[var(--astryx-text-muted)] tabular-nums whitespace-nowrap sm:inline">
              {inboxItems.length} to review
            </span>
            <button
              type="button"
              onClick={() => (selectMode ? exitSelectMode() : setSelectMode(true))}
              className={`flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectMode
                  ? 'bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                  : 'bg-[var(--astryx-bg-subtle)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-border)]'
              }`}
            >
              <ListChecks size={14} />
              <span>{selectMode ? 'Done' : 'Select'}</span>
            </button>
          </div>
        )}
      </section>

      {inboxItems.length === 0 ? (
        <EmptyState
          title="Inbox is all caught up"
          description="Every newly saved link lands here first so you can file it away whenever you have a quiet minute."
          actionLabel="Save a resource"
          onAction={onOpenAdd}
        />
      ) : (
        <div className={`flex flex-col gap-3.5 ${activeSelectedIds.length > 0 ? 'pb-24' : ''}`}>
          {inboxItems.map((resource) => {
            const consumed = isConsumed(resource.consumptionStatus);
            const isSelected = activeSelectedIds.includes(resource.id);
            return (
              <SelectableCard
                key={resource.id}
                selectMode={selectMode}
                selected={isSelected}
                title={resource.title}
                onToggle={() => toggleSelectItem(resource.id)}
                badgePosition="top-left"
              >
                <article className="overflow-hidden rounded-[20px] bg-[var(--astryx-bg-surface)] p-3.5 shadow-[var(--astryx-shadow-card)]">
                  <button
                    type="button"
                    onClick={() => onSelectResource(resource.id)}
                    className="group flex w-full items-center gap-3.5 text-left"
                  >
                    <div className="h-[72px] w-[96px] shrink-0 overflow-hidden rounded-[12px] bg-[var(--astryx-bg-subtle)]">
                      <ResilientImage
                        src={resource.thumbnailUrl}
                        alt={resource.title}
                        platform={resource.sourcePlatform}
                        fallbackTitle={resource.title}
                        className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="min-w-0 flex-1 pr-6">
                      <div className="flex items-center gap-1.5 text-xs text-[var(--astryx-text-secondary)]">
                        <PlatformIcon platform={resource.sourcePlatform} size={13} />
                        <span className="truncate">
                          {resource.creator || getPlatformLabel(resource.sourcePlatform)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums whitespace-nowrap">
                          {formatRelativeDate(resource.createdAt)}
                        </span>
                      </div>
                      <h2 className="mt-1 line-clamp-2 font-sans text-[15px] font-semibold leading-snug text-[var(--astryx-text-primary)]">
                        {resource.title}
                      </h2>
                    </div>
                  </button>

                  {/* Fast Triage Controls */}
                  {!selectMode && (
                    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--astryx-border)] pt-3">
                      <div className="relative min-w-[160px] flex-1">
                        <Folder
                          size={14}
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--astryx-text-secondary)]"
                        />
                        <select
                          aria-label={`Assign collection for ${resource.title}`}
                          value={resource.collectionId || ''}
                          onChange={(e) => {
                            if (e.target.value) {
                              assignCollection(resource.id, e.target.value);
                            }
                          }}
                          className="min-h-[40px] w-full rounded-xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] py-1.5 pr-3 pl-8 text-xs font-medium text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:outline-none"
                        >
                          <option value="">Move to collection...</option>
                          {collections.map((col) => (
                            <option key={col.id} value={col.id}>
                              {col.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        type="button"
                        onClick={() => quickToggleConsumed(resource.id)}
                        aria-label={
                          consumed
                            ? 'Mark unconsumed'
                            : resource.contentType === 'blog'
                              ? 'Mark read'
                              : 'Mark watched'
                        }
                        className={`flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          consumed
                            ? 'bg-[var(--astryx-status-done-soft)] text-[var(--astryx-status-done)]'
                            : 'bg-[var(--astryx-bg-subtle)] text-[var(--astryx-text-secondary)] hover:text-[var(--astryx-text-primary)]'
                        }`}
                      >
                        <Check size={14} />
                        <span>{resource.contentType === 'blog' ? 'Read' : 'Watched'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleFavourite(resource.id)}
                        aria-label={resource.isFavourite ? 'Remove favourite' : 'Favourite'}
                        className={`flex h-[40px] w-[40px] shrink-0 items-center justify-center rounded-xl transition-colors ${
                          resource.isFavourite
                            ? 'bg-[var(--astryx-accent-soft)] text-[var(--astryx-accent)]'
                            : 'bg-[var(--astryx-bg-subtle)] text-[var(--astryx-text-secondary)] hover:text-[var(--astryx-text-primary)]'
                        }`}
                      >
                        <Heart size={15} className={resource.isFavourite ? 'fill-current' : ''} />
                      </button>

                      <button
                        type="button"
                        onClick={() => markInboxOrganised(resource.id)}
                        title="Keep in Library and clear from Inbox"
                        className="flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--astryx-accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)] whitespace-nowrap"
                      >
                        <CheckCircle2 size={14} />
                        <span>Done</span>
                      </button>
                    </div>
                  )}
                </article>
              </SelectableCard>
            );
          })}
        </div>
      )}

      <BulkActionBar
        selectedCount={activeSelectedIds.length}
        totalCount={inboxItems.length}
        collections={collections}
        tags={tags}
        showClearInbox
        onSelectAll={() => setSelectedIds(inboxItems.map((i) => i.id))}
        onClearSelection={exitSelectMode}
        onMoveToCollection={(colId) => {
          bulkAssignCollection(activeSelectedIds, colId);
          exitSelectMode();
        }}
        onAddTag={(tagName) => {
          bulkAddTag(activeSelectedIds, tagName);
        }}
        onMarkConsumed={() => {
          bulkMarkConsumed(activeSelectedIds, true);
          exitSelectMode();
        }}
        onFavourite={() => {
          bulkSetFavourite(activeSelectedIds, true);
          exitSelectMode();
        }}
        onClearInbox={() => {
          bulkMarkInboxOrganised(activeSelectedIds);
          exitSelectMode();
        }}
        onRequestDelete={() => setConfirmBulkDelete(true)}
      />

      <ConfirmDialog
        open={confirmBulkDelete}
        title={`Delete ${activeSelectedIds.length} ${activeSelectedIds.length === 1 ? 'item' : 'items'}?`}
        description="The selected resources and their personal notes will be permanently removed from your library."
        confirmLabel="Delete selected"
        destructive
        onCancel={() => setConfirmBulkDelete(false)}
        onConfirm={() => {
          bulkDeleteResources(activeSelectedIds);
          setConfirmBulkDelete(false);
          exitSelectMode();
        }}
      />
    </div>
  );
}
