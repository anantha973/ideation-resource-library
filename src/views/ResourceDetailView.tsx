import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowLeft,
  Bookmark,
  Check,
  Edit3,
  ExternalLink,
  Folder,
  Heart,
  Play,
  Plus,
  Share2,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {BottomSheet} from '../components/ui/BottomSheet';
import {ConfirmDialog} from '../components/ui/ConfirmDialog';
import {PlatformIcon} from '../components/ui/PlatformIcon';
import {ResilientImage} from '../components/ui/ResilientImage';
import {useLibrary} from '../context/LibraryContext';
import type {ConsumptionStatus, ContentType, SourcePlatform} from '../types/library';
import {
  formatFullDate,
  formatRelativeDate,
  getPlatformLabel,
  getStatusOptions,
  isConsumed,
} from '../utils/format';
import {ensureHttpProtocol, getDisplayDomain, isSafeHttpUrl} from '../utils/url';

interface ResourceDetailViewProps {
  resourceId: string;
  onBack: () => void;
  onOpenCollection: (collectionId: string) => void;
  onFilterByTag?: (tagId: string) => void;
}

export function ResourceDetailView({
  resourceId,
  onBack,
  onOpenCollection,
  onFilterByTag,
}: ResourceDetailViewProps) {
  const {
    resources,
    collections,
    tags,
    updateResource,
    deleteResource,
    toggleFavourite,
    setConsumptionStatus,
    assignCollection,
    addTagToResource,
    removeTagFromResource,
    showToast,
  } = useLibrary();

  const resource = useMemo(
    () => resources.find((r) => r.id === resourceId),
    [resources, resourceId],
  );

  const [activeTab, setActiveTab] = useState<'about' | 'ai_summary' | 'notes'>('about');
  const [noteDraft, setNoteDraft] = useState(resource?.personalNotes || '');
  const [aiSummaryDraft, setAiSummaryDraft] = useState(resource?.aiSummary || '');
  const [editingAiSummary, setEditingAiSummary] = useState(false);
  const [addingTag, setAddingTag] = useState(false);
  const [newTagInput, setNewTagInput] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);

  // Edit metadata form state
  const [editTitle, setEditTitle] = useState('');
  const [editCreator, setEditCreator] = useState('');
  const [editUrl, setEditUrl] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editAiSummary, setEditAiSummary] = useState('');
  const [editDuration, setEditDuration] = useState('');
  const [editThumb, setEditThumb] = useState('');
  const [editType, setEditType] = useState<ContentType>('blog');
  const [editPlatform, setEditPlatform] = useState<SourcePlatform>('web');

  useEffect(() => {
    setNoteDraft(resource?.personalNotes || '');
    setAiSummaryDraft(resource?.aiSummary || '');
    setEditingAiSummary(false);
  }, [resource?.id, resource?.personalNotes, resource?.aiSummary]);

  if (!resource) {
    return (
      <div className="py-12 text-center">
        <p className="font-serif text-xl text-[var(--astryx-text-primary)]">
          This resource is no longer available.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 min-h-[44px] rounded-full bg-[var(--astryx-accent)] px-5 py-2 text-sm font-semibold text-[var(--astryx-accent-ink)]"
        >
          Back to library
        </button>
      </div>
    );
  }

  const assignedCollection = collections.find((c) => c.id === resource.collectionId) || null;
  const resourceTags = resource.tagIds
    .map((id) => tags.find((t) => t.id === id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const statusOptions = getStatusOptions(resource.contentType);
  const consumed = isConsumed(resource.consumptionStatus);
  const noteChanged = noteDraft !== resource.personalNotes;

  const openEditModal = () => {
    setEditTitle(resource.title);
    setEditCreator(resource.creator || '');
    setEditUrl(resource.originalUrl);
    setEditDescription(resource.description || '');
    setEditAiSummary(resource.aiSummary || '');
    setEditDuration(resource.durationOrReadTime || '');
    setEditThumb(resource.thumbnailUrl || '');
    setEditType(resource.contentType);
    setEditPlatform(resource.sourcePlatform);
    setEditOpen(true);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTitle.trim() || !isSafeHttpUrl(editUrl)) return;
    updateResource(resource.id, {
      title: editTitle.trim(),
      creator: editCreator.trim() || null,
      originalUrl: ensureHttpProtocol(editUrl),
      description: editDescription.trim() || null,
      aiSummary: editAiSummary.trim() || null,
      durationOrReadTime: editDuration.trim() || null,
      thumbnailUrl: editThumb.trim() || null,
      contentType: editType,
      sourcePlatform: editPlatform,
    });
    showToast('Resource updated', 'success');
    setEditOpen(false);
  };

  const handleSaveNotes = () => {
    updateResource(resource.id, {personalNotes: noteDraft});
    showToast('Notes saved', 'success');
  };

  const handleSaveAiSummary = () => {
    updateResource(resource.id, {aiSummary: aiSummaryDraft.trim() || null});
    setEditingAiSummary(false);
    showToast('AI summary saved', 'success');
  };

  const aiSummaryLines = useMemo(() => {
    const raw = resource.aiSummary?.trim();
    if (!raw) return [];
    return raw
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => l.replace(/^[•\-*]\s*/, ''));
  }, [resource.aiSummary]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(resource.originalUrl);
      showToast('Original link copied');
    } catch {
      showToast('Link ready to open above');
    }
  };

  const handleAddTagSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newTagInput.trim();
    if (!clean) return;
    addTagToResource(resource.id, clean);
    setNewTagInput('');
    setAddingTag(false);
  };

  const safeHref = isSafeHttpUrl(resource.originalUrl) ? resource.originalUrl : undefined;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Top Action Bar — matches Mockup 3 Detail Header */}
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="-ml-2 flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-sm font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)]"
        >
          <ArrowLeft size={20} />
          <span className="hidden sm:inline">Back</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="Copy resource link"
            title="Copy link"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)]"
          >
            <Share2 size={19} />
          </button>
          <button
            type="button"
            onClick={openEditModal}
            aria-label="Edit metadata"
            title="Edit details"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)]"
          >
            <Edit3 size={19} />
          </button>
          <button
            type="button"
            onClick={() => setConfirmDeleteOpen(true)}
            aria-label="Delete resource"
            title="Delete resource"
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--astryx-danger)] transition-colors hover:bg-[var(--astryx-danger-soft)]"
          >
            <Trash2 size={19} />
          </button>
        </div>
      </div>

      {/* Hero Preview Image */}
      <div
        className={`relative overflow-hidden rounded-[24px] bg-[var(--astryx-bg-subtle)] shadow-[var(--astryx-shadow-card)] ${
          resource.contentType === 'reel'
            ? 'mx-auto aspect-[9/16] max-h-[460px] w-full max-w-[270px]'
            : 'aspect-video w-full'
        }`}
      >
        <ResilientImage
          src={resource.thumbnailUrl}
          alt={resource.title}
          platform={resource.sourcePlatform}
          fallbackTitle={resource.title}
          className="h-full w-full"
        />

        {/* Video / Reel Play Trigger Overlay matching Mockup 3 */}
        {(resource.contentType === 'video' || resource.contentType === 'reel') && safeHref && (
          <a
            href={safeHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${resource.title} in new tab`}
            className="group absolute inset-0 flex items-center justify-center bg-black/15 transition-colors hover:bg-black/25"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/65 text-white shadow-lg backdrop-blur-xs transition-transform group-hover:scale-105">
              <Play size={24} className="ml-0.5 fill-current" />
            </span>
          </a>
        )}

        {resource.durationOrReadTime && resource.contentType !== 'blog' && (
          <span className="absolute right-3 bottom-3 rounded-lg bg-black/75 px-2.5 py-1 text-xs font-semibold text-white tabular-nums backdrop-blur-xs">
            {resource.durationOrReadTime}
          </span>
        )}

        {/* Read / Watched checkmark indicator matching Mockup 3 Article detail */}
        {consumed && (
          <span
            aria-label={resource.contentType === 'blog' ? 'Read' : 'Watched'}
            className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--astryx-status-done)] text-white shadow-sm"
          >
            <Check size={18} strokeWidth={2.5} />
          </span>
        )}
      </div>

      {/* Title & Source Metadata */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--astryx-text-secondary)]">
          <PlatformIcon platform={resource.sourcePlatform} size={16} />
          <span>{getPlatformLabel(resource.sourcePlatform)}</span>
          <span aria-hidden="true">·</span>
          <span>Saved {formatRelativeDate(resource.createdAt)}</span>
        </div>

        <h1 className="font-serif text-[28px] font-semibold leading-tight tracking-tight text-[var(--astryx-text-primary)] sm:text-[34px]">
          {resource.title}
        </h1>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[var(--astryx-text-secondary)]">
          <span className="font-medium text-[var(--astryx-text-primary)]">
            {resource.creator || getDisplayDomain(resource.originalUrl)}
          </span>
          {resource.durationOrReadTime && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{resource.durationOrReadTime}</span>
            </>
          )}
          {resource.metricLabel && (
            <>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{resource.metricLabel}</span>
            </>
          )}
        </div>

        {/* Primary Action Strip — matches Mockup 3 Video Detail */}
        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          {safeHref && (
            <a
              href={safeHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--astryx-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--astryx-accent-ink)] shadow-xs transition-colors hover:bg-[var(--astryx-accent-hover)] sm:flex-initial whitespace-nowrap"
            >
              <ExternalLink size={16} />
              <span>Open original</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => toggleFavourite(resource.id)}
            aria-pressed={resource.isFavourite}
            className={`flex min-h-[46px] items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
              resource.isFavourite
                ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent-soft)] text-[var(--astryx-text-primary)]'
                : 'border-[var(--astryx-border-strong)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)]'
            }`}
          >
            <Heart
              size={16}
              className={
                resource.isFavourite
                  ? 'fill-[var(--astryx-accent)] text-[var(--astryx-accent)]'
                  : ''
              }
            />
            <span>{resource.isFavourite ? 'Favourited' : 'Favourite'}</span>
          </button>

          <button
            type="button"
            onClick={openEditModal}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[var(--astryx-border-strong)] bg-[var(--astryx-bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] whitespace-nowrap"
          >
            <Edit3 size={15} />
            <span>Edit</span>
          </button>
        </div>
      </section>

      {/* Consumption Status & Collection Controls */}
      <section className="grid grid-cols-1 gap-4 rounded-[22px] border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] p-4 sm:grid-cols-2 sm:p-5">
        <div>
          <span className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
            Status
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="Consumption status">
            {statusOptions.map((opt) => {
              const active = resource.consumptionStatus === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setConsumptionStatus(resource.id, opt.value as ConsumptionStatus)}
                  aria-pressed={active}
                  className={`flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? opt.value === 'watched' || opt.value === 'read'
                        ? 'bg-[var(--astryx-status-done-soft)] text-[var(--astryx-status-done)]'
                        : opt.value === 'in_progress'
                          ? 'bg-[var(--astryx-status-progress-soft)] text-[var(--astryx-status-progress)]'
                          : 'bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)]'
                      : 'bg-[var(--astryx-bg-subtle)] text-[var(--astryx-text-secondary)] hover:text-[var(--astryx-text-primary)]'
                  }`}
                >
                  {active && <Check size={13} strokeWidth={2.5} />}
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label
            htmlFor="detail-collection"
            className="flex items-center justify-between text-xs font-semibold text-[var(--astryx-text-secondary)]"
          >
            <span>Collection</span>
            {assignedCollection && (
              <button
                type="button"
                onClick={() => onOpenCollection(assignedCollection.id)}
                className="font-medium text-[var(--astryx-accent)] hover:underline"
              >
                View collection
              </button>
            )}
          </label>
          <div className="relative mt-2">
            <Folder
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--astryx-text-secondary)]"
            />
            <select
              id="detail-collection"
              value={resource.collectionId || ''}
              onChange={(e) => assignCollection(resource.id, e.target.value || null)}
              className="min-h-[42px] w-full rounded-xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] py-2 pr-3 pl-9 text-sm font-medium text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:outline-none"
            >
              <option value="">Unassigned</option>
              {collections.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Tags Section — interactive tag management matching Mockup 3 */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[var(--astryx-text-primary)]">Tags</h2>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {resourceTags.map((tag) => (
            <span
              key={tag.id}
              className="inline-flex min-h-[34px] items-center overflow-hidden rounded-full bg-[var(--astryx-bg-subtle)] text-xs font-medium text-[var(--astryx-text-primary)]"
            >
              <button
                type="button"
                onClick={() => onFilterByTag?.(tag.id)}
                title={`Browse all items tagged #${tag.name}`}
                className="py-1 pr-1.5 pl-3.5 transition-colors hover:text-[var(--astryx-accent)]"
              >
                #{tag.name}
              </button>
              <button
                type="button"
                onClick={() => removeTagFromResource(resource.id, tag.id)}
                aria-label={`Remove tag ${tag.name}`}
                title={`Remove tag ${tag.name}`}
                className="flex h-[34px] items-center pr-2.5 pl-1 text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-danger-soft)] hover:text-[var(--astryx-danger)]"
              >
                <X size={12} />
              </button>
            </span>
          ))}

          {addingTag ? (
            <form onSubmit={handleAddTagSubmit} className="inline-flex items-center gap-1.5">
              <input
                type="text"
                autoFocus
                placeholder="Tag name"
                value={newTagInput}
                onChange={(e) => setNewTagInput(e.target.value)}
                onBlur={() => {
                  if (!newTagInput.trim()) setAddingTag(false);
                }}
                className="h-[34px] w-32 rounded-full border border-[var(--astryx-accent)] bg-[var(--astryx-bg-surface)] px-3 text-xs text-[var(--astryx-text-primary)] focus:outline-none"
              />
              <button
                type="submit"
                className="h-[34px] rounded-full bg-[var(--astryx-accent)] px-3 text-xs font-semibold text-[var(--astryx-accent-ink)]"
              >
                Add
              </button>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setAddingTag(true)}
              aria-label="Add tag"
              className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-dashed border-[var(--astryx-border-strong)] px-3 py-1 text-xs font-medium text-[var(--astryx-text-secondary)] transition-colors hover:border-[var(--astryx-accent)] hover:text-[var(--astryx-text-primary)]"
            >
              <Plus size={13} />
              <span>Add tag</span>
            </button>
          )}
        </div>
      </section>

      {/* About, AI Summary & Personal Notes Tabs */}
      <section className="space-y-4">
        <div
          role="tablist"
          aria-label="Resource information tabs"
          className="flex items-center gap-6 border-b border-[var(--astryx-border)]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'about'}
            onClick={() => setActiveTab('about')}
            className={`relative pb-3 text-sm font-semibold transition-colors ${
              activeTab === 'about'
                ? 'text-[var(--astryx-text-primary)]'
                : 'text-[var(--astryx-text-secondary)] hover:text-[var(--astryx-text-primary)]'
            }`}
          >
            About
            {activeTab === 'about' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--astryx-accent)]" />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'ai_summary'}
            onClick={() => setActiveTab('ai_summary')}
            className={`relative flex items-center gap-1.5 pb-3 text-sm font-semibold transition-colors ${
              activeTab === 'ai_summary'
                ? 'text-[var(--astryx-text-primary)]'
                : 'text-[var(--astryx-text-secondary)] hover:text-[var(--astryx-text-primary)]'
            }`}
          >
            <Sparkles
              size={14}
              className={
                aiSummaryLines.length > 0
                  ? 'text-[var(--astryx-accent)]'
                  : 'text-[var(--astryx-text-muted)]'
              }
            />
            <span>AI Summary</span>
            {activeTab === 'ai_summary' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--astryx-accent)]" />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'notes'}
            onClick={() => setActiveTab('notes')}
            className={`relative flex items-center gap-1.5 pb-3 text-sm font-semibold transition-colors ${
              activeTab === 'notes'
                ? 'text-[var(--astryx-text-primary)]'
                : 'text-[var(--astryx-text-secondary)] hover:text-[var(--astryx-text-primary)]'
            }`}
          >
            <span>Notes</span>
            {resource.personalNotes.trim().length > 0 && (
              <Bookmark size={12} className="fill-[var(--astryx-accent)] text-[var(--astryx-accent)]" />
            )}
            {activeTab === 'notes' && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--astryx-accent)]" />
            )}
          </button>
        </div>

        {activeTab === 'about' ? (
          <div className="space-y-4">
            <p className="text-[15px] leading-relaxed text-[var(--astryx-text-primary)]">
              {resource.description ||
                'No description saved for this item yet. Use Edit to add a summary.'}
            </p>

            {aiSummaryLines.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveTab('ai_summary')}
                className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-2xl border border-[var(--astryx-accent)]/25 bg-[var(--astryx-accent-soft)]/55 px-4 py-3 text-left transition-colors hover:bg-[var(--astryx-accent-soft)]"
              >
                <span className="flex min-w-0 items-center gap-2.5 text-sm">
                  <Sparkles size={16} className="shrink-0 text-[var(--astryx-accent)]" />
                  <span className="truncate font-medium text-[var(--astryx-text-primary)]">
                    {aiSummaryLines[0]}
                  </span>
                </span>
                <span className="shrink-0 text-xs font-semibold text-[var(--astryx-accent)]">
                  Read takeaways
                </span>
              </button>
            )}

            <dl className="grid grid-cols-1 gap-3 rounded-2xl bg-[var(--astryx-bg-subtle)]/70 p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-medium text-[var(--astryx-text-muted)]">Original URL</dt>
                <dd className="mt-1 truncate">
                  {safeHref ? (
                    <a
                      href={safeHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[var(--astryx-accent)] underline underline-offset-2"
                    >
                      {resource.originalUrl}
                    </a>
                  ) : (
                    <span>{resource.originalUrl}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-[var(--astryx-text-muted)]">Date saved</dt>
                <dd className="mt-1 font-medium text-[var(--astryx-text-primary)] tabular-nums">
                  {formatFullDate(resource.createdAt)}
                </dd>
              </div>
            </dl>

            {/* Quick note jump bar matching Mockup 3 */}
            <button
              type="button"
              onClick={() => setActiveTab('notes')}
              className="flex min-h-[48px] w-full items-center gap-3 rounded-2xl bg-[var(--astryx-bg-subtle)] px-4 py-3 text-left text-sm text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-border)]/70"
            >
              <Edit3 size={16} className="shrink-0" />
              <span className="truncate">
                {resource.personalNotes.trim()
                  ? resource.personalNotes
                  : 'Add a personal note...'}
              </span>
            </button>
          </div>
        ) : activeTab === 'ai_summary' ? (
          <div className="space-y-3">
            {editingAiSummary ? (
              <div className="space-y-3">
                <label htmlFor="ai-summary-editor" className="sr-only">
                  AI summary bullet points
                </label>
                <textarea
                  id="ai-summary-editor"
                  rows={6}
                  placeholder="One short takeaway per line..."
                  value={aiSummaryDraft}
                  onChange={(e) => setAiSummaryDraft(e.target.value)}
                  className="w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] p-4 text-[15px] leading-relaxed text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:outline-none"
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAiSummaryDraft(resource.aiSummary || '');
                      setEditingAiSummary(false);
                    }}
                    className="min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveAiSummary}
                    className="min-h-[40px] rounded-full bg-[var(--astryx-accent)] px-5 py-2 text-xs font-semibold text-[var(--astryx-accent-ink)] hover:bg-[var(--astryx-accent-hover)]"
                  >
                    Save AI summary
                  </button>
                </div>
              </div>
            ) : aiSummaryLines.length > 0 ? (
              <div className="rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--astryx-accent)]">
                    <Sparkles size={14} />
                    <span>Key takeaways</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditingAiSummary(true)}
                    className="rounded-lg px-2 py-1 text-xs font-medium text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
                  >
                    Edit
                  </button>
                </div>
                <ul className="space-y-2.5">
                  {aiSummaryLines.map((line, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[var(--astryx-text-primary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--astryx-accent)]"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--astryx-border-strong)] bg-[var(--astryx-bg-subtle)]/40 p-5 text-center">
                <Sparkles size={20} className="mx-auto text-[var(--astryx-text-muted)]" />
                <p className="mt-2 text-sm font-medium text-[var(--astryx-text-primary)]">
                  No AI summary yet
                </p>
                <p className="mt-1 text-xs text-[var(--astryx-text-muted)]">
                  Add quick bullet-point takeaways so you can skim this link in seconds.
                </p>
                <button
                  type="button"
                  onClick={() => setEditingAiSummary(true)}
                  className="mt-3 min-h-[40px] rounded-full bg-[var(--astryx-accent)] px-4 py-2 text-xs font-semibold text-[var(--astryx-accent-ink)] hover:bg-[var(--astryx-accent-hover)]"
                >
                  Add AI summary
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <label htmlFor="personal-notes-editor" className="sr-only">
              Personal notes
            </label>
            <textarea
              id="personal-notes-editor"
              rows={5}
              placeholder="Write down key takeaways, timestamps, quotes, or why you saved this..."
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              className="w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] p-4 text-[15px] leading-relaxed text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:outline-none"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs text-[var(--astryx-text-muted)]">
                {noteChanged ? 'Unsaved changes' : 'Saved in your library'}
              </span>
              <button
                type="button"
                disabled={!noteChanged}
                onClick={handleSaveNotes}
                className="min-h-[42px] rounded-full bg-[var(--astryx-accent)] px-5 py-2 text-xs font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)] disabled:opacity-45 whitespace-nowrap"
              >
                Save note
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Edit Metadata Sheet */}
      <BottomSheet
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Edit resource details"
        footer={
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="edit-resource-form"
              className="min-h-[44px] rounded-full bg-[var(--astryx-accent)] px-6 py-2 text-sm font-semibold text-[var(--astryx-accent-ink)] hover:bg-[var(--astryx-accent-hover)]"
            >
              Save changes
            </button>
          </div>
        }
      >
        <form id="edit-resource-form" onSubmit={handleSaveEdit} className="space-y-4">
          <div>
            <label htmlFor="edit-title" className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
              Title
            </label>
            <input
              id="edit-title"
              type="text"
              required
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="edit-creator" className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
                Creator / Publication
              </label>
              <input
                id="edit-creator"
                type="text"
                value={editCreator}
                onChange={(e) => setEditCreator(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="edit-duration" className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
                Duration / Read time
              </label>
              <input
                id="edit-duration"
                type="text"
                value={editDuration}
                onChange={(e) => setEditDuration(e.target.value)}
                className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="edit-url" className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
              Original URL
            </label>
            <input
              id="edit-url"
              type="url"
              required
              value={editUrl}
              onChange={(e) => setEditUrl(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="edit-type" className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
              Content type
            </label>
            <select
              id="edit-type"
              value={editType}
              onChange={(e) => {
                const next = e.target.value as ContentType;
                setEditType(next);
                setEditPlatform(next === 'video' ? 'youtube' : next === 'reel' ? 'instagram' : 'web');
              }}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:outline-none"
            >
              <option value="video">YouTube Video / Short</option>
              <option value="reel">Instagram Reel</option>
              <option value="blog">Blog / Article</option>
            </select>
          </div>

          <div>
            <label htmlFor="edit-thumb" className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
              Thumbnail URL (optional)
            </label>
            <input
              id="edit-thumb"
              type="text"
              value={editThumb}
              onChange={(e) => setEditThumb(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="edit-desc" className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
              Description
            </label>
            <textarea
              id="edit-desc"
              rows={3}
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="edit-ai-summary" className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
              AI Summary (one bullet per line)
            </label>
            <textarea
              id="edit-ai-summary"
              rows={4}
              value={editAiSummary}
              onChange={(e) => setEditAiSummary(e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            />
          </div>
        </form>
      </BottomSheet>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={confirmDeleteOpen}
        title="Delete this resource?"
        description={`“${resource.title}” and its personal notes will be permanently deleted from your library.`}
        confirmLabel="Delete resource"
        destructive
        onCancel={() => setConfirmDeleteOpen(false)}
        onConfirm={() => {
          deleteResource(resource.id);
          setConfirmDeleteOpen(false);
          onBack();
        }}
      />
    </div>
  );
}
