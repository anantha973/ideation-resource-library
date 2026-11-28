-- Ideation Resource Library — Supabase Schema & RLS Policies
-- Run this script once in the Supabase Dashboard → SQL Editor.

-- 1. User preferences (tracks theme and whether initial demo data was seeded)
create table if not exists public.user_preferences (
  user_id uuid primary key references auth.users(id) on delete cascade,
  seeded boolean not null default false,
  theme text not null default 'light' check (theme in ('light', 'dark')),
  updated_at timestamptz not null default now()
);

-- 2. Collections
create table if not exists public.collections (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null,
  name text not null,
  description text,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- 3. Tags
create table if not exists public.tags (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null,
  name text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- 4. Resources
create table if not exists public.resources (
  user_id uuid not null references auth.users(id) on delete cascade,
  id text not null,
  title text not null,
  description text,
  original_url text not null,
  canonical_url text not null,
  source_platform text not null check (source_platform in ('youtube', 'instagram', 'web')),
  content_type text not null check (content_type in ('video', 'reel', 'blog')),
  thumbnail_url text,
  creator text,
  duration_or_read_time text,
  metric_label text,
  publication_date text,
  collection_id text,
  tag_ids text[] not null default '{}',
  consumption_status text not null check (consumption_status in ('unwatched', 'unread', 'in_progress', 'watched', 'read')),
  is_favourite boolean not null default false,
  personal_notes text not null default '',
  ai_summary text,
  is_inbox boolean not null default true,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- Indexes for fast filtering & sorting
create index if not exists resources_user_created_idx
  on public.resources (user_id, created_at desc);

create index if not exists resources_user_canonical_idx
  on public.resources (user_id, canonical_url);

create index if not exists collections_user_created_idx
  on public.collections (user_id, created_at desc);

create index if not exists tags_user_idx
  on public.tags (user_id);

-- Row Level Security & Data API privileges
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.user_preferences to authenticated;
grant select, insert, update, delete on public.collections to authenticated;
grant select, insert, update, delete on public.tags to authenticated;
grant select, insert, update, delete on public.resources to authenticated;

alter table public.user_preferences enable row level security;
alter table public.collections enable row level security;
alter table public.tags enable row level security;
alter table public.resources enable row level security;

-- Drop & recreate policies so this script can be re-run safely
drop policy if exists "Users can manage own preferences" on public.user_preferences;
create policy "Users can manage own preferences"
  on public.user_preferences
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can manage own collections" on public.collections;
create policy "Users can manage own collections"
  on public.collections
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can manage own tags" on public.tags;
create policy "Users can manage own tags"
  on public.tags
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can manage own resources" on public.resources;
create policy "Users can manage own resources"
  on public.resources
  for all
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

-- Enable Realtime replication for cross-device live sync
do $$
begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    begin
      alter publication supabase_realtime add table public.resources;
    exception when duplicate_object then null;
    end;
    begin
      alter publication supabase_realtime add table public.collections;
    exception when duplicate_object then null;
    end;
    begin
      alter publication supabase_realtime add table public.tags;
    exception when duplicate_object then null;
    end;
    begin
      alter publication supabase_realtime add table public.user_preferences;
    exception when duplicate_object then null;
    end;
  end if;
end $$;
