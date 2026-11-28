import {createDemoCollections, createDemoResources, createDemoTags} from '../data/demoData';
import type {LibrarySnapshot, ThemeMode} from '../types/library';

const STORAGE_KEY = 'personal_resource_library_v1';
const THEME_KEY = 'personal_resource_library_theme_v1';
const CLOUD_CACHE_PREFIX = 'personal_resource_library_cloud_v1_';

/**
 * Clean persistence contract designed so LocalStorageLibraryRepository
 * can be swapped with a Firebase Firestore adapter in Phase 2 without
 * changing application screens or UI components.
 */
export interface LibraryRepository {
  loadSnapshot(): LibrarySnapshot;
  saveSnapshot(snapshot: LibrarySnapshot): void;
  restoreDemoData(current: LibrarySnapshot): LibrarySnapshot;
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
      // Corrupted or unavailable storage falls back cleanly to initial demo seed
    }

    const seeded: LibrarySnapshot = {
      resources: createDemoResources(),
      collections: createDemoCollections(),
      tags: createDemoTags(),
      seeded: true,
    };
    this.saveSnapshot(seeded);
    return seeded;
  }

  saveSnapshot(snapshot: LibrarySnapshot): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
    } catch {
      // Storage quota or private-mode restriction
    }
  }

  restoreDemoData(current: LibrarySnapshot): LibrarySnapshot {
    const demoTags = createDemoTags();
    const demoCollections = createDemoCollections();
    const demoResources = createDemoResources();

    const userResources = current.resources.filter((r) => !r.isDemo);
    const userCollections = current.collections.filter((c) => !c.isDemo);

    const existingTagNames = new Set(current.tags.map((t) => t.name.toLowerCase()));
    const mergedTags = [
      ...current.tags,
      ...demoTags.filter((t) => !existingTagNames.has(t.name.toLowerCase())),
    ];

    const userCanonicalUrls = new Set(userResources.map((r) => r.canonicalUrl));
    const mergedResources = [
      ...userResources,
      ...demoResources.filter((r) => !userCanonicalUrls.has(r.canonicalUrl)),
    ];

    const userColIds = new Set(userCollections.map((c) => c.id));
    const mergedCollections = [
      ...userCollections,
      ...demoCollections.filter((c) => !userColIds.has(c.id)),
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
    const seeded: LibrarySnapshot = {
      resources: createDemoResources(),
      collections: createDemoCollections(),
      tags: createDemoTags(),
      seeded: true,
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  } catch {
    // Ignore storage write failures
  }
}
