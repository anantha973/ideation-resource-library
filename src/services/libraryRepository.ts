import {
  createInitialCollections,
  createInitialResources,
  createInitialTags,
} from '../data/rohitLibrary';
import type {LibrarySnapshot, ThemeMode} from '../types/library';

const LEGACY_STORAGE_KEYS = ['personal_resource_library_v2', 'personal_resource_library_v1'];
const STORAGE_KEY = 'personal_resource_library_v3';
const THEME_KEY = 'personal_resource_library_theme_v1';
const CLOUD_CACHE_PREFIX = 'personal_resource_library_cloud_v1_';

/**
 * Clean persistence contract designed so LocalStorageLibraryRepository
 * works seamlessly alongside SupabaseRepository.
 */
export interface LibraryRepository {
  loadSnapshot(): LibrarySnapshot;
  saveSnapshot(snapshot: LibrarySnapshot): void;
  restoreInitialData(current: LibrarySnapshot): LibrarySnapshot;
  resetAll(): LibrarySnapshot;
  loadTheme(): ThemeMode;
  saveTheme(mode: ThemeMode): void;
}

class LocalStorageLibraryRepository implements LibraryRepository {
  loadSnapshot(): LibrarySnapshot {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LibrarySnapshot>;
        if (
          Array.isArray(parsed.resources) &&
          Array.isArray(parsed.collections) &&
          Array.isArray(parsed.tags)
        ) {
          return {
            resources: parsed.resources,
            collections: parsed.collections,
            tags: parsed.tags,
            seeded: Boolean(parsed.seeded),
          };
        }
      }
    } catch {
      // Corrupted or unavailable storage falls back cleanly to curated library
    }

    const initial = this.buildInitialSnapshotWithLegacyUserItems();
    this.saveSnapshot(initial);
    return initial;
  }

  private buildInitialSnapshotWithLegacyUserItems(): LibrarySnapshot {
    const baseTags = createInitialTags();
    const baseCollections = createInitialCollections();
    const baseResources = createInitialResources();

    try {
      for (const legacyKey of LEGACY_STORAGE_KEYS) {
        const legacyRaw = window.localStorage.getItem(legacyKey);
        if (!legacyRaw) continue;
        const parsed = JSON.parse(legacyRaw) as Partial<LibrarySnapshot>;
        const legacyResources = Array.isArray(parsed.resources)
          ? parsed.resources.filter((r) => !r.isDemo && !r.id.startsWith('res_rohit_'))
          : [];
        const legacyCollections = Array.isArray(parsed.collections)
          ? parsed.collections.filter((c) => !c.isDemo && !c.id.startsWith('col_rohit_'))
          : [];
        const legacyTags = Array.isArray(parsed.tags) ? parsed.tags : [];

        if (legacyResources.length > 0 || legacyCollections.length > 0) {
          const seenUrls = new Set(baseResources.map((r) => r.canonicalUrl));
          const extraResources = legacyResources.filter((r) => !seenUrls.has(r.canonicalUrl));
          const seenColIds = new Set(baseCollections.map((c) => c.id));
          const extraCollections = legacyCollections.filter((c) => !seenColIds.has(c.id));
          const seenTagIds = new Set(baseTags.map((t) => t.id));
          const extraTags = legacyTags.filter((t) => !seenTagIds.has(t.id));

          return {
            resources: [...extraResources, ...baseResources],
            collections: [...extraCollections, ...baseCollections],
            tags: [...baseTags, ...extraTags],
            seeded: true,
          };
        }
      }
    } catch {
      // Ignore legacy parse errors
    }

    return {
      resources: baseResources,
      collections: baseCollections,
      tags: baseTags,
      seeded: true,
    };
  }

  saveSnapshot(snapshot: LibrarySnapshot): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Storage quota or private-mode restriction
    }
  }

  restoreInitialData(current: LibrarySnapshot): LibrarySnapshot {
    const initialTags = createInitialTags();
    const initialCollections = createInitialCollections();
    const initialResources = createInitialResources();

    const existingTagNames = new Set(current.tags.map((t) => t.name.toLowerCase()));
    const mergedTags = [
      ...current.tags,
      ...initialTags.filter((t) => !existingTagNames.has(t.name.toLowerCase())),
    ];

    const existingUrls = new Set(current.resources.map((r) => r.canonicalUrl));
    const mergedResources = [
      ...current.resources,
      ...initialResources.filter((r) => !existingUrls.has(r.canonicalUrl)),
    ];

    const existingColIds = new Set(current.collections.map((c) => c.id));
    const mergedCollections = [
      ...current.collections,
      ...initialCollections.filter((c) => !existingColIds.has(c.id)),
    ];

    const next: LibrarySnapshot = {
      resources: mergedResources,
      collections: mergedCollections,
      tags: mergedTags,
      seeded: true,
    };
    this.saveSnapshot(next);
    return next;
  }

  resetAll(): LibrarySnapshot {
    const empty: LibrarySnapshot = {
      resources: [],
      collections: [],
      tags: [],
      seeded: true,
    };
    this.saveSnapshot(empty);
    return empty;
  }

  loadTheme(): ThemeMode {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'light';
  }

  saveTheme(mode: ThemeMode): void {
    try {
      window.localStorage.setItem(THEME_KEY, mode);
    } catch {
      // Ignore storage access errors
    }
  }
}

export const libraryRepository: LibraryRepository = new LocalStorageLibraryRepository();

export function loadCloudCache(userId: string): LibrarySnapshot | null {
  try {
    const raw = window.localStorage.getItem(`${CLOUD_CACHE_PREFIX}${userId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LibrarySnapshot>;
    if (
      Array.isArray(parsed.resources) &&
      Array.isArray(parsed.collections) &&
      Array.isArray(parsed.tags)
    ) {
      return {
        resources: parsed.resources,
        collections: parsed.collections,
        tags: parsed.tags,
        seeded: Boolean(parsed.seeded),
      };
    }
  } catch {
    // Ignore cache read failures
  }
  return null;
}

export function saveCloudCache(userId: string, snapshot: LibrarySnapshot): void {
  try {
    window.localStorage.setItem(`${CLOUD_CACHE_PREFIX}${userId}`, JSON.stringify(snapshot));
  } catch {
    // Ignore cache write failures
  }
}

export function clearLocalPersonalItems(): void {
  try {
    const clean: LibrarySnapshot = {
      resources: createInitialResources(),
      collections: createInitialCollections(),
      tags: createInitialTags(),
      seeded: true,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
  } catch {
    // Ignore storage write failures
  }
}
