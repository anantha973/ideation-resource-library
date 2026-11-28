import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  clearLocalPersonalItems,
  libraryRepository,
  loadCloudCache,
  saveCloudCache,
} from '../services/libraryRepository';
import {supabaseRepository} from '../services/supabaseRepository';
import type {
  Collection,
  ConsumptionStatus,
  ContentType,
  LibrarySnapshot,
  Resource,
  SourcePlatform,
  SyncStatus,
  Tag,
  ThemeMode,
} from '../types/library';
import {generateId, getDefaultStatus, toggleConsumedStatus} from '../utils/format';
import {ensureHttpProtocol, normalizeUrl} from '../utils/url';
import {useAuth} from './AuthContext';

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
  aiSummary?: string | null;
  isFavourite?: boolean;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone?: 'neutral' | 'success' | 'warning';
}

interface MergeResult {
  nextSnapshot: LibrarySnapshot;
  addedResources: Resource[];
  addedCollections: Collection[];
  addedTags: Tag[];
  addedCount: number;
  skippedDuplicates: number;
}

function mergeLibrarySnapshots(
  prev: LibrarySnapshot,
  incoming: Partial<LibrarySnapshot>,
  mode: 'merge' | 'replace' = 'merge',
): MergeResult {
  const incomingResources = Array.isArray(incoming.resources) ? incoming.resources : [];
  const incomingCollections = Array.isArray(incoming.collections) ? incoming.collections : [];
  const incomingTags = Array.isArray(incoming.tags) ? incoming.tags : [];

  if (mode === 'replace') {
    return {
      nextSnapshot: {
        resources: incomingResources,
        collections: incomingCollections,
        tags: incomingTags,
        seeded: true,
      },
      addedResources: incomingResources,
      addedCollections: incomingCollections,
      addedTags: incomingTags,
      addedCount: incomingResources.length,
      skippedDuplicates: 0,
    };
  }

  const nextTags = [...prev.tags];
  const addedTags: Tag[] = [];
  const tagNameToId = new Map<string, string>();
  for (const t of nextTags) tagNameToId.set(t.name.toLowerCase(), t.id);
  const incomingTagIdMap = new Map<string, string>();

  for (const t of incomingTags) {
    if (!t?.name) continue;
    const existingId = tagNameToId.get(t.name.toLowerCase());
    if (existingId) {
      incomingTagIdMap.set(t.id, existingId);
    } else {
      nextTags.push(t);
      addedTags.push(t);
      tagNameToId.set(t.name.toLowerCase(), t.id);
      incomingTagIdMap.set(t.id, t.id);
    }
  }

  const nextCollections = [...prev.collections];
  const addedCollections: Collection[] = [];
  const existingColIds = new Set(nextCollections.map((c) => c.id));
  const colNameToId = new Map<string, string>();
  for (const c of nextCollections) colNameToId.set(c.name.toLowerCase(), c.id);
  const incomingColIdMap = new Map<string, string>();

  for (const c of incomingCollections) {
    if (!c?.name) continue;
    const byName = colNameToId.get(c.name.toLowerCase());
    if (byName) {
      incomingColIdMap.set(c.id, byName);
    } else if (!existingColIds.has(c.id)) {
      nextCollections.push(c);
      addedCollections.push(c);
      existingColIds.add(c.id);
      colNameToId.set(c.name.toLowerCase(), c.id);
      incomingColIdMap.set(c.id, c.id);
    }
  }

  const seenUrls = new Set(prev.resources.map((r) => r.canonicalUrl));
  const addedResources: Resource[] = [];
  let skippedDuplicates = 0;

  for (const r of incomingResources) {
    if (!r?.originalUrl) continue;
    const canonical = r.canonicalUrl || normalizeUrl(r.originalUrl);
    if (seenUrls.has(canonical)) {
      skippedDuplicates++;
      continue;
    }
    seenUrls.add(canonical);
    addedResources.push({
      ...r,
      canonicalUrl: canonical,
      collectionId: r.collectionId ? incomingColIdMap.get(r.collectionId) || null : null,
      tagIds: (r.tagIds || []).map((tid) => incomingTagIdMap.get(tid) || tid),
    });
  }

  return {
    nextSnapshot: {
      resources: [...addedResources, ...prev.resources],
      collections: nextCollections,
      tags: nextTags,
      seeded: true,
    },
    addedResources,
    addedCollections,
    addedTags,
    addedCount: addedResources.length,
    skippedDuplicates,
  };
}

