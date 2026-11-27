import React, {useEffect, useState} from 'react';
import type {Collection} from '../../types/library';
import {BottomSheet} from '../ui/BottomSheet';

interface CollectionModalProps {
  open: boolean;
  editingCollection?: Collection | null;
  onClose: () => void;
  onSubmit: (name: string, description: string | null) => void;
}

export function CollectionModal({
  open,
  editingCollection = null,
  onClose,
  onSubmit,
}: CollectionModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (!open) return;
    setName(editingCollection?.name || '');
    setDescription(editingCollection?.description || '');
  }, [open, editingCollection]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return;
    onSubmit(clean, description.trim() || null);
    onClose();
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={editingCollection ? 'Edit collection' : 'New collection'}
      subtitle="Organise saved videos, reels, and articles under one roof."
      footer={
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]"
          >
            Cancel
          </button>
          <button
            type="submit"
            form="collection-form"
            disabled={!name.trim()}
            className="min-h-[44px] rounded-full bg-[var(--astryx-accent)] px-6 py-2 text-sm font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)] disabled:opacity-45 whitespace-nowrap"
          >
            {editingCollection ? 'Save changes' : 'Create collection'}
          </button>
        </div>
      }
    >
      <form id="collection-form" onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="col-name"
            className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
          >
            Collection name
          </label>
          <input
            id="col-name"
            type="text"
            autoFocus
            placeholder="e.g. Architecture & Spaces"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={60}
            required
            className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-4 py-2.5 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="col-desc"
            className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
          >
            Short description (optional)
          </label>
          <textarea
            id="col-desc"
            rows={2}
            placeholder="What belongs in this collection?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={180}
            className="mt-1.5 w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-4 py-2.5 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
          />
        </div>
      </form>
    </BottomSheet>
  );
}
