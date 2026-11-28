import type {RealtimeChannel} from '@supabase/supabase-js';
import {supabase} from '../lib/supabase';
import type {
  Collection,
  ConsumptionStatus,
  ContentType,
  LibrarySnapshot,
  Resource,
  SourcePlatform,
  Tag,
  ThemeMode,
} from '../types/library';

interface ResourceRow {
  user_id: string;
  id: string;
  title: string;
  description: string | null;
  original_url: string;
  canonical_url: string;
  source_platform: SourcePlatform;
  content_type: ContentType;
  thumbnail_url: string | null;
  creator: string | null;
  duration_or_read_time: string | null;
  metric_label: string | null;
  publication_date: string | null;
  collection_id: string | null;
  tag_ids: string[] | null;
  consumption_status: ConsumptionStatus;
  is_favourite: boolean;
  personal_notes: string;
  ai_summary: string | null;
  is_inbox: boolean;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
}

interface CollectionRow {
  user_id: string;
  id: string;
  name: string;
  description: string | null;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
}

interface TagRow {
  user_id: string;
  id: string;
  name: string;
  created_at: string;
}

interface PreferencesRow {
  user_id: string;
  seeded: boolean;
  theme: ThemeMode;
  updated_at: string;
}

export interface CloudLibraryResult {
  snapshot: LibrarySnapshot;
  hasPreferences: boolean;
  theme: ThemeMode | null;
}

export interface CloudRealtimeHandlers {
  onResourceUpsert: (resource: Resource) => void;
  onResourceDelete: (id: string) => void;
  onCollectionUpsert: (collection: Collection) => void;
  onCollectionDelete: (id: string) => void;
  onTagUpsert: (tag: Tag) => void;
  onTagDelete: (id: string) => void;
  onThemeChange: (theme: ThemeMode) => void;
}

