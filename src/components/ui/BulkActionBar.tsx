import React, {useState} from 'react';
import {
  Check,
  CheckCircle2,
  FolderInput,
  Heart,
  Tag as TagIcon,
  Trash2,
  X,
} from 'lucide-react';
import type {Collection, Tag} from '../../types/library';
import {BottomSheet} from './BottomSheet';

interface SelectableCardProps {
  selectMode: boolean;
  selected: boolean;
  title: string;
  onToggle: () => void;
  roundedClass?: string;
  badgePosition?: 'top-right' | 'top-left';
  children: React.ReactNode;
}

/**
 * Wraps any resource card to provide accessible multi-select behavior
 * without duplicating checkbox or ring styles across card variants.
 */
export function SelectableCard({
  selectMode,
  selected,
  title,
  onToggle,
  roundedClass = 'rounded-[20px]',
  badgePosition = 'top-right',
  children,
}: SelectableCardProps) {
  if (!selectMode) {
    return <>{children}</>;
  }

  return (
    <div
      className={`relative ${roundedClass} transition-all duration-150 ${
        selected
          ? 'ring-2 ring-[var(--astryx-accent)] ring-offset-2 ring-offset-[var(--astryx-bg-canvas)]'
          : 'opacity-95 hover:opacity-100'
      }`}
    >
      {children}

      <button
        type="button"
        onClick={onToggle}
        aria-pressed={selected}
        aria-label={`${selected ? 'Deselect' : 'Select'} ${title}`}
        className={`absolute inset-0 z-20 ${roundedClass} bg-transparent focus-visible:outline-2 focus-visible:outline-[var(--astryx-accent)]`}
      >
        <span
          className={`absolute top-2.5 ${
            badgePosition === 'top-left' ? 'left-2.5' : 'right-2.5'
          } flex h-6 w-6 items-center justify-center rounded-full border shadow-sm transition-colors ${
            selected
              ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
              : 'border-[var(--astryx-border-strong)] bg-[var(--astryx-bg-surface)] text-transparent'
          }`}
        >
          <Check size={13} strokeWidth={2.75} />
        </span>
      </button>
    </div>
  );
}

interface BulkActionBarProps {
  selectedCount: number;
  totalCount: number;
  collections: Collection[];
  tags: Tag[];
  showClearInbox?: boolean;
  onSelectAll: () => void;
  onClearSelection: () => void;
  onMoveToCollection: (collectionId: string | null) => void;
  onAddTag: (tagName: string) => void;
  onMarkConsumed: () => void;
  onFavourite: () => void;
  onClearInbox?: () => void;
  onRequestDelete: () => void;
}

