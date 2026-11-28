export type SourcePlatform = 'youtube' | 'instagram' | 'web';

export type ContentType = 'video' | 'reel' | 'blog';

export type ConsumptionStatus = 'unwatched' | 'unread' | 'in_progress' | 'watched' | 'read';

export type ThemeMode = 'light' | 'dark';

export type SyncStatus = 'local' | 'loading' | 'synced' | 'syncing' | 'error';

export type SortOption = 'recent' | 'oldest' | 'alphabetical';

export type PrimaryTab = 'library' | 'inbox' | 'collections' | 'favourites';

export type LibrarySubTab = 'all' | 'videos' | 'reels' | 'blogs';

export interface Resource {
  id: string;
  title: string;
  description: string | null;
  originalUrl: string;
  canonicalUrl: string;
  sourcePlatform: SourcePlatform;
  contentType: ContentType;
  thumbnailUrl: string | null;
  creator: string | null;
  durationOrReadTime: string | null;
  metricLabel: string | null;
  publicationDate: string | null;
  collectionId: string | null;
  tagIds: string[];
  consumptionStatus: ConsumptionStatus;
  isFavourite: boolean;
  personalNotes: string;
  aiSummary?: string | null;
  isInbox: boolean;
  isDemo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Collection {
  id: string;
  name: string;
  description: string | null;
  isDemo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Tag {
  id: string;
  name: string;
  createdAt: string;
}

export interface SearchFilters {
  query: string;
  contentType: 'all' | ContentType;
  platform: 'all' | SourcePlatform;
  status: 'all' | 'unconsumed' | 'in_progress' | 'consumed';
  collectionId: 'all' | string;
  tagId: 'all' | string;
  favouritesOnly: boolean;
  sortBy: SortOption;
}

export interface MetadataLookupResult {
  extractionStatus: 'success' | 'partial' | 'fallback';
  message?: string;
  metadata: {
    title: string;
    description: string;
    creator: string;
    thumbnailUrl: string | null;
    durationOrReadTime: string | null;
    sourcePlatform: SourcePlatform;
    contentType: ContentType;
    siteName: string;
  };
}

export interface LibrarySnapshot {
  resources: Resource[];
  collections: Collection[];
  tags: Tag[];
  seeded: boolean;
}
