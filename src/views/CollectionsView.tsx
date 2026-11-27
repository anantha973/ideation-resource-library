import {useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowLeft,
  Edit3,
  FolderOpen,
  MoreHorizontal,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {CompactResourceRow} from '../components/cards/ResourceCards';
import {CollectionModal} from '../components/modals/CollectionModal';
import {BottomSheet} from '../components/ui/BottomSheet';
import {ConfirmDialog} from '../components/ui/ConfirmDialog';
import {EmptyState} from '../components/ui/EmptyState';
import {ResilientImage} from '../components/ui/ResilientImage';
import {useLibrary} from '../context/LibraryContext';
import type {Collection} from '../types/library';

interface CollectionsViewProps {
  selectedCollectionId: string | null;
  onSelectCollection: (id: string | null) => void;
  onSelectResource: (id: string) => void;
  onOpenAddToCollection: (collectionId: string) => void;
}

export function CollectionsView({
  selectedCollectionId,
  onSelectCollection,
  onSelectResource,
  onOpenAddToCollection,
}: CollectionsViewProps) {
  const {
    resources,
    collections,
    createCollection,
    renameCollection,
    deleteCollection,
    assignCollection,
    toggleFavourite,
  } = useLibrary();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCollection, setEditingCollection] = useState<Collection | null>(null);
  const [pendingDelete, setPendingDelete] = useState<Collection | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [assignSheetOpen, setAssignSheetOpen] = useState(false);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!openMenuId) return;
    const onPointerDown = (e: MouseEvent) => {
      if (menuContainerRef.current && !menuContainerRef.current.contains(e.target as Node)) {
        setOpenMenuId(null);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    return () => window.removeEventListener('mousedown', onPointerDown);
  }, [openMenuId]);

  const activeCollection = useMemo(
    () =>
      selectedCollectionId
        ? collections.find((c) => c.id === selectedCollectionId) || null
        : null,
    [collections, selectedCollectionId],
  );

  // ─── COLLECTION DETAILS SCREEN ────────────────────────────────────────────
  if (selectedCollectionId && activeCollection) {
    const memberResources = resources
      .filter((r) => r.collectionId === activeCollection.id)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const assignableResources = resources.filter((r) => r.collectionId !== activeCollection.id);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectCollection(null)}
            className="-ml-2 flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-sm font-medium text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]"
          >
            <ArrowLeft size={19} />
            <span>Collections</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                setEditingCollection(activeCollection);
                setModalOpen(true);
              }}
              aria-label="Rename collection"
              title="Rename collection"
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]"
            >
              <Edit3 size={18} />
            </button>
            <button
              type="button"
              onClick={() => setPendingDelete(activeCollection)}
              aria-label="Delete collection"
              title="Delete collection"
              className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--astryx-danger)] hover:bg-[var(--astryx-danger-soft)]"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>

        <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-serif text-[30px] font-semibold leading-tight tracking-tight text-[var(--astryx-text-primary)] sm:text-[36px]">
              {activeCollection.name}
            </h1>
            {activeCollection.description && (
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[var(--astryx-text-secondary)]">
                {activeCollection.description}
              </p>
            )}
            <p className="mt-2 text-xs font-medium text-[var(--astryx-text-muted)] tabular-nums">
              {memberResources.length} {memberResources.length === 1 ? 'saved resource' : 'saved resources'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {assignableResources.length > 0 && (
              <button
                type="button"
                onClick={() => setAssignSheetOpen(true)}
                className="min-h-[42px] rounded-full border border-[var(--astryx-border-strong)] bg-[var(--astryx-bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] whitespace-nowrap"
              >
                Add existing
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenAddToCollection(activeCollection.id)}
              className="flex min-h-[42px] items-center gap-1.5 rounded-full bg-[var(--astryx-accent)] px-4 py-2 text-xs font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)] whitespace-nowrap"
            >
              <Plus size={15} />
              <span>Save link here</span>
            </button>
          </div>
        </section>

        {memberResources.length === 0 ? (
          <EmptyState
            title="This collection is empty"
            description="Assign existing items from your library or save a new link directly into this collection."
            actionLabel="Save link here"
            onAction={() => onOpenAddToCollection(activeCollection.id)}
            secondaryActionLabel={assignableResources.length > 0 ? 'Add existing items' : undefined}
            onSecondaryAction={
              assignableResources.length > 0 ? () => setAssignSheetOpen(true) : undefined
            }
          />
        ) : (
          <div className="flex flex-col gap-3">
            {memberResources.map((resource) => (
              <CompactResourceRow
                key={resource.id}
                resource={resource}
                onSelect={onSelectResource}
                onToggleFavourite={toggleFavourite}
                rightSlot={
                  <button
                    type="button"
                    onClick={() => assignCollection(resource.id, null)}
                    aria-label={`Remove ${resource.title} from ${activeCollection.name}`}
                    title="Remove from collection"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[var(--astryx-text-muted)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
                  >
                    <X size={16} />
                  </button>
                }
              />
            ))}
          </div>
        )}

        {/* Picker sheet to assign existing library items */}
        <BottomSheet
          open={assignSheetOpen}
          onClose={() => setAssignSheetOpen(false)}
          title={`Add to ${activeCollection.name}`}
          subtitle="Select saved resources to move into this collection."
        >
          {assignableResources.length === 0 ? (
            <p className="py-6 text-center text-sm text-[var(--astryx-text-secondary)]">
              All your resources are already in this collection.
            </p>
          ) : (
            <div className="space-y-2">
              {assignableResources.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] p-2.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="h-12 w-14 shrink-0 overflow-hidden rounded-xl bg-[var(--astryx-bg-subtle)]">
                      <ResilientImage
                        src={item.thumbnailUrl}
                        alt={item.title}
                        platform={item.sourcePlatform}
                        className="h-full w-full"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--astryx-text-primary)]">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-[var(--astryx-text-secondary)]">
                        {item.creator || 'Saved item'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => assignCollection(item.id, activeCollection.id)}
                    className="min-h-[38px] shrink-0 rounded-full bg-[var(--astryx-accent-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-accent)] hover:text-[var(--astryx-accent-ink)] whitespace-nowrap"
                  >
                    Add
                  </button>
                </div>
              ))}
            </div>
          )}
        </BottomSheet>

        <CollectionModal
          open={modalOpen}
          editingCollection={editingCollection}
          onClose={() => {
            setModalOpen(false);
            setEditingCollection(null);
          }}
          onSubmit={(name, description) => {
            if (editingCollection) {
              renameCollection(editingCollection.id, name, description);
            }
          }}
        />

        <ConfirmDialog
          open={Boolean(pendingDelete)}
          title="Delete collection?"
          description={
            pendingDelete
              ? `“${pendingDelete.name}” will be deleted, but all saved resources inside it will remain safely in your Library as unassigned.`
              : ''
          }
          confirmLabel="Delete collection"
          destructive
          onCancel={() => setPendingDelete(null)}
          onConfirm={() => {
            if (pendingDelete) {
              deleteCollection(pendingDelete.id);
              setPendingDelete(null);
              onSelectCollection(null);
            }
          }}
        />
      </div>
    );
  }

  // ─── COLLECTIONS GRID SCREEN (Matches Mockup 3 Collections Screen) ────────
  return (
    <div className="space-y-6">
      <section className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-serif text-[32px] font-semibold leading-tight tracking-tight text-[var(--astryx-text-primary)] sm:text-[38px]">
            Collections
          </h1>
          <p className="mt-1 text-sm text-[var(--astryx-text-secondary)]">
            Organise your library into focused collections.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingCollection(null);
            setModalOpen(true);
          }}
          aria-label="Create new collection"
          className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-[var(--astryx-accent)] px-4 py-2 text-sm font-semibold text-[var(--astryx-accent-ink)] shadow-xs transition-colors hover:bg-[var(--astryx-accent-hover)] whitespace-nowrap"
        >
          <Plus size={17} />
          <span className="hidden sm:inline">New collection</span>
          <span className="sm:hidden">New</span>
        </button>
      </section>

      {collections.length === 0 ? (
        <EmptyState
          title="No collections yet"
          description="Group related videos, Reels, and articles into clean collections for effortless recall."
          actionLabel="Create a collection"
          onAction={() => {
            setEditingCollection(null);
            setModalOpen(true);
          }}
        />
      ) : (
        <div
          ref={menuContainerRef}
          className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-3"
        >
          {collections.map((col) => {
            const colItems = resources.filter((r) => r.collectionId === col.id);
            const previewItems = colItems.slice(0, 4);
            const menuOpen = openMenuId === col.id;

            return (
              <div
                key={col.id}
                className="group relative flex flex-col overflow-visible rounded-[22px] bg-[var(--astryx-bg-surface)] p-3 shadow-[var(--astryx-shadow-card)] transition-transform duration-150 hover:-translate-y-0.5"
              >
                <button
                  type="button"
                  onClick={() => onSelectCollection(col.id)}
                  className="text-left"
                >
                  {/* Visual collage preview matching Mockup 3 */}
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-[var(--astryx-bg-subtle)]">
                    {previewItems.length === 0 ? (
                      <div className="flex h-full w-full items-center justify-center text-[var(--astryx-text-muted)]">
                        <FolderOpen size={28} strokeWidth={1.5} />
                      </div>
                    ) : previewItems.length === 1 ? (
                      <ResilientImage
                        src={previewItems[0].thumbnailUrl}
                        alt={col.name}
                        platform={previewItems[0].sourcePlatform}
                        className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-0.5">
                        {[0, 1, 2, 3].map((slot) => {
                          const item = previewItems[slot];
                          if (!item) {
                            return (
                              <div
                                key={slot}
                                className="h-full w-full bg-[var(--astryx-border)]/50"
                              />
                            );
                          }
                          return (
                            <ResilientImage
                              key={item.id}
                              src={item.thumbnailUrl}
                              alt=""
                              platform={item.sourcePlatform}
                              className="h-full w-full"
                            />
                          );
                        })}
                      </div>
                    )}
                  </div>
                </button>

                <div className="mt-3 flex items-start justify-between gap-1">
                  <button
                    type="button"
                    onClick={() => onSelectCollection(col.id)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <h2 className="truncate font-sans text-[15px] font-semibold text-[var(--astryx-text-primary)]">
                      {col.name}
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--astryx-text-muted)] tabular-nums">
                      {colItems.length} {colItems.length === 1 ? 'item' : 'items'}
                    </p>
                  </button>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setOpenMenuId(menuOpen ? null : col.id)}
                      aria-label={`Collection actions for ${col.name}`}
                      aria-expanded={menuOpen}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
                    >
                      <MoreHorizontal size={17} />
                    </button>

                    {menuOpen && (
                      <div
                        role="menu"
                        className="absolute right-0 bottom-10 z-30 w-44 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] p-1.5 shadow-[var(--astryx-shadow-float)]"
                      >
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setOpenMenuId(null);
                            setEditingCollection(col);
                            setModalOpen(true);
                          }}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]"
                        >
                          <Edit3 size={14} />
                          <span>Rename</span>
                        </button>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setOpenMenuId(null);
                            setPendingDelete(col);
                          }}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium text-[var(--astryx-danger)] hover:bg-[var(--astryx-danger-soft)]"
                        >
                          <Trash2 size={14} />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <CollectionModal
        open={modalOpen}
        editingCollection={editingCollection}
        onClose={() => {
          setModalOpen(false);
          setEditingCollection(null);
        }}
        onSubmit={(name, description) => {
          if (editingCollection) {
            renameCollection(editingCollection.id, name, description);
          } else {
            createCollection(name, description);
          }
        }}
      />

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete collection?"
        description={
          pendingDelete
            ? `“${pendingDelete.name}” will be removed, and its resources will stay safely in your Library as unassigned.`
            : ''
        }
        confirmLabel="Delete collection"
        destructive
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (pendingDelete) {
            deleteCollection(pendingDelete.id);
            setPendingDelete(null);
          }
        }}
      />
    </div>
  );
}