interface LibraryContextValue {
  resources: Resource[];
  collections: Collection[];
  tags: Tag[];
  theme: ThemeMode;
  toast: ToastMessage | null;
  syncStatus: SyncStatus;
  syncError: string | null;
  retryCloudSync: () => Promise<void>;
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
        | 'aiSummary'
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
  bulkAssignCollection: (ids: string[], collectionId: string | null) => void;
  bulkAddTag: (ids: string[], tagName: string) => void;
  bulkMarkConsumed: (ids: string[], consumed: boolean) => void;
  bulkSetFavourite: (ids: string[], isFavourite: boolean) => void;
  bulkMarkInboxOrganised: (ids: string[]) => void;
  bulkDeleteResources: (ids: string[]) => void;
  importLibrarySnapshot: (
    incoming: Partial<LibrarySnapshot>,
    mode?: 'merge' | 'replace',
  ) => {addedCount: number; skippedDuplicates: number};
  restoreInitialLibrary: () => void;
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
  const {user} = useAuth();
  const [snapshot, setSnapshot] = useState<LibrarySnapshot>(() => libraryRepository.loadSnapshot());
  const [theme, setThemeState] = useState<ThemeMode>(() => libraryRepository.loadTheme());
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local');
  const [syncError, setSyncError] = useState<string | null>(null);

  const snapshotRef = useRef(snapshot);
  snapshotRef.current = snapshot;

  const themeRef = useRef(theme);
  themeRef.current = theme;

