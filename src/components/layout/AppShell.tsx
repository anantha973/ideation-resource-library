import React from 'react';
import {Bookmark, Cloud, Folder, Heart, Inbox, Moon, Plus, Sun} from 'lucide-react';
import {useAuth} from '../../context/AuthContext';
import {useLibrary} from '../../context/LibraryContext';
import {DEMO_PROFILE_AVATAR} from '../../data/demoData';
import type {PrimaryTab, SyncStatus} from '../../types/library';

interface AppShellProps {
  activeTab: PrimaryTab;
  hideMobileTopBar?: boolean;
  onSelectTab: (tab: PrimaryTab) => void;
  onOpenAdd: () => void;
  onOpenSettings: () => void;
  onOpenAuth: () => void;
  onSelectCollectionShortcut: (collectionId: string) => void;
  children: React.ReactNode;
}

function getSyncSubtitle(syncStatus: SyncStatus, isConfigured: boolean): string {
  switch (syncStatus) {
    case 'loading':
      return 'Loading cloud library…';
    case 'syncing':
      return 'Syncing changes…';
    case 'synced':
      return 'Synced across devices';
    case 'error':
      return 'Sync issue — tap to retry';
    case 'local':
      return isConfigured ? 'Local only · tap to sync' : 'Preferences & data';
  }
}

