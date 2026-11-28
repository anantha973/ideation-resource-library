import React, {useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Heart,
  Link2,
  Loader2,
  Plus,
  Sparkles,
  X,
} from 'lucide-react';
import {useLibrary} from '../../context/LibraryContext';
import {lookupUrlMetadata} from '../../services/metadataService';
import type {ContentType, Resource, SourcePlatform} from '../../types/library';
import {
  detectPlatformAndType,
  ensureHttpProtocol,
  extractFirstUrl,
  getDisplayDomain,
  isSafeHttpUrl,
} from '../../utils/url';
import {BottomSheet} from '../ui/BottomSheet';
import {PlatformIcon} from '../ui/PlatformIcon';
import {ResilientImage} from '../ui/ResilientImage';

interface AddResourceSheetProps {
  open: boolean;
  initialCollectionId?: string | null;
  onClose: () => void;
  onSaved: (resource: Resource) => void;
  onOpenExisting: (resourceId: string) => void;
}

export function AddResourceSheet({
  open,
  initialCollectionId = null,
  onClose,
  onSaved,
  onOpenExisting,
}: AddResourceSheetProps) {
  const {collections, tags, addResource, findDuplicateByUrl, createCollection} = useLibrary();

  const [urlInput, setUrlInput] = useState('');
  const [title, setTitle] = useState('');
  const [creator, setCreator] = useState('');
  const [description, setDescription] = useState('');
  const [durationOrReadTime, setDurationOrReadTime] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [sourcePlatform, setSourcePlatform] = useState<SourcePlatform>('web');
  const [contentType, setContentType] = useState<ContentType>('blog');
  const [collectionId, setCollectionId] = useState<string>(initialCollectionId || '');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [personalNotes, setPersonalNotes] = useState('');
  const [isFavourite, setIsFavourite] = useState(false);

  const [isFetching, setIsFetching] = useState(false);
  const [lookupNotice, setLookupNotice] = useState<string | null>(null);
  const [lookupSucceeded, setLookupSucceeded] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [newCollectionName, setNewCollectionName] = useState('');
  const [creatingCollection, setCreatingCollection] = useState(false);

  // Reset form when opened
  useEffect(() => {
    if (!open) return;
    setUrlInput('');
    setTitle('');
    setCreator('');
    setDescription('');
    setDurationOrReadTime('');
    setThumbnailUrl('');
    setSourcePlatform('web');
    setContentType('blog');
    setCollectionId(initialCollectionId || '');
    setSelectedTags([]);
    setTagInput('');
    setPersonalNotes('');
    setIsFavourite(false);
    setIsFetching(false);
    setLookupNotice(null);
    setLookupSucceeded(false);
    setErrorMsg(null);
    setCreatingCollection(false);
    setNewCollectionName('');
  }, [open, initialCollectionId]);

  const duplicateResource = useMemo(() => {
    const trimmed = urlInput.trim();
    if (!trimmed || trimmed.length < 6) return undefined;
    if (!isSafeHttpUrl(trimmed)) return undefined;
    return findDuplicateByUrl(trimmed);
  }, [urlInput, findDuplicateByUrl]);

  const handleUrlChange = (value: string) => {
    setUrlInput(value);
    setErrorMsg(null);
    if (value.trim().length >= 5) {
      const detected = detectPlatformAndType(value);
      setSourcePlatform(detected.sourcePlatform);
      setContentType(detected.contentType);
    }
  };

  const buildFallbackTitle = (
    platform: SourcePlatform,
    type: ContentType,
    rawUrl: string,
    creatorName: string,
  ): string => {
    const cleanCreator = creatorName.trim();
    if (platform === 'instagram') {
      return cleanCreator ? `Reel by ${cleanCreator}` : 'Saved Instagram Reel';
    }
    if (platform === 'youtube') {
      return cleanCreator ? `Video by ${cleanCreator}` : 'Saved YouTube Video';
    }
    const domain = getDisplayDomain(rawUrl);
    return type === 'blog' ? `Article from ${domain}` : domain;
  };

  const handleFetchMetadata = async (rawOverride?: string) => {
    const target = (rawOverride ?? urlInput).trim();
    if (!target) {
      setErrorMsg('Paste a link first to detect its details.');
      return;
    }
    if (!isSafeHttpUrl(target)) {
      setErrorMsg('Please enter a valid http:// or https:// web link.');
      return;
    }

    setErrorMsg(null);
    setLookupNotice(null);
    setIsFetching(true);

    // Clear previous lookup results so stale metadata from an earlier link never leaks
    setTitle('');
    setCreator('');
    setDescription('');
    setDurationOrReadTime('');
    setThumbnailUrl('');

    const detected = detectPlatformAndType(target);
    setSourcePlatform(detected.sourcePlatform);
    setContentType(detected.contentType);

    try {
      const result = await lookupUrlMetadata(target);
      setSourcePlatform(result.metadata.sourcePlatform);
      setContentType(result.metadata.contentType);
      setTitle(result.metadata.title || '');
      setCreator(result.metadata.creator || '');
      setDescription(result.metadata.description || '');
      setDurationOrReadTime(result.metadata.durationOrReadTime || '');
      setThumbnailUrl(result.metadata.thumbnailUrl || '');

      if (result.extractionStatus === 'success') {
        setLookupSucceeded(true);
        setLookupNotice('Details fetched automatically. Review or edit anything below.');
      } else if (result.extractionStatus === 'partial' && result.metadata.title) {
        setLookupSucceeded(true);
        setLookupNotice('Title fetched automatically — add any missing details if you like.');
      } else {
        setLookupSucceeded(false);
        setLookupNotice(
          result.message ||
            'Could not extract all details automatically. Save as-is or add a custom title below.',
        );
      }
    } finally {
      setIsFetching(false);
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const rawClip = e.clipboardData.getData('text').trim();
    const extracted = extractFirstUrl(rawClip) || (isSafeHttpUrl(rawClip) ? rawClip : null);
    if (extracted && isSafeHttpUrl(extracted)) {
      if (extracted !== rawClip) {
        e.preventDefault();
        setUrlInput(extracted);
      }
      window.setTimeout(() => {
        handleFetchMetadata(extracted);
      }, 40);
    }
  };

  const handleAddTag = (raw: string) => {
    const cleaned = raw.replace(/,/g, '').trim();
    if (!cleaned) return;
    if (!selectedTags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setSelectedTags((prev) => [...prev, cleaned]);
    }
    setTagInput('');
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag(tagInput);
    }
  };

  const handleCreateInlineCollection = () => {
    const clean = newCollectionName.trim();
    if (!clean) return;
    const created = createCollection(clean);
    setCollectionId(created.id);
    setNewCollectionName('');
    setCreatingCollection(false);
  };

  const handleTypeSelect = (nextType: ContentType) => {
    setContentType(nextType);
    if (nextType === 'video') setSourcePlatform('youtube');
    else if (nextType === 'reel') setSourcePlatform('instagram');
    else setSourcePlatform('web');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedUrl = urlInput.trim();
    if (!trimmedUrl || !isSafeHttpUrl(trimmedUrl)) {
      setErrorMsg('Please enter a valid web URL (e.g., https://...).');
      return;
    }

    const finalTitle =
      title.trim() || buildFallbackTitle(sourcePlatform, contentType, trimmedUrl, creator);

    const finalTags = tagInput.trim()
      ? [...selectedTags, tagInput.trim()]
      : selectedTags;

    const saved = addResource({
      title: finalTitle,
      description: description.trim() || null,
      originalUrl: ensureHttpProtocol(trimmedUrl),
      sourcePlatform,
      contentType,
      thumbnailUrl: thumbnailUrl.trim() || null,
      creator: creator.trim() || null,
      durationOrReadTime: durationOrReadTime.trim() || null,
      collectionId: collectionId || null,
      tagNames: finalTags,
      personalNotes,
      isFavourite,
    });

    onSaved(saved);
    onClose();
  };

  const suggestedTags = tags
    .filter((t) => !selectedTags.some((s) => s.toLowerCase() === t.name.toLowerCase()))
    .slice(0, 6);

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Save a resource"
      subtitle="Paste any YouTube, Instagram Reel, or web link."
      maxWidthClass="md:max-w-xl"
      footer={
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setIsFavourite((v) => !v)}
            aria-pressed={isFavourite}
            className={`flex min-h-[44px] items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              isFavourite
                ? 'bg-[var(--astryx-accent-soft)] text-[var(--astryx-accent)]'
                : 'text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]'
            }`}
          >
            <Heart size={16} className={isFavourite ? 'fill-current' : ''} />
            <span>{isFavourite ? 'Favourited' : 'Favourite'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-xl px-4 py-2 text-sm font-medium text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)] whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="add-resource-form"
              className="min-h-[44px] rounded-full bg-[var(--astryx-accent)] px-6 py-2 text-sm font-semibold text-[var(--astryx-accent-ink)] shadow-xs transition-colors hover:bg-[var(--astryx-accent-hover)] whitespace-nowrap shrink-0"
            >
              Save to library
            </button>
          </div>
        </div>
      }
    >
      <form id="add-resource-form" onSubmit={handleSubmit} className="space-y-4">
        {/* URL Paste & Lookup */}
        <div>
          <label
            htmlFor="resource-url"
            className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
          >
            Resource link
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <div className="relative flex-1">
              <Link2
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[var(--astryx-text-muted)]"
              />
              <input
                id="resource-url"
                type="url"
                inputMode="url"
                placeholder="https://youtube.com/watch?v=... or article URL"
                value={urlInput}
                onChange={(e) => handleUrlChange(e.target.value)}
                onPaste={handlePaste}
                className="min-h-[46px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] py-2.5 pr-3 pl-10 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
                required
              />
            </div>
            <button
              type="button"
              onClick={() => handleFetchMetadata()}
              disabled={isFetching || !urlInput.trim()}
              className="flex min-h-[46px] shrink-0 items-center gap-1.5 rounded-2xl border border-[var(--astryx-border-strong)] bg-[var(--astryx-bg-surface)] px-4 text-sm font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] disabled:opacity-50 whitespace-nowrap"
            >
              {isFetching ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Checking</span>
                </>
              ) : (
                <>
                  <Sparkles size={15} className="text-[var(--astryx-accent)]" />
                  <span>Fetch</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Duplicate detection banner */}
        {duplicateResource && (
          <div
            role="alert"
            className="flex items-start justify-between gap-3 rounded-2xl border border-[var(--astryx-status-progress)]/40 bg-[var(--astryx-status-progress-soft)] p-3.5"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                size={18}
                className="mt-0.5 shrink-0 text-[var(--astryx-status-progress)]"
              />
              <div className="text-xs leading-relaxed text-[var(--astryx-text-primary)]">
                <p className="font-semibold">Already in your library</p>
                <p className="mt-0.5 text-[var(--astryx-text-secondary)]">
                  “{duplicateResource.title}” matches this URL.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenExisting(duplicateResource.id);
              }}
              className="flex shrink-0 items-center gap-1 rounded-xl bg-[var(--astryx-bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--astryx-text-primary)] shadow-xs transition-colors hover:bg-[var(--astryx-bg-subtle)] whitespace-nowrap"
            >
              <span>Open</span>
              <ArrowUpRight size={13} />
            </button>
          </div>
        )}

        {/* Extraction status feedback */}
        {lookupNotice && (
          <div
            className={`flex items-start gap-2.5 rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
              lookupSucceeded
                ? 'bg-[var(--astryx-status-done-soft)] text-[var(--astryx-text-primary)]'
                : 'bg-[var(--astryx-bg-subtle)] text-[var(--astryx-text-secondary)]'
            }`}
          >
            {lookupSucceeded ? (
              <Check size={15} className="mt-0.5 shrink-0 text-[var(--astryx-status-done)]" />
            ) : (
              <AlertCircle size={15} className="mt-0.5 shrink-0 text-[var(--astryx-text-secondary)]" />
            )}
            <span>{lookupNotice}</span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="rounded-2xl bg-[var(--astryx-danger-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--astryx-danger)]"
          >
            {errorMsg}
          </div>
        )}

        {/* Live thumbnail preview if fetched */}
        {thumbnailUrl && (
          <div className="flex items-center gap-3 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)]/50 p-2.5">
            <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[var(--astryx-bg-subtle)]">
              <ResilientImage
                src={thumbnailUrl}
                alt={title || 'Preview'}
                platform={sourcePlatform}
                className="h-full w-full"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-medium text-[var(--astryx-text-primary)]">
                Preview image detected
              </p>
              <button
                type="button"
                onClick={() => setThumbnailUrl('')}
                className="mt-1 text-xs font-medium text-[var(--astryx-text-secondary)] underline underline-offset-2 hover:text-[var(--astryx-text-primary)]"
              >
                Remove thumbnail
              </button>
            </div>
          </div>
        )}

        {/* Detected Source Type selector */}
        <div>
          <span className="block text-xs font-semibold text-[var(--astryx-text-secondary)]">
            Resource type
          </span>
          <div className="mt-1.5 grid grid-cols-3 gap-2">
            {(
              [
                {type: 'video', platform: 'youtube', label: 'Video'},
                {type: 'reel', platform: 'instagram', label: 'Reel'},
                {type: 'blog', platform: 'web', label: 'Article'},
              ] as const
            ).map((opt) => {
              const active = contentType === opt.type;
              return (
                <button
                  key={opt.type}
                  type="button"
                  onClick={() => handleTypeSelect(opt.type)}
                  className={`flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent-soft)] text-[var(--astryx-text-primary)]'
                      : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]'
                  }`}
                >
                  <PlatformIcon platform={opt.platform} size={15} />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Title */}
        <div>
          <label
            htmlFor="resource-title"
            className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
          >
            Title{' '}
            <span className="font-normal text-[var(--astryx-text-muted)]">(optional if auto-filled)</span>
          </label>
          <input
            id="resource-title"
            type="text"
            placeholder={
              sourcePlatform === 'instagram'
                ? 'Optional — defaults to Saved Instagram Reel'
                : 'e.g. Designing with natural light'
            }
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrorMsg(null);
            }}
            className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
          />
        </div>

        {/* Creator & Duration/Reading Time */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="resource-creator"
              className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
            >
              {contentType === 'video'
                ? 'Channel name'
                : contentType === 'reel'
                  ? 'Creator handle'
                  : 'Publication / site'}
            </label>
            <input
              id="resource-creator"
              type="text"
              placeholder={
                contentType === 'video'
                  ? 'Never Too Small'
                  : contentType === 'reel'
                    ? 'studio.nord'
                    : 'Kinfolk'
              }
              value={creator}
              onChange={(e) => setCreator(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="resource-duration"
              className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
            >
              {contentType === 'blog' ? 'Reading time (optional)' : 'Duration (optional)'}
            </label>
            <input
              id="resource-duration"
              type="text"
              placeholder={contentType === 'blog' ? '5 min read' : '12:34'}
              value={durationOrReadTime}
              onChange={(e) => setDurationOrReadTime(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            />
          </div>
        </div>

        {/* Collection selector */}
        <div>
          <div className="flex items-center justify-between">
            <label
              htmlFor="resource-collection"
              className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
            >
              Collection
            </label>
            <button
              type="button"
              onClick={() => setCreatingCollection((v) => !v)}
              className="text-xs font-semibold text-[var(--astryx-accent)] hover:underline"
            >
              {creatingCollection ? 'Cancel new' : '+ New collection'}
            </button>
          </div>

          {creatingCollection ? (
            <div className="mt-1.5 flex items-center gap-2">
              <input
                type="text"
                placeholder="Collection name"
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
                className="min-h-[44px] flex-1 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCreateInlineCollection}
                className="min-h-[44px] rounded-2xl bg-[var(--astryx-accent)] px-4 text-xs font-semibold text-[var(--astryx-accent-ink)] whitespace-nowrap"
              >
                Create
              </button>
            </div>
          ) : (
            <select
              id="resource-collection"
              value={collectionId}
              onChange={(e) => setCollectionId(e.target.value)}
              className="mt-1.5 min-h-[44px] w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--astryx-text-primary)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            >
              <option value="">Unassigned (organise later in Inbox)</option>
              {collections.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.name}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* Tags */}
        <div>
          <label
            htmlFor="resource-tags"
            className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
          >
            Tags
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <input
              id="resource-tags"
              type="text"
              placeholder="Add a tag and press Enter"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              className="min-h-[44px] flex-1 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => handleAddTag(tagInput)}
              disabled={!tagInput.trim()}
              aria-label="Add tag"
              className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] hover:bg-[var(--astryx-bg-subtle)] disabled:opacity-40"
            >
              <Plus size={18} />
            </button>
          </div>

          {selectedTags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {selectedTags.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedTags((prev) => prev.filter((item) => item !== t))}
                  className="inline-flex items-center gap-1 rounded-xl bg-[var(--astryx-accent-soft)] px-2.5 py-1 text-xs font-medium text-[var(--astryx-text-primary)] hover:opacity-85"
                >
                  <span>{t}</span>
                  <X size={12} />
                </button>
              ))}
            </div>
          )}

          {suggestedTags.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-[var(--astryx-text-muted)]">Quick add:</span>
              {suggestedTags.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleAddTag(t.name)}
                  className="rounded-xl bg-[var(--astryx-bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--astryx-text-secondary)] transition-colors hover:text-[var(--astryx-text-primary)]"
                >
                  + {t.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Optional Note */}
        <div>
          <label
            htmlFor="resource-note"
            className="block text-xs font-semibold text-[var(--astryx-text-secondary)]"
          >
            Personal note (optional)
          </label>
          <textarea
            id="resource-note"
            rows={2}
            placeholder="Why are you saving this?"
            value={personalNotes}
            onChange={(e) => setPersonalNotes(e.target.value)}
            className="mt-1.5 w-full rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--astryx-text-primary)] placeholder:text-[var(--astryx-text-muted)] focus:border-[var(--astryx-accent)] focus:bg-[var(--astryx-bg-surface)] focus:outline-none"
          />
        </div>
      </form>
    </BottomSheet>
  );
}