  const activeUserIdRef = useRef<string | null>(null);
  const cloudReadyUserIdRef = useRef<string | null>(null);
  const pendingWritesRef = useRef(0);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'neutral') => {
    setToast({id: generateId('toast'), text, tone});
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const runCloudSync = useCallback(
    (task: (userId: string) => Promise<void>) => {
      const userId = activeUserIdRef.current;
      if (!userId) return;

      pendingWritesRef.current += 1;
      setSyncStatus('syncing');

      void task(userId)
        .then(() => {
          pendingWritesRef.current = Math.max(0, pendingWritesRef.current - 1);
          if (pendingWritesRef.current === 0 && activeUserIdRef.current === userId) {
            setSyncStatus('synced');
            setSyncError(null);
          }
        })
        .catch((err: unknown) => {
          pendingWritesRef.current = Math.max(0, pendingWritesRef.current - 1);
          const msg = err instanceof Error ? err.message : 'Cloud sync error';
          if (activeUserIdRef.current === userId) {
            setSyncStatus('error');
            setSyncError(msg);
          }
          showToast('Cloud sync failed — check your connection', 'warning');
        });
    },
    [showToast],
  );

  const loadUserCloudLibrary = useCallback(
    async (userId: string) => {
      cloudReadyUserIdRef.current = null;
      const cached = loadCloudCache(userId);
      if (cached) {
        setSnapshot(cached);
      }
      setSyncStatus('loading');
      setSyncError(null);

      try {
        const localSnapshot = libraryRepository.loadSnapshot();
        const cloud = await supabaseRepository.fetchCloudLibrary(userId);
        if (activeUserIdRef.current !== userId) return;

        let finalSnapshot = cloud.snapshot;

        if (!cloud.hasPreferences) {
          // First-time cloud user: seed with local snapshot (preserving any user-added items)
          finalSnapshot = {
            ...localSnapshot,
            seeded: true,
          };
          await Promise.all([
            supabaseRepository.upsertCollections(userId, finalSnapshot.collections),
            supabaseRepository.upsertTags(userId, finalSnapshot.tags),
            supabaseRepository.upsertResources(userId, finalSnapshot.resources),
            supabaseRepository.savePreferences(userId, {
              seeded: true,
              theme: themeRef.current,
            }),
          ]);
          const personalCount = finalSnapshot.resources.filter(
            (r) => !r.isDemo && !r.id.startsWith('res_rohit_'),
          ).length;
          if (personalCount > 0) {
            clearLocalPersonalItems();
            showToast(
              `Synced ${personalCount} local ${personalCount === 1 ? 'item' : 'items'} to your cloud library`,
              'success',
            );
          }
        } else {
          // Existing cloud user: merge only user-added local items created while signed out
          const localPersonalResources = localSnapshot.resources.filter(
            (r) => !r.isDemo && !r.id.startsWith('res_rohit_'),
          );
          const localPersonalCollections = localSnapshot.collections.filter(
            (c) => !c.isDemo && !c.id.startsWith('col_rohit_'),
          );
          if (localPersonalResources.length > 0 || localPersonalCollections.length > 0) {
            const merged = mergeLibrarySnapshots(
              cloud.snapshot,
              {
                resources: localPersonalResources,
                collections: localPersonalCollections,
                tags: localSnapshot.tags,
              },
              'merge',
            );

            if (
              merged.addedResources.length > 0 ||
              merged.addedCollections.length > 0 ||
              merged.addedTags.length > 0
            ) {
              await Promise.all([
                supabaseRepository.upsertCollections(userId, merged.addedCollections),
                supabaseRepository.upsertTags(userId, merged.addedTags),
                supabaseRepository.upsertResources(userId, merged.addedResources),
              ]);
              finalSnapshot = merged.nextSnapshot;
              showToast(
                `Merged ${merged.addedResources.length} local ${merged.addedResources.length === 1 ? 'item' : 'items'} into your cloud library`,
                'success',
              );
            }
            clearLocalPersonalItems();
          }

          if (cloud.theme && cloud.theme !== themeRef.current) {
            setThemeState(cloud.theme);
          }
        }

        if (activeUserIdRef.current !== userId) return;
        cloudReadyUserIdRef.current = userId;
        setSnapshot(finalSnapshot);
        saveCloudCache(userId, finalSnapshot);
        setSyncStatus('synced');
      } catch (err: unknown) {
        if (activeUserIdRef.current !== userId) return;
        const msg = err instanceof Error ? err.message : 'Failed to load cloud library';
        setSyncStatus('error');
        setSyncError(msg);
        showToast('Could not reach Supabase — using cached library', 'warning');
      }
    },
    [showToast],
  );

  // React to auth user transitions + subscribe to Supabase Realtime updates
  useEffect(() => {
    const userId = user?.id ?? null;
    const prevUserId = activeUserIdRef.current;
    activeUserIdRef.current = userId;
    pendingWritesRef.current = 0;

    if (!userId) {
      cloudReadyUserIdRef.current = null;
      setSyncStatus('local');
      setSyncError(null);
      if (prevUserId) {
        setSnapshot(libraryRepository.loadSnapshot());
      }
      return;
    }

    void loadUserCloudLibrary(userId);

    const unsubscribe = supabaseRepository.subscribeToCloudChanges(userId, {
      onResourceUpsert: (incoming) => {
        setSnapshot((prev) => {
          const idx = prev.resources.findIndex((r) => r.id === incoming.id);
          if (idx === -1) {
            return {...prev, resources: [incoming, ...prev.resources]};
          }
          if (prev.resources[idx].updatedAt === incoming.updatedAt) {
            return prev;
          }
          const next = [...prev.resources];
          next[idx] = incoming;
          return {...prev, resources: next};
        });
      },
      onResourceDelete: (id) => {
        setSnapshot((prev) => ({
          ...prev,
          resources: prev.resources.filter((r) => r.id !== id),
        }));
      },
      onCollectionUpsert: (incoming) => {
        setSnapshot((prev) => {
          const idx = prev.collections.findIndex((c) => c.id === incoming.id);
          if (idx === -1) {
            return {...prev, collections: [incoming, ...prev.collections]};
          }
          if (prev.collections[idx].updatedAt === incoming.updatedAt) {
            return prev;
          }
          const next = [...prev.collections];
          next[idx] = incoming;
          return {...prev, collections: next};
        });
      },
      onCollectionDelete: (id) => {
        setSnapshot((prev) => ({
          ...prev,
          collections: prev.collections.filter((c) => c.id !== id),
          resources: prev.resources.map((r) =>
            r.collectionId === id ? {...r, collectionId: null} : r,
          ),
        }));
      },
      onTagUpsert: (incoming) => {
        setSnapshot((prev) => {
          if (prev.tags.some((t) => t.id === incoming.id)) return prev;
          return {...prev, tags: [...prev.tags, incoming]};
        });
      },
      onTagDelete: (id) => {
        setSnapshot((prev) => ({
          ...prev,
          tags: prev.tags.filter((t) => t.id !== id),
        }));
      },
      onThemeChange: (nextTheme) => {
        setThemeState(nextTheme);
      },
    });

    return () => {
      unsubscribe();
    };
  }, [user?.id, loadUserCloudLibrary]);

  // Persist snapshot either to localStorage (guest mode) or per-user cloud cache
  useEffect(() => {
    const userId = activeUserIdRef.current;
    if (userId) {
      if (cloudReadyUserIdRef.current === userId) {
        saveCloudCache(userId, snapshot);
      }
    } else {
      libraryRepository.saveSnapshot(snapshot);
    }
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

  const retryCloudSync = useCallback(async () => {
    const userId = activeUserIdRef.current;
    if (!userId) return;
    await loadUserCloudLibrary(userId);
  }, [loadUserCloudLibrary]);

  const setTheme = useCallback(
    (mode: ThemeMode) => {
      setThemeState(mode);
      runCloudSync((userId) => supabaseRepository.savePreferences(userId, {theme: mode}));
    },
    [runCloudSync],
  );

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = themeRef.current === 'light' ? 'dark' : 'light';
    setThemeState(next);
    runCloudSync((userId) => supabaseRepository.savePreferences(userId, {theme: next}));
  }, [runCloudSync]);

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
      const newId = generateId('res');
      const assignedCollectionId = input.collectionId || null;

      const resolvedTagIds: string[] = [];
      const pendingNewTags: Tag[] = [];
      for (const name of requestedNames) {
        const existing = snapshotRef.current.tags.find(
          (t) => t.name.toLowerCase() === name.toLowerCase(),
        );
        if (existing) {
          if (!resolvedTagIds.includes(existing.id)) resolvedTagIds.push(existing.id);
        } else {
          const dupPending = pendingNewTags.find(
            (t) => t.name.toLowerCase() === name.toLowerCase(),
          );
          if (dupPending) {
            if (!resolvedTagIds.includes(dupPending.id)) resolvedTagIds.push(dupPending.id);
          } else {
            const newTag: Tag = {id: generateId('tag'), name, createdAt: now};
            pendingNewTags.push(newTag);
            resolvedTagIds.push(newTag.id);
          }
        }
      }

      const createdResource: Resource = {
        id: newId,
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
        collectionId: assignedCollectionId,
        tagIds: resolvedTagIds,
        consumptionStatus: getDefaultStatus(input.contentType),
        isFavourite: Boolean(input.isFavourite),
        personalNotes: input.personalNotes?.trim() || '',
        aiSummary: input.aiSummary?.trim() || null,
        isInbox: !assignedCollectionId,
        isDemo: false,
        createdAt: now,
        updatedAt: now,
      };

      setSnapshot((prev) => ({
        ...prev,
        tags: pendingNewTags.length > 0 ? [...prev.tags, ...pendingNewTags] : prev.tags,
        resources: [createdResource, ...prev.resources],
      }));

      runCloudSync(async (userId) => {
        if (pendingNewTags.length > 0) {
          await supabaseRepository.upsertTags(userId, pendingNewTags);
        }
        await supabaseRepository.upsertResources(userId, [createdResource]);
      });

      showToast(
        assignedCollectionId ? 'Saved to collection' : 'Saved to Library & Inbox',
        'success',
      );
      return createdResource;
    },
    [runCloudSync, showToast],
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
          | 'aiSummary'
          | 'isInbox'
        >
      >,
    ) => {
      const existing = snapshotRef.current.resources.find((r) => r.id === id);
      if (!existing) return;

      const now = new Date().toISOString();
      const nextOriginal = patch.originalUrl
        ? ensureHttpProtocol(patch.originalUrl)
        : existing.originalUrl;
      const updated: Resource = {
        ...existing,
        ...patch,
        originalUrl: nextOriginal,
        canonicalUrl: patch.originalUrl ? normalizeUrl(nextOriginal) : existing.canonicalUrl,
        updatedAt: now,
      };

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => (item.id === id ? updated : item)),
      }));

      runCloudSync((userId) => supabaseRepository.upsertResources(userId, [updated]));
    },
    [runCloudSync],
  );

  const deleteResource = useCallback(
    (id: string) => {
      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.filter((r) => r.id !== id),
      }));
      runCloudSync((userId) => supabaseRepository.deleteResources(userId, [id]));
      showToast('Resource removed');
    },
    [runCloudSync, showToast],
  );

  const toggleFavourite = useCallback(
    (id: string) => {
      const existing = snapshotRef.current.resources.find((r) => r.id === id);
      if (!existing) return;

      const nextState = !existing.isFavourite;
      const updated: Resource = {
        ...existing,
        isFavourite: nextState,
        updatedAt: new Date().toISOString(),
      };

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => (item.id === id ? updated : item)),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, [updated]));
      showToast(nextState ? 'Added to Favourites' : 'Removed from Favourites');
    },
    [runCloudSync, showToast],
  );

  const setConsumptionStatus = useCallback(
    (id: string, status: ConsumptionStatus) => {
      const existing = snapshotRef.current.resources.find((r) => r.id === id);
      if (!existing) return;

      const updated: Resource = {
        ...existing,
        consumptionStatus: status,
        updatedAt: new Date().toISOString(),
      };

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => (item.id === id ? updated : item)),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, [updated]));
    },
    [runCloudSync],
  );

  const quickToggleConsumed = useCallback(
    (id: string) => {
      const existing = snapshotRef.current.resources.find((r) => r.id === id);
      if (!existing) return;

      const next = toggleConsumedStatus(existing.consumptionStatus, existing.contentType);
      const label =
        next === 'read'
          ? 'Marked as read'
          : next === 'unread'
            ? 'Marked as unread'
            : next === 'watched'
              ? 'Marked as watched'
              : 'Marked as unwatched';

      const updated: Resource = {
        ...existing,
        consumptionStatus: next,
        updatedAt: new Date().toISOString(),
      };

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => (item.id === id ? updated : item)),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, [updated]));
      showToast(label);
    },
    [runCloudSync, showToast],
  );

  const assignCollection = useCallback(
    (resourceId: string, collectionId: string | null) => {
      const existing = snapshotRef.current.resources.find((r) => r.id === resourceId);
      if (!existing) return;

      const targetCol = collectionId
        ? snapshotRef.current.collections.find((c) => c.id === collectionId)
        : null;
      const updated: Resource = {
        ...existing,
        collectionId,
        isInbox: collectionId ? false : existing.isInbox,
        updatedAt: new Date().toISOString(),
      };

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => (item.id === resourceId ? updated : item)),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, [updated]));
      showToast(targetCol ? `Moved to ${targetCol.name}` : 'Removed from collection');
    },
    [runCloudSync, showToast],
  );

  const markInboxOrganised = useCallback(
    (resourceId: string) => {
      const existing = snapshotRef.current.resources.find((r) => r.id === resourceId);
      if (!existing) return;

      const updated: Resource = {
        ...existing,
        isInbox: false,
        updatedAt: new Date().toISOString(),
      };

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => (item.id === resourceId ? updated : item)),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, [updated]));
      showToast('Marked as organised');
    },
    [runCloudSync, showToast],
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
      runCloudSync((userId) => supabaseRepository.upsertCollections(userId, [created]));
      showToast(`Created "${created.name}"`, 'success');
      return created;
    },
    [runCloudSync, showToast],
  );

  const renameCollection = useCallback(
    (id: string, name: string, description?: string | null) => {
      const existing = snapshotRef.current.collections.find((c) => c.id === id);
      if (!existing) return;

      const updated: Collection = {
        ...existing,
        name: name.trim(),
        description:
          description !== undefined ? description?.trim() || null : existing.description,
        updatedAt: new Date().toISOString(),
      };

      setSnapshot((prev) => ({
        ...prev,
        collections: prev.collections.map((c) => (c.id === id ? updated : c)),
      }));
      runCloudSync((userId) => supabaseRepository.upsertCollections(userId, [updated]));
      showToast('Collection updated');
    },
    [runCloudSync, showToast],
  );

  const deleteCollection = useCallback(
    (id: string) => {
      const now = new Date().toISOString();
      setSnapshot((prev) => ({
        ...prev,
        collections: prev.collections.filter((c) => c.id !== id),
        resources: prev.resources.map((r) =>
          r.collectionId === id ? {...r, collectionId: null, updatedAt: now} : r,
        ),
      }));
      runCloudSync((userId) =>
        supabaseRepository.deleteCollectionAndUnassignResources(userId, id),
      );
      showToast('Collection deleted — items kept in Library');
    },
    [runCloudSync, showToast],
  );

  const addTagToResource = useCallback(
    (resourceId: string, tagName: string) => {
      const clean = tagName.trim();
      if (!clean) return;
      const now = new Date().toISOString();
      const current = snapshotRef.current;
      const target = current.resources.find((r) => r.id === resourceId);
      if (!target) return;

      let tag = current.tags.find((t) => t.name.toLowerCase() === clean.toLowerCase());
      let createdTag: Tag | null = null;
      if (!tag) {
        tag = {id: generateId('tag'), name: clean, createdAt: now};
        createdTag = tag;
      }

      if (target.tagIds.includes(tag.id)) return;
      const updatedResource: Resource = {
        ...target,
        tagIds: [...target.tagIds, tag.id],
        updatedAt: now,
      };

      setSnapshot((prev) => ({
        ...prev,
        tags: createdTag ? [...prev.tags, createdTag] : prev.tags,
        resources: prev.resources.map((r) => (r.id === resourceId ? updatedResource : r)),
      }));

      runCloudSync(async (userId) => {
        if (createdTag) {
          await supabaseRepository.upsertTags(userId, [createdTag]);
        }
        await supabaseRepository.upsertResources(userId, [updatedResource]);
      });
    },
    [runCloudSync],
  );

  const removeTagFromResource = useCallback(
    (resourceId: string, tagId: string) => {
      const target = snapshotRef.current.resources.find((r) => r.id === resourceId);
      if (!target) return;

      const updatedResource: Resource = {
        ...target,
        tagIds: target.tagIds.filter((id) => id !== tagId),
        updatedAt: new Date().toISOString(),
      };

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((r) => (r.id === resourceId ? updatedResource : r)),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, [updatedResource]));
    },
    [runCloudSync],
  );

  const bulkAssignCollection = useCallback(
    (ids: string[], collectionId: string | null) => {
      if (ids.length === 0) return;
      const idSet = new Set(ids);
      const now = new Date().toISOString();
      const targetCol = collectionId
        ? snapshotRef.current.collections.find((c) => c.id === collectionId)
        : null;

      const changed: Resource[] = [];
      for (const item of snapshotRef.current.resources) {
        if (idSet.has(item.id)) {
          changed.push({
            ...item,
            collectionId,
            isInbox: collectionId ? false : item.isInbox,
            updatedAt: now,
          });
        }
      }
      if (changed.length === 0) return;
      const changedById = new Map(changed.map((r) => [r.id, r]));

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => changedById.get(item.id) || item),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, changed));
      showToast(
        targetCol
          ? `Moved ${ids.length} ${ids.length === 1 ? 'item' : 'items'} to ${targetCol.name}`
          : `Unassigned ${ids.length} ${ids.length === 1 ? 'item' : 'items'}`,
        'success',
      );
    },
    [runCloudSync, showToast],
  );

  const bulkAddTag = useCallback(
    (ids: string[], tagName: string) => {
      const clean = tagName.trim();
      if (!clean || ids.length === 0) return;
      const idSet = new Set(ids);
      const now = new Date().toISOString();
      const current = snapshotRef.current;

      let tag = current.tags.find((t) => t.name.toLowerCase() === clean.toLowerCase());
      let createdTag: Tag | null = null;
      if (!tag) {
        tag = {id: generateId('tag'), name: clean, createdAt: now};
        createdTag = tag;
      }

      const changed: Resource[] = [];
      for (const r of current.resources) {
        if (idSet.has(r.id) && !r.tagIds.includes(tag.id)) {
          changed.push({...r, tagIds: [...r.tagIds, tag.id], updatedAt: now});
        }
      }
      const changedById = new Map(changed.map((r) => [r.id, r]));

      setSnapshot((prev) => ({
        ...prev,
        tags: createdTag ? [...prev.tags, createdTag] : prev.tags,
        resources: prev.resources.map((r) => changedById.get(r.id) || r),
      }));

      runCloudSync(async (userId) => {
        if (createdTag) {
          await supabaseRepository.upsertTags(userId, [createdTag]);
        }
        if (changed.length > 0) {
          await supabaseRepository.upsertResources(userId, changed);
        }
      });

      showToast(
        `Tagged ${ids.length} ${ids.length === 1 ? 'item' : 'items'} with #${clean}`,
        'success',
      );
    },
    [runCloudSync, showToast],
  );

  const bulkMarkConsumed = useCallback(
    (ids: string[], consumed: boolean) => {
      if (ids.length === 0) return;
      const idSet = new Set(ids);
      const now = new Date().toISOString();
      const changed: Resource[] = [];

      for (const item of snapshotRef.current.resources) {
        if (!idSet.has(item.id)) continue;
        const nextStatus: ConsumptionStatus = consumed
          ? item.contentType === 'blog'
            ? 'read'
            : 'watched'
          : item.contentType === 'blog'
            ? 'unread'
            : 'unwatched';
        changed.push({...item, consumptionStatus: nextStatus, updatedAt: now});
      }
      if (changed.length === 0) return;
      const changedById = new Map(changed.map((r) => [r.id, r]));

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => changedById.get(item.id) || item),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, changed));
      showToast(
        consumed
          ? `Marked ${ids.length} ${ids.length === 1 ? 'item' : 'items'} as done`
          : `Reset status for ${ids.length} ${ids.length === 1 ? 'item' : 'items'}`,
      );
    },
    [runCloudSync, showToast],
  );

  const bulkSetFavourite = useCallback(
    (ids: string[], isFavourite: boolean) => {
      if (ids.length === 0) return;
      const idSet = new Set(ids);
      const now = new Date().toISOString();
      const changed: Resource[] = [];

      for (const item of snapshotRef.current.resources) {
        if (idSet.has(item.id)) {
          changed.push({...item, isFavourite, updatedAt: now});
        }
      }
      if (changed.length === 0) return;
      const changedById = new Map(changed.map((r) => [r.id, r]));

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => changedById.get(item.id) || item),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, changed));
      showToast(
        isFavourite
          ? `Favourited ${ids.length} ${ids.length === 1 ? 'item' : 'items'}`
          : `Removed ${ids.length} from Favourites`,
      );
    },
    [runCloudSync, showToast],
  );

  const bulkMarkInboxOrganised = useCallback(
    (ids: string[]) => {
      if (ids.length === 0) return;
      const idSet = new Set(ids);
      const now = new Date().toISOString();
      const changed: Resource[] = [];

      for (const item of snapshotRef.current.resources) {
        if (idSet.has(item.id)) {
          changed.push({...item, isInbox: false, updatedAt: now});
        }
      }
      if (changed.length === 0) return;
      const changedById = new Map(changed.map((r) => [r.id, r]));

      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.map((item) => changedById.get(item.id) || item),
      }));
      runCloudSync((userId) => supabaseRepository.upsertResources(userId, changed));
      showToast(
        `Cleared ${ids.length} ${ids.length === 1 ? 'item' : 'items'} from Inbox`,
        'success',
      );
    },
    [runCloudSync, showToast],
  );

  const bulkDeleteResources = useCallback(
    (ids: string[]) => {
      if (ids.length === 0) return;
      const idSet = new Set(ids);
      setSnapshot((prev) => ({
        ...prev,
        resources: prev.resources.filter((r) => !idSet.has(r.id)),
      }));
      runCloudSync((userId) => supabaseRepository.deleteResources(userId, ids));
      showToast(`Deleted ${ids.length} ${ids.length === 1 ? 'item' : 'items'}`);
    },
    [runCloudSync, showToast],
  );

  const importLibrarySnapshot = useCallback(
    (incoming: Partial<LibrarySnapshot>, mode: 'merge' | 'replace' = 'merge') => {
      const merged = mergeLibrarySnapshots(snapshotRef.current, incoming, mode);
      setSnapshot(merged.nextSnapshot);

      if (mode === 'replace') {
        runCloudSync((userId) =>
          supabaseRepository.replaceCloudSnapshot(userId, merged.nextSnapshot, themeRef.current),
        );
      } else {
        runCloudSync(async (userId) => {
          await Promise.all([
            supabaseRepository.upsertCollections(userId, merged.addedCollections),
            supabaseRepository.upsertTags(userId, merged.addedTags),
            supabaseRepository.upsertResources(userId, merged.addedResources),
          ]);
        });
      }

      return {addedCount: merged.addedCount, skippedDuplicates: merged.skippedDuplicates};
    },
    [runCloudSync],
  );

  const restoreInitialLibrary = useCallback(() => {
    const next = libraryRepository.restoreInitialData(snapshotRef.current);
    setSnapshot(next);
    runCloudSync(async (userId) => {
      await Promise.all([
        supabaseRepository.upsertCollections(userId, next.collections),
        supabaseRepository.upsertTags(userId, next.tags),
        supabaseRepository.upsertResources(userId, next.resources),
        supabaseRepository.savePreferences(userId, {seeded: true}),
      ]);
    });
    showToast('Curated library restored', 'success');
  }, [runCloudSync, showToast]);

  const resetLibrary = useCallback(() => {
    const empty: LibrarySnapshot = {
      resources: [],
      collections: [],
      tags: [],
      seeded: true,
    };
    if (!activeUserIdRef.current) {
      libraryRepository.resetAll();
    }
    setSnapshot(empty);
    runCloudSync((userId) =>
      supabaseRepository.replaceCloudSnapshot(userId, empty, themeRef.current),
    );
    showToast('Library cleared');
  }, [runCloudSync, showToast]);

  const value = useMemo<LibraryContextValue>(
    () => ({
      resources: snapshot.resources,
      collections: snapshot.collections,
      tags: snapshot.tags,
      theme,
      toast,
      syncStatus,
      syncError,
      retryCloudSync,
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
      bulkAssignCollection,
      bulkAddTag,
      bulkMarkConsumed,
      bulkSetFavourite,
      bulkMarkInboxOrganised,
      bulkDeleteResources,
      importLibrarySnapshot,
      restoreInitialLibrary,
      resetLibrary,
    }),
    [
      snapshot.resources,
      snapshot.collections,
      snapshot.tags,
      theme,
      toast,
      syncStatus,
      syncError,
      retryCloudSync,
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
      bulkAssignCollection,
      bulkAddTag,
      bulkMarkConsumed,
      bulkSetFavourite,
      bulkMarkInboxOrganised,
      bulkDeleteResources,
      importLibrarySnapshot,
      restoreInitialLibrary,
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
