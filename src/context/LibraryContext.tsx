import React, {createContext, useCallback, useContext, useEffect, useMemo, useState} from 'react';
import {libraryRepository} from '../services/libraryRepository';
import type {
  Collection,
  ConsumptionStatus,
  ContentType,
  Resource,
  SourcePlatform,
  Tag,
  ThemeMode,
} from '../types/library';
import {generateId, getDefaultStatus, toggleConsumedStatus} from '../utils/format';
import {ensureHttpProtocol, normalizeUrl} from '../utils/url';

export interface NewResourceInput {
  title: string;
  description?: string | null;
  originalUrl: string;
  sourcePlatform: SourcePlatform;
  contentType: ContentType;
  thumbnailUrl?: string | null;
  creator?: string | null;
  durationOrReadTime?: string | null;
  collectionId?: string | null;
  tagNames?: string[];
  personalNotes?: string;
  isFavourite?: boolean;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'neutral' | 'success' | 'warning';
}

interface LibraryContextValue {
  resources: Resource[];
  collections: Collection[];
  tags: Tag[];
  theme: ThemeMode;
  toast: ToastMessage | null;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  showToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: () => void;
  findDuplicateByUrl: (rawUrl: string) => Resource | undefined;
  addResource: (input: NewResourceInput) => Resource;
  updateResource: (
    id: string,
    patch: Partial<
      Pick<
        Resource,
        | 'title'
        | 'description'
        | 'originalUrl'
        | 'sourcePlatform'
        | 'contentType'
        | 'thumbnailUrl'
        | 'creator'
        | 'durationOrReadTime'
        | 'collectionId'
        | 'consumptionStatus'
        | 'isFavourite'
        | 'personalNotes'
        | 'isInbox'
      >
    >,
  ) => void;
  deleteResource: (id: string) => void;
  toggleFavourite: (id: string) => void;
  setConsumptionStatus: (id: string, status: ConsumptionStatus) => void;
  quickToggleConsumed: (id: string) => void;
  assignCollection: (resourceId: string, collectionId: string | null) => void;
  markInboxOrganised: (resourceId: string) => void;
  createCollection: (name: string, description?: string | null) => Collection;
  renameCollection: (id: string, name: string, description?: string | null) => void;
  deleteCollection: (id: string) => void;
  addTagToResource: (resourceId: string, tagName: string) => void;
  removeTagFromResource: (resourceId: string, tagId: string) => void;
  restoreDemoContent: () => void;
  resetLibrary: () => void;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

function applyThemeToDom(mode: ThemeMode) {
  const root = document.documentElement;
  root.classList.toggle('dark', mode === 'dark');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', mode === 'dark' ? '#141517' : '#F7F4EF');
  }
}