export function BulkActionBar({
  selectedCount,
  totalCount,
  collections,
  tags,
  showClearInbox = false,
  onSelectAll,
  onClearSelection,
  onMoveToCollection,
  onAddTag,
  onMarkConsumed,
  onFavourite,
  onClearInbox,
  onRequestDelete,
}: BulkActionBarProps) {
  const [moveSheetOpen, setMoveSheetOpen] = useState(false);
  const [tagSheetOpen, setTagSheetOpen] = useState(false);
  const [tagDraft, setTagDraft] = useState('');

  if (selectedCount === 0) return null;

  const allSelected = selectedCount >= totalCount && totalCount > 0;

  return (
    <>
      <div
        role="region"
        aria-label="Bulk triage actions"
        className="fixed inset-x-3 bottom-24 z-40 mx-auto max-w-2xl rounded-[22px] border border-[var(--astryx-border-strong)] bg-[var(--astryx-bg-surface)]/95 p-3 shadow-[var(--astryx-shadow-float)] backdrop-blur-md lg:bottom-6"
      >
        <div className="flex items-center justify-between gap-2 border-b border-[var(--astryx-border)] pb-2.5">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-full bg-[var(--astryx-accent)] px-2 text-xs font-bold text-[var(--astryx-accent-ink)] tabular-nums">
              {selectedCount}
            </span>
            <span className="text-xs font-semibold text-[var(--astryx-text-primary)]">
              selected
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={allSelected ? onClearSelection : onSelectAll}
              className="min-h-[32px] rounded-full px-2.5 text-xs font-semibold text-[var(--astryx-accent)] hover:bg-[var(--astryx-accent-soft)]"
            >
              {allSelected ? 'Deselect all' : `Select all (${totalCount})`}
            </button>
            <button
              type="button"
              onClick={onClearSelection}
              aria-label="Cancel selection"
              className="flex h-8 w-8 items-center justify-center rounded-full text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMoveSheetOpen(true)}
            className="flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[var(--astryx-bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-border)] whitespace-nowrap"
          >
            <FolderInput size={13} />
            <span>Move</span>
          </button>

          <button
            type="button"
            onClick={() => setTagSheetOpen(true)}
            className="flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[var(--astryx-bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-border)] whitespace-nowrap"
          >
            <TagIcon size={13} />
            <span>Tag</span>
          </button>

          <button
            type="button"
            onClick={onMarkConsumed}
            className="flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[var(--astryx-bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-status-done-soft)] hover:text-[var(--astryx-status-done)] whitespace-nowrap"
          >
            <Check size={13} />
            <span>Mark done</span>
          </button>

          <button
            type="button"
            onClick={onFavourite}
            className="flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[var(--astryx-bg-subtle)] px-2.5 py-1.5 text-xs font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-accent-soft)] hover:text-[var(--astryx-accent)] whitespace-nowrap"
          >
            <Heart size={13} />
            <span>Favourite</span>
          </button>

          {showClearInbox && onClearInbox && (
            <button
              type="button"
              onClick={onClearInbox}
              className="flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[var(--astryx-accent)] px-2.5 py-1.5 text-xs font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)] whitespace-nowrap"
            >
              <CheckCircle2 size={13} />
              <span>Organised</span>
            </button>
          )}

          <button
            type="button"
            onClick={onRequestDelete}
            aria-label={`Delete ${selectedCount} selected items`}
            className="ml-auto flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[var(--astryx-danger-soft)] px-2.5 py-1.5 text-xs font-semibold text-[var(--astryx-danger)] transition-opacity hover:opacity-85 whitespace-nowrap"
          >
            <Trash2 size={13} />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {/* Move to Collection Sheet */}
      <BottomSheet
        open={moveSheetOpen}
        onClose={() => setMoveSheetOpen(false)}
        title={`Move ${selectedCount} ${selectedCount === 1 ? 'item' : 'items'}`}
        subtitle="Choose a collection to assign the selected resources."
      >
        <div className="space-y-2">
          {collections.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => {
                onMoveToCollection(col.id);
                setMoveSheetOpen(false);
              }}
              className="flex min-h-[48px] w-full items-center justify-between rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] px-4 py-3 text-left text-sm font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)]"
            >
              <span>{col.name}</span>
              <FolderInput size={16} className="text-[var(--astryx-text-secondary)]" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onMoveToCollection(null);
              setMoveSheetOpen(false);
            }}
            className="flex min-h-[48px] w-full items-center justify-between rounded-2xl border border-dashed border-[var(--astryx-border-strong)] px-4 py-3 text-left text-sm font-medium text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
          >
            <span>Remove from collection (unassigned)</span>
          </button>
        </div>
      </BottomSheet>

      {/* Bulk Add Tag Sheet */}
      <BottomSheet
        open={tagSheetOpen}
        onClose={() => setTagSheetOpen(false)}
        title={`Tag ${selectedCount} ${selectedCount === 1 ? 'item' : 'items'}`}
        subtitle="Apply a new or existing tag to all selected resources."
      >
        <div className="space-y-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!tagDraft.trim()) return;
              onAddTag(tagDraft.trim());
              setTagDraft('');
              setTagSheetOpen(false);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              autoFocus
              placeholder="New tag name (e.g. Research)"
              value={tagDraft}
              onChange={(e) => setTagDraft(e.target.value)}
              className="min-h-[46px] flex-1 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-4 py-2 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!tagDraft.trim()}
              className="min-h-[46px] rounded-full bg-[var(--astryx-accent)] px-5 text-sm font-semibold text-[var(--astryx-accent-ink)] disabled:opacity-45 whitespace-nowrap"
            >
              Apply
            </button>
          </form>

          {tags.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-[var(--astryx-text-secondary)]">
                Existing tags
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      onAddTag(t.name);
                      setTagSheetOpen(false);
                    }}
                    className="min-h-[38px] rounded-full border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--astryx-text-primary)] transition-colors hover:border-[var(--astryx-accent)] hover:bg-[var(--astryx-accent-soft)]"
                  >
                    + {t.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </BottomSheet>
    </>
  );
}