export function AppShell({
  activeTab,
  hideMobileTopBar = false,
  onSelectTab,
  onOpenAdd,
  onOpenSettings,
  onOpenAuth,
  onSelectCollectionShortcut,
  children,
}: AppShellProps) {
  const {user, isConfigured} = useAuth();
  const {resources, collections, theme, toggleTheme, syncStatus} = useLibrary();

  const inboxCount = resources.filter((r) => r.isInbox).length;
  const favCount = resources.filter((r) => r.isFavourite).length;

  const navItems: Array<{
    id: PrimaryTab;
    label: string;
    icon: typeof Bookmark;
    count?: number;
  }> = [
    {id: 'library', label: 'Library', icon: Bookmark},
    {id: 'inbox', label: 'Inbox', icon: Inbox, count: inboxCount},
    {id: 'collections', label: 'Collections', icon: Folder, count: collections.length},
    {id: 'favourites', label: 'Favourites', icon: Heart, count: favCount},
  ];

  return (
    <div className="min-h-dvh bg-[var(--astryx-bg-canvas)] text-[var(--astryx-text-primary)] lg:flex">
      {/* ─── DESKTOP PERSISTENT SIDEBAR ────────────────────────────────────── */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-[var(--astryx-border)] lg:bg-[var(--astryx-bg-surface)] lg:px-4 lg:py-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onSelectTab('library')}
          className="flex items-center gap-2.5 px-2.5 text-left"
        >
          <Bookmark
            size={24}
            strokeWidth={2}
            className="text-[var(--astryx-accent)]"
          />
          <span className="font-serif text-2xl font-semibold tracking-tight text-[var(--astryx-text-primary)]">
            Library
          </span>
        </button>

        {/* Primary Desktop Add CTA */}
        <button
          type="button"
          onClick={onOpenAdd}
          className="mt-6 flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[var(--astryx-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--astryx-accent-ink)] shadow-xs transition-all duration-150 hover:bg-[var(--astryx-accent-hover)] active:scale-[0.98] whitespace-nowrap"
        >
          <Plus size={18} strokeWidth={2.25} />
          <span>Save resource</span>
        </button>

        {/* Primary Navigation */}
        <nav aria-label="Primary navigation" className="mt-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[var(--astryx-accent-soft)] text-[var(--astryx-text-primary)] font-semibold'
                    : 'text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    size={18}
                    className={
                      isActive
                        ? 'text-[var(--astryx-accent)] fill-[var(--astryx-accent)]/15'
                        : 'text-[var(--astryx-text-secondary)]'
                    }
                  />
                  <span>{item.label}</span>
                </span>
                {typeof item.count === 'number' && item.count > 0 && (
                  <span className="text-xs font-medium text-[var(--astryx-text-muted)] tabular-nums">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Collection Shortcuts */}
        {collections.length > 0 && (
          <div className="mt-7 flex-1 overflow-y-auto px-1">
            <div className="flex items-center justify-between px-2">
              <span className="text-xs font-semibold text-[var(--astryx-text-muted)]">
                Collections
              </span>
            </div>
            <div className="mt-2 space-y-0.5">
              {collections.slice(0, 6).map((col) => {
                const count = resources.filter((r) => r.collectionId === col.id).length;
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => onSelectCollectionShortcut(col.id)}
                    className="flex min-h-[38px] w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left text-xs font-medium text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
                  >
                    <span className="truncate pr-2">{col.name}</span>
                    <span className="text-[11px] text-[var(--astryx-text-muted)] tabular-nums">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sidebar Footer: Cloud Sync CTA + Theme Toggle + Preferences */}
        <div className="mt-auto space-y-2 border-t border-[var(--astryx-border)] pt-4">
          {!user && isConfigured && (
            <button
              type="button"
              onClick={onOpenAuth}
              className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-2xl border border-[var(--astryx-accent)]/35 bg-[var(--astryx-accent-soft)]/70 px-3 py-2 text-xs font-semibold text-[var(--astryx-accent)] transition-colors hover:bg-[var(--astryx-accent-soft)]"
            >
              <Cloud size={15} />
              <span>Sign in to sync</span>
            </button>
          )}

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={onOpenSettings}
              className="flex min-h-[44px] flex-1 items-center gap-2.5 rounded-2xl px-2 py-1.5 text-left transition-colors hover:bg-[var(--astryx-bg-subtle)]"
            >
              <span className="relative shrink-0">
                <img
                  src={DEMO_PROFILE_AVATAR}
                  alt="Library preferences"
                  className="h-8 w-8 rounded-full object-cover ring-1 ring-[var(--astryx-border)]"
                />
                {user && (
                  <span
                    aria-hidden="true"
                    className={`absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full ring-2 ring-[var(--astryx-bg-surface)] ${
                      syncStatus === 'error'
                        ? 'bg-[var(--astryx-danger)]'
                        : syncStatus === 'syncing' || syncStatus === 'loading'
                          ? 'bg-[var(--astryx-status-progress)]'
                          : 'bg-[var(--astryx-status-done)]'
                    }`}
                  />
                )}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-[var(--astryx-text-primary)]">
                  {user?.email || 'Personal Space'}
                </p>
                <p className="truncate text-[11px] text-[var(--astryx-text-muted)]">
                  {getSyncSubtitle(syncStatus, isConfigured)}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </aside>

      {/* ─── MAIN VIEWPORT AREA ────────────────────────────────────────────── */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Brand Bar (matches Mockup 1 & 2, non-sticky to respect 15% sticky budget) */}
        {!hideMobileTopBar && (
          <header className="flex items-center justify-between px-5 pt-4 pb-2 lg:hidden">
            <button
              type="button"
              onClick={() => onSelectTab('library')}
              className="flex min-h-[44px] items-center gap-2 text-left"
            >
              <Bookmark
                size={22}
                strokeWidth={2}
                className="text-[var(--astryx-accent)]"
              />
              <span className="font-serif text-[22px] font-semibold tracking-tight text-[var(--astryx-text-primary)]">
                Library
              </span>
            </button>

            <div className="flex items-center gap-1.5">
              {!user && isConfigured && (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--astryx-accent)]/35 bg-[var(--astryx-accent-soft)]/80 px-3 py-1.5 text-xs font-semibold text-[var(--astryx-accent)] transition-colors hover:bg-[var(--astryx-accent-soft)]"
                >
                  <Cloud size={14} />
                  <span>Sign in</span>
                </button>
              )}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
              >
                {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
              </button>

              <button
                type="button"
                onClick={onOpenSettings}
                aria-label="Open library preferences"
                className="relative flex h-11 w-11 items-center justify-center rounded-full transition-transform active:scale-95"
              >
                <img
                  src={DEMO_PROFILE_AVATAR}
                  alt="Profile and preferences"
                  className="h-9 w-9 rounded-full object-cover ring-1 ring-[var(--astryx-border-strong)]"
                />
                {user && (
                  <span
                    aria-hidden="true"
                    className={`absolute right-1 bottom-1 h-2.5 w-2.5 rounded-full ring-2 ring-[var(--astryx-bg-canvas)] ${
                      syncStatus === 'error'
                        ? 'bg-[var(--astryx-danger)]'
                        : syncStatus === 'syncing' || syncStatus === 'loading'
                          ? 'bg-[var(--astryx-status-progress)]'
                          : 'bg-[var(--astryx-status-done)]'
                    }`}
                  />
                )}
              </button>
            </div>
          </header>
        )}

        {/* Scrollable Content Stage with generous bottom padding so mobile bottom nav never obscures content */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 pt-2 pb-28 sm:px-6 lg:px-10 lg:py-8">
          {children}
        </main>
      </div>

      {/* ─── MOBILE FIXED BOTTOM NAVIGATION BAR ────────────────────────────── */}
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)]/92 backdrop-blur-md pb-safe lg:hidden"
      >
        <div className="mx-auto grid h-16 max-w-md grid-cols-5 items-center px-1">
          {/* 1. Library */}
          <MobileNavButton
            label="Library"
            active={activeTab === 'library'}
            icon={Bookmark}
            onClick={() => onSelectTab('library')}
          />

          {/* 2. Inbox */}
          <MobileNavButton
            label="Inbox"
            active={activeTab === 'inbox'}
            icon={Inbox}
            badgeCount={inboxCount}
            onClick={() => onSelectTab('inbox')}
          />

          {/* 3. Prominent Central Sage Add (+) Button */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={onOpenAdd}
              aria-label="Add new resource"
              className="-mt-6 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--astryx-accent)] text-[var(--astryx-accent-ink)] shadow-[var(--astryx-shadow-float)] ring-4 ring-[var(--astryx-bg-canvas)] transition-transform duration-150 hover:bg-[var(--astryx-accent-hover)] active:scale-95"
            >
              <Plus size={26} strokeWidth={2.25} />
            </button>
          </div>

          {/* 4. Collections */}
          <MobileNavButton
            label="Collections"
            active={activeTab === 'collections'}
            icon={Folder}
            onClick={() => onSelectTab('collections')}
          />

          {/* 5. Favourites */}
          <MobileNavButton
            label="Favourites"
            active={activeTab === 'favourites'}
            icon={Heart}
            onClick={() => onSelectTab('favourites')}
          />
        </div>
      </nav>
    </div>
  );
}

interface MobileNavButtonProps {
  label: string;
  active: boolean;
  icon: typeof Bookmark;
  badgeCount?: number;
  onClick: () => void;
}

function MobileNavButton({
  label,
  active,
  icon: Icon,
  badgeCount = 0,
  onClick,
}: MobileNavButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
      className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-1 py-1 transition-colors ${
        active
          ? 'text-[var(--astryx-accent)]'
          : 'text-[var(--astryx-text-secondary)] hover:text-[var(--astryx-text-primary)]'
      }`}
    >
      <span className="relative">
        <Icon
          size={21}
          strokeWidth={active ? 2.1 : 1.75}
          className={active ? 'fill-[var(--astryx-accent)]/18' : ''}
        />
        {badgeCount > 0 && (
          <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--astryx-accent)] px-1 text-[9px] font-bold text-[var(--astryx-accent-ink)] tabular-nums">
            {badgeCount > 9 ? '9+' : badgeCount}
          </span>
        )}
      </span>
      <span className={`text-[10px] leading-none whitespace-nowrap ${active ? 'font-semibold' : 'font-medium'}`}>
        {label}
      </span>
    </button>
  );
}