export function LibraryProvider({children}: {children: React.ReactNode}) {
  const [snapshot, setSnapshot] = useState(() => libraryRepository.loadSnapshot());
  const [theme, setThemeState] = useState<ThemeMode>(() => libraryRepository.loadTheme());
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    libraryRepository.saveSnapshot(snapshot);
  }, [snapshot]);

  useEffect(() => {
    applyThemeToDom(theme);
    libraryRepository.saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'neutral') => {
    setToast({id: generateId('toast'), text, tone});
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const findDuplicateByUrl = useCallback(
    (rawUrl: string) => {
      const canonical = normalizeUrl(rawUrl);
      if (!canonical) return undefined;
      return snapshot.resources.find((r) => r.canonicalUrl === canonical);
    },
    [snapshot.resources],
  );

  const addResource = useCallback(
    (input: NewResourceInput): Resource => {
      const now = new Date().toISOString();
      const safeOriginal = ensureHttpProtocol(input.originalUrl);
      const canonicalUrl = normalizeUrl(safeOriginal);
      const requestedNames = (input.tagNames || [])
        .map((n) => n.trim())
        .filter((n) => n.length > 0);

      let createdResource!: Resource;

      setSnapshot((prev) => {
        const nextTags = [...prev.tags];
        const tagIds: string[] = [];

        for (const name of requestedNames) {
          const existing = nextTags.find((t) => t.name.toLowerCase() === name.toLowerCase());
          if (existing) {
            if (!tagIds.includes(existing.id)) tagIds.push(existing.id);
          } else {
            const newTag: Tag = {
              id: generateId('tag'),
              name,
              createdAt: now,
            };
            nextTags.push(newTag);
            tagIds.push(newTag.id);
          }
        }

        createdResource = {
          id: generateId('res'),
          title: input.title.trim(),
          description: input.description?.trim() || null,
          originalUrl: safeOriginal,
          canonicalUrl,
          sourcePlatform: input.sourcePlatform,
          contentType: input.contentType,
          thumbnailUrl: input.thumbnailUrl?.trim() || null,
          creator: input.creator?.trim() || null,
          durationOrReadTime: input.durationOrReadTime?.trim() || null,
          metricLabel: null,
          publicationDate: now.slice(0, 10),
          collectionId: input.collectionId || null,
          tagIds,
          consumptionStatus: getDefaultStatus(input.contentType),
          isFavourite: Boolean(input.isFavourite),
          personalNotes: input.personalNotes?.trim() || '',
          // Newly saved resources appear in Inbox so the user can review & organise them
          isInbox: true,
          isDemo: false,
          createdAt: now,
          updatedAt: now,
        };

        return {
          ...prev,
          tags: nextTags,
          resources: [createdResource, ...prev.resources],
        };
      });

      showToast('Saved to Library & Inbox', 'success');
      return createdResource;
    },
    [showToast],
  );

  const updateResource = useCallback(
    (
      id: string,
      patch: Partial<
        Pick<
          Resource,
          | 'title'
          | 'description'
          | 'originalUrl'
          | 'sourcePlatform'
          | 'contentType'
          | 'thumbnailUrl'
          | 'creator'
          | 'durationOrReadTime'
          | 'collectionId'
          | 'consumptionStatus'
          | 'isFavourite'
          | 'personalNotes'
          | 'isInbox'
        >
      >,
    ) => {
      const now = new Date().toISOString();
      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => {
          if (item.id !== id) return item;
          const nextOriginal = patch.originalUrl
            ? ensureHttpProtocol(patch.originalUrl)
            : item.originalUrl;
          return {
            ...item,
            ...patch,
            originalUrl: nextOriginal,
            canonicalUrl: patch.originalUrl ? normalizeUrl(nextOriginal) : item.canonicalUrl,
            updatedAt: now,
          };
        }),
      }));
    },
    [],
  );

  const deleteResource = useCallback(
    (id: string) => {
      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.filter((r) => r.id !== id),
      }));
      showToast('Resource removed');
    },
    [showToast],
  );

  const toggleFavourite = useCallback(
    (id: string) => {
      let nextState = false;
      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => {
          if (item.id !== id) return item;
          nextState = !item.isFavourite;
          return {...item, isFavourite: nextState, updatedAt: new Date().toISOString()};
        }),
      }));
      showToast(nextState ? 'Added to Favourites' : 'Removed from Favourites');
    },
    [showToast],
  );

  const setConsumptionStatus = useCallback((id: string, status: ConsumptionStatus) => {
    setSnapshot((prev) => ({
      ...prev,
      resources: prev.resources.map((item) =>
        item.id === id ? {...item, consumptionStatus: status, updatedAt: new Date().toISOString()} : item,
      ),
    }));
  }, []);

  const quickToggleConsumed = useCallback(
    (id: string) => {
      let label = '';
      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => {
          if (item.id !== id) return item;
          const next = toggleConsumedStatus(item.consumptionStatus, item.contentType);
          label =
            next === 'read'
              ? 'Marked as read'
              : next === 'unread'
                ? 'Marked as unread'
                : next === 'watched'
                  ? 'Marked as watched'
                  : 'Marked as unwatched';
          return {...item, consumptionStatus: next, updatedAt: new Date().toISOString()};
        }),
      }));
      if (label) showToast(label);
    },
    [showToast],
  );

  const assignCollection = useCallback(
    (resourceId: string, collectionId: string | null) => {
      const targetCol = collectionId
        ? snapshot.collections.find((c) => c.id === collectionId)
        : null;
      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) =>
          item.id === resourceId
            ? {
                ...item,
                collectionId,
                isInbox: collectionId ? false : item.isInbox,
                updatedAt: new Date().toISOString(),
              }
            : item,
        ),
      }));
      showToast(targetCol ? `Moved to ${targetCol.name}` : 'Removed from collection');
    },
    [snapshot.collections, showToast],
  );

  const markInboxOrganised = useCallback(
    (resourceId: string) => {
      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) =>
          item.id === resourceId
            ? {...item, isInbox: false, updatedAt: new Date().toISOString()}
            : item,
        ),
      }));
      showToast('Marked as organised');
    },
    [showToast],
  );

  const createCollection = useCallback(
    (name: string, description?: string | null): Collection => {
      const now = new Date().toISOString();
      const created: Collection = {
        id: generateId('col'),
        name: name.trim(),
        description: description?.trim() || null,
        isDemo: false,
        createdAt: now,
        updatedAt: now,
      };
      setSnapshot((prev) => ({
        ...prev,
        collections: [created, ...prev.collections],
      }));
      showToast(`Created "${created.name}"`, 'success');
      return created;
    },
    [showToast],
  );

  const renameCollection = useCallback(
    (id: string, name: string, description?: string | null) => {
      const now = new Date().toISOString();
      setSnapshot((prev) => ({
        ...prev,
        collections: prev.collections.map((c) =>
          c.id === id
            ? {
                ...c,
                name: name.trim(),
                description: description !== undefined ? description?.trim() || null : c.description,
                updatedAt: now,
              }
            : c,
        ),
      }));
      showToast('Collection updated');
    },
    [showToast],
  );

  const deleteCollection = useCallback(
    (id: string) => {
      setSnapshot((prev) => ({
        ...prev,
        collections: prev.collections.filter((c) => c.id !== id),
        // Deleting a collection never deletes its resources—they become unassigned
        resources: prev.resources.map((r) =>
          r.collectionId === id ? {...r, collectionId: null, updatedAt: new Date().toISOString()} : r,
        ),
      }));
      showToast('Collection deleted — items kept in Library');
    },
    [showToast],
  );

  const addTagToResource = useCallback((resourceId: string, tagName: string) => {
    const clean = tagName.trim();
    if (!clean) return;
    const now = new Date().toISOString();

    setSnapshot((prev) => {
      let tag = prev.tags.find((t) => t.name.toLowerCase() === clean.toLowerCase());
      const nextTags = [...prev.tags];
      if (!tag) {
        tag = {id: generateId('tag'), name: clean, createdAt: now};
        nextTags.push(tag);
      }
      const tagId = tag.id;
      return {
        ...prev,
        tags: nextTags,
        resources: prev.resources.map((r) => {
          if (r.id !== resourceId) return r;
          if (r.tagIds.includes(tagId)) return r;
          return {...r, tagIds: [...r.tagIds, tagId], updatedAt: now};
        }),
      };
    });
  }, []);

  const removeTagFromResource = useCallback((resourceId: string, tagId: string) => {
    const now = new Date().toISOString();
    setSnapshot((prev) => ({
      ...prev,
      resources: prev.resources.map((r) =>
        r.id === resourceId
          ? {...r, tagIds: r.tagIds.filter((id) => id !== tagId), updatedAt: now}
          : r,
      ),
    }));
  }, []);

  const restoreDemoContent = useCallback(() => {
    setSnapshot((prev) => libraryRepository.restoreDemoData(prev));
    showToast('Demo content restored', 'success');
  }, [showToast]);

  const resetLibrary = useCallback(() => {
    setSnapshot(libraryRepository.resetAll());
    showToast('Library cleared');
  }, [showToast]);

  const value = useMemo<LibraryContextValue>(
    () => ({
      resources: snapshot.resources,
      collections: snapshot.collections,
      tags: snapshot.tags,
      theme,
      toast,
      toggleTheme,
      setTheme,
      showToast,
      dismissToast,
      findDuplicateByUrl,
      addResource,
      updateResource,
      deleteResource,
      toggleFavourite,
      setConsumptionStatus,
      quickToggleConsumed,
      assignCollection,
      markInboxOrganised,
      createCollection,
      renameCollection,
      deleteCollection,
      addTagToResource,
      removeTagFromResource,
      restoreDemoContent,
      resetLibrary,
    }),
    [
      snapshot.resources,
      snapshot.collections,
      snapshot.tags,
      theme,
      toast,
      toggleTheme,
      setTheme,
      showToast,
      dismissToast,
      findDuplicateByUrl,
      addResource,
      updateResource,
      deleteResource,
      toggleFavourite,
      setConsumptionStatus,
      quickToggleConsumed,
      assignCollection,
      markInboxOrganised,
      createCollection,
      renameCollection,
      deleteCollection,
      addTagToResource,
      removeTagFromResource,
      restoreDemoContent,
      resetLibrary,
    ],
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary(): LibraryContextValue {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used within LibraryProvider');
  return ctx;
}