function mapRowToResource(row: ResourceRow): Resource {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    originalUrl: row.original_url,
    canonicalUrl: row.canonical_url,
    sourcePlatform: row.source_platform,
    contentType: row.content_type,
    thumbnailUrl: row.thumbnail_url,
    creator: row.creator,
    durationOrReadTime: row.duration_or_read_time,
    metricLabel: row.metric_label,
    publicationDate: row.publication_date,
    collectionId: row.collection_id,
    tagIds: Array.isArray(row.tag_ids) ? row.tag_ids : [],
    consumptionStatus: row.consumption_status,
    isFavourite: Boolean(row.is_favourite),
    personalNotes: row.personal_notes || '',
    aiSummary: row.ai_summary || null,
    isInbox: Boolean(row.is_inbox),
    isDemo: Boolean(row.is_demo),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapResourceToRow(userId: string, r: Resource): ResourceRow {
  return {
    user_id: userId,
    id: r.id,
    title: r.title,
    description: r.description,
    original_url: r.originalUrl,
    canonical_url: r.canonicalUrl,
    source_platform: r.sourcePlatform,
    content_type: r.contentType,
    thumbnail_url: r.thumbnailUrl,
    creator: r.creator,
    duration_or_read_time: r.durationOrReadTime,
    metric_label: r.metricLabel,
    publication_date: r.publicationDate,
    collection_id: r.collectionId,
    tag_ids: r.tagIds || [],
    consumption_status: r.consumptionStatus,
    is_favourite: r.isFavourite,
    personal_notes: r.personalNotes || '',
    ai_summary: r.aiSummary || null,
    is_inbox: r.isInbox,
    is_demo: r.isDemo,
    created_at: r.createdAt,
    updated_at: r.updatedAt,
  };
}

function mapRowToCollection(row: CollectionRow): Collection {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    isDemo: Boolean(row.is_demo),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapCollectionToRow(userId: string, c: Collection): CollectionRow {
  return {
    user_id: userId,
    id: c.id,
    name: c.name,
    description: c.description,
    is_demo: c.isDemo,
    created_at: c.createdAt,
    updated_at: c.updatedAt,
  };
}

function mapRowToTag(row: TagRow): Tag {
  return {
    id: row.id,
    name: row.name,
    createdAt: row.created_at,
  };
}

function mapTagToRow(userId: string, t: Tag): TagRow {
  return {
    user_id: userId,
    id: t.id,
    name: t.name,
    created_at: t.createdAt,
  };
}

function requireClient() {
  if (!supabase) {
    throw new Error('Supabase is not configured');
  }
  return supabase;
}

export const supabaseRepository = {
  async fetchCloudLibrary(userId: string): Promise<CloudLibraryResult> {
    const client = requireClient();

    const [resourcesRes, collectionsRes, tagsRes, prefsRes] = await Promise.all([
      client
        .from('resources')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', {ascending: false}),
      client
        .from('collections')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', {ascending: false}),
      client
        .from('tags')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', {ascending: true}),
      client.from('user_preferences').select('*').eq('user_id', userId).maybeSingle(),
    ]);

    if (resourcesRes.error) throw resourcesRes.error;
    if (collectionsRes.error) throw collectionsRes.error;
    if (tagsRes.error) throw tagsRes.error;
    if (prefsRes.error) throw prefsRes.error;

    const prefs = prefsRes.data as PreferencesRow | null;

    return {
      snapshot: {
        resources: ((resourcesRes.data || []) as ResourceRow[]).map(mapRowToResource),
        collections: ((collectionsRes.data || []) as CollectionRow[]).map(mapRowToCollection),
        tags: ((tagsRes.data || []) as TagRow[]).map(mapRowToTag),
        seeded: Boolean(prefs?.seeded),
      },
      hasPreferences: Boolean(prefs),
      theme: prefs?.theme === 'dark' || prefs?.theme === 'light' ? prefs.theme : null,
    };
  },

  async upsertResources(userId: string, resources: Resource[]): Promise<void> {
    if (resources.length === 0) return;
    const client = requireClient();
    const rows = resources.map((r) => mapResourceToRow(userId, r));
    const {error} = await client.from('resources').upsert(rows, {onConflict: 'user_id,id'});
    if (error) throw error;
  },

  async deleteResources(userId: string, ids: string[]): Promise<void> {
    if (ids.length === 0) return;
    const client = requireClient();
    const {error} = await client.from('resources').delete().eq('user_id', userId).in('id', ids);
    if (error) throw error;
  },

  async upsertCollections(userId: string, collections: Collection[]): Promise<void> {
    if (collections.length === 0) return;
    const client = requireClient();
    const rows = collections.map((c) => mapCollectionToRow(userId, c));
    const {error} = await client.from('collections').upsert(rows, {onConflict: 'user_id,id'});
    if (error) throw error;
  },

  async deleteCollectionAndUnassignResources(userId: string, collectionId: string): Promise<void> {
    const client = requireClient();
    const now = new Date().toISOString();
    const [unassignRes, deleteRes] = await Promise.all([
      client
        .from('resources')
        .update({collection_id: null, updated_at: now})
        .eq('user_id', userId)
        .eq('collection_id', collectionId),
      client.from('collections').delete().eq('user_id', userId).eq('id', collectionId),
    ]);
    if (unassignRes.error) throw unassignRes.error;
    if (deleteRes.error) throw deleteRes.error;
  },

  async upsertTags(userId: string, tags: Tag[]): Promise<void> {
    if (tags.length === 0) return;
    const client = requireClient();
    const rows = tags.map((t) => mapTagToRow(userId, t));
    const {error} = await client.from('tags').upsert(rows, {onConflict: 'user_id,id'});
    if (error) throw error;
  },

  async savePreferences(
    userId: string,
    prefs: {seeded?: boolean; theme?: ThemeMode},
  ): Promise<void> {
    const client = requireClient();
    const payload: Record<string, unknown> = {
      user_id: userId,
      updated_at: new Date().toISOString(),
    };
    if (typeof prefs.seeded === 'boolean') payload.seeded = prefs.seeded;
    if (prefs.theme) payload.theme = prefs.theme;

    const {error} = await client
      .from('user_preferences')
      .upsert(payload, {onConflict: 'user_id'});
    if (error) throw error;
  },

  async replaceCloudSnapshot(
    userId: string,
    snapshot: LibrarySnapshot,
    theme: ThemeMode,
  ): Promise<void> {
    const client = requireClient();

    const [delRes, delCol, delTag] = await Promise.all([
      client.from('resources').delete().eq('user_id', userId),
      client.from('collections').delete().eq('user_id', userId),
      client.from('tags').delete().eq('user_id', userId),
    ]);
    if (delRes.error) throw delRes.error;
    if (delCol.error) throw delCol.error;
    if (delTag.error) throw delTag.error;

    await Promise.all([
      this.upsertCollections(userId, snapshot.collections),
      this.upsertTags(userId, snapshot.tags),
      this.upsertResources(userId, snapshot.resources),
      this.savePreferences(userId, {seeded: snapshot.seeded, theme}),
    ]);
  },

  subscribeToCloudChanges(userId: string, handlers: CloudRealtimeHandlers): () => void {
    if (!supabase) return () => {};

    const channel: RealtimeChannel = supabase
      .channel(`library-sync-${userId}`)
      .on(
        'postgres_changes',
        {event: '*', schema: 'public', table: 'resources', filter: `user_id=eq.${userId}`},
        (payload) => {
          if (payload.eventType === 'DELETE') {
            const oldRow = payload.old as Partial<ResourceRow>;
            if (oldRow?.id) handlers.onResourceDelete(oldRow.id);
          } else {
            const row = payload.new as ResourceRow;
            if (row?.id) handlers.onResourceUpsert(mapRowToResource(row));
          }
        },
      )
      .on(
        'postgres_changes',
        {event: '*', schema: 'public', table: 'collections', filter: `user_id=eq.${userId}`},
        (payload) => {
          if (payload.eventType === 'DELETE') {
            const oldRow = payload.old as Partial<CollectionRow>;
            if (oldRow?.id) handlers.onCollectionDelete(oldRow.id);
          } else {
            const row = payload.new as CollectionRow;
            if (row?.id) handlers.onCollectionUpsert(mapRowToCollection(row));
          }
        },
      )
      .on(
        'postgres_changes',
        {event: '*', schema: 'public', table: 'tags', filter: `user_id=eq.${userId}`},
        (payload) => {
          if (payload.eventType === 'DELETE') {
            const oldRow = payload.old as Partial<TagRow>;
            if (oldRow?.id) handlers.onTagDelete(oldRow.id);
          } else {
            const row = payload.new as TagRow;
            if (row?.id) handlers.onTagUpsert(mapRowToTag(row));
          }
        },
      )
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'user_preferences',
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          const row = payload.new as Partial<PreferencesRow>;
          if (row?.theme === 'light' || row?.theme === 'dark') {
            handlers.onThemeChange(row.theme);
          }
        },
      )
      .subscribe();

    return () => {
      void supabase?.removeChannel(channel);
    };
  },
};
