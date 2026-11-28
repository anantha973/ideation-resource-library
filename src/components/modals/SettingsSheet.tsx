import React, {useRef, useState} from 'react';
import {
  Cloud,
  Download,
  LogIn,
  LogOut,
  Moon,
  RefreshCw,
  RotateCcw,
  Sun,
  Trash2,
  Upload,
} from 'lucide-react';
import {useAuth} from '../../context/AuthContext';
import {useLibrary} from '../../context/LibraryContext';
import type {LibrarySnapshot} from '../../types/library';
import {BottomSheet} from '../ui/BottomSheet';
import {ConfirmDialog} from '../ui/ConfirmDialog';

interface SettingsSheetProps {
  open: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
}

export function SettingsSheet({open, onClose, onOpenAuth}: SettingsSheetProps) {
  const {user, isConfigured, signOut} = useAuth();
  const {
    resources,
    collections,
    tags,
    theme,
    syncStatus,
    syncError,
    retryCloudSync,
    setTheme,
    importLibrarySnapshot,
    restoreDemoContent,
    resetLibrary,
    showToast,
  } = useLibrary();
  const [confirmReset, setConfirmReset] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const userCount = resources.filter((r) => !r.isDemo).length;
  const demoCount = resources.filter((r) => r.isDemo).length;

  const handleExportJson = () => {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      resources,
      collections,
      tags,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const dateStamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `library-backup-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast('Exported library backup (JSON)', 'success');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<LibrarySnapshot>;
      if (!Array.isArray(parsed.resources)) {
        showToast('Invalid backup file — missing resources list', 'warning');
        return;
      }
      const {addedCount, skippedDuplicates} = importLibrarySnapshot(parsed, 'merge');
      if (addedCount === 0 && skippedDuplicates > 0) {
        showToast(`All ${skippedDuplicates} items were already in your library`);
      } else {
        showToast(
          skippedDuplicates > 0
            ? `Imported ${addedCount} items (${skippedDuplicates} duplicates skipped)`
            : `Imported ${addedCount} ${addedCount === 1 ? 'item' : 'items'}`,
          'success',
        );
      }
      onClose();
    } catch {
      showToast('Could not read JSON backup file', 'warning');
    }
  };

  return (
    <>
      <BottomSheet
        open={open}
        onClose={onClose}
        title="Library preferences"
        subtitle="Account sync, appearance, and backups."
      >
        <div className="space-y-6">
          {/* Account & Cloud Sync */}
          <section className="rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="text-xs font-semibold text-[var(--astryx-text-secondary)]">
                  Cloud Sync (Supabase)
                </h3>
                {user ? (
                  <>
                    <p className="mt-1 truncate text-sm font-semibold text-[var(--astryx-text-primary)]">
                      {user.email}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--astryx-text-muted)]">
                      {syncStatus === 'syncing'
                        ? 'Syncing latest changes…'
                        : syncStatus === 'loading'
                          ? 'Loading your cloud library…'
                          : syncStatus === 'error'
                            ? syncError || 'Sync failed — check connection'
                            : 'Live sync active across your signed-in devices.'}
                    </p>
                  </>
                ) : isConfigured ? (
                  <p className="mt-1 text-xs leading-relaxed text-[var(--astryx-text-muted)]">
                    Sign in to sync resources, collections, notes, and theme across desktop and
                    mobile.
                  </p>
                ) : (
                  <p className="mt-1 text-xs leading-relaxed text-[var(--astryx-text-muted)]">
                    Add <code className="rounded bg-[var(--astryx-bg-subtle)] px-1">VITE_SUPABASE_URL</code> and{' '}
                    <code className="rounded bg-[var(--astryx-bg-subtle)] px-1">VITE_SUPABASE_ANON_KEY</code> to
                    enable cloud sync.
                  </p>
                )}
              </div>

              <Cloud
                size={18}
                className={
                  user
                    ? syncStatus === 'error'
                      ? 'shrink-0 text-[var(--astryx-danger)]'
                      : 'shrink-0 text-[var(--astryx-status-done)]'
                    : 'shrink-0 text-[var(--astryx-text-muted)]'
                }
              />
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => void retryCloudSync()}
                    className="flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)]"
                  >
                    <RefreshCw size={14} />
                    <span>Sync now</span>
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await signOut();
                      showToast('Signed out');
                      onClose();
                    }}
                    className="flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
                  >
                    <LogOut size={14} />
                    <span>Sign out</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--astryx-accent)] px-4 py-2 text-sm font-semibold text-[var(--astryx-accent-ink)] transition-colors hover:bg-[var(--astryx-accent-hover)]"
                >
                  <LogIn size={16} />
                  <span>{isConfigured ? 'Sign in / Create account' : 'Supabase setup guide'}</span>
                </button>
              )}
            </div>
          </section>

          {/* Theme Switcher */}
          <section>
            <h3 className="text-xs font-semibold text-[var(--astryx-text-secondary)]">
              Appearance
            </h3>
            <div className="mt-2 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                className={`flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                  theme === 'light'
                    ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent-soft)] text-[var(--astryx-text-primary)]'
                    : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]'
                }`}
              >
                <Sun size={17} />
                <span>Warm Ivory</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                  theme === 'dark'
                    ? 'border-[var(--astryx-accent)] bg-[var(--astryx-accent-soft)] text-[var(--astryx-text-primary)]'
                    : 'border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-secondary)] hover:bg-[var(--astryx-bg-subtle)]'
                }`}
              >
                <Moon size={17} />
                <span>Charcoal Dark</span>
              </button>
            </div>
          </section>

          {/* Storage Summary */}
          <section className="rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)]/60 p-4">
            <h3 className="text-xs font-semibold text-[var(--astryx-text-secondary)]">
              {user ? 'Synced to your account' : 'Saved on this browser'}
            </h3>
            <div className="mt-3 grid grid-cols-3 gap-3 text-center tabular-nums">
              <div>
                <p className="font-serif text-xl font-semibold text-[var(--astryx-text-primary)]">
                  {resources.length}
                </p>
                <p className="text-[11px] text-[var(--astryx-text-secondary)]">Total items</p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-[var(--astryx-text-primary)]">
                  {userCount}
                </p>
                <p className="text-[11px] text-[var(--astryx-text-secondary)]">Added by you</p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-[var(--astryx-text-primary)]">
                  {collections.length}
                </p>
                <p className="text-[11px] text-[var(--astryx-text-secondary)]">Collections</p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--astryx-text-muted)]">
              {user ? (
                <>
                  Stored in Supabase ({demoCount} sample {demoCount === 1 ? 'item' : 'items'},{' '}
                  {userCount} personal {userCount === 1 ? 'item' : 'items'}). You can still export a
                  JSON backup anytime.
                </>
              ) : (
                <>
                  Data is stored locally in this browser ({demoCount} sample{' '}
                  {demoCount === 1 ? 'item' : 'items'}, {userCount} personal{' '}
                  {userCount === 1 ? 'item' : 'items'}). Sign in above to sync across devices, or
                  export a JSON backup anytime.
                </>
              )}
            </p>
          </section>

          {/* Backup & Data Controls */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-semibold text-[var(--astryx-text-secondary)]">
              Backup & library data
            </h3>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleExportJson}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] px-3 py-2.5 text-sm font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)]"
              >
                <Download size={16} className="text-[var(--astryx-accent)]" />
                <span>Export JSON</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] px-3 py-2.5 text-sm font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)]"
              >
                <Upload size={16} className="text-[var(--astryx-accent)]" />
                <span>Import JSON</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportFile}
                className="sr-only"
                aria-label="Import library JSON backup"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                restoreDemoContent();
                onClose();
              }}
              className="flex min-h-[48px] w-full items-center justify-between rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] px-4 py-3 text-left text-sm font-medium text-[var(--astryx-text-primary)] transition-colors hover:bg-[var(--astryx-bg-subtle)]"
            >
              <span className="flex items-center gap-3">
                <RotateCcw size={17} className="text-[var(--astryx-accent)]" />
                <span>Restore sample demo content</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex min-h-[48px] w-full items-center justify-between rounded-2xl border border-[var(--astryx-danger)]/30 bg-[var(--astryx-danger-soft)]/50 px-4 py-3 text-left text-sm font-medium text-[var(--astryx-danger)] transition-colors hover:bg-[var(--astryx-danger-soft)]"
            >
              <span className="flex items-center gap-3">
                <Trash2 size={17} />
                <span>Reset entire library</span>
              </span>
            </button>
          </section>
        </div>
      </BottomSheet>

      <ConfirmDialog
        open={confirmReset}
        title="Reset your library?"
        description={
          user
            ? 'This clears all saved resources, collections, and notes in your cloud library. You can restore sample demo content at any time.'
            : 'This clears all saved resources, collections, and notes stored in this browser. You can restore sample demo content at any time.'
        }
        confirmLabel="Reset library"
        destructive
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          resetLibrary();
          setConfirmReset(false);
          onClose();
        }}
      />
    </>
  );
}
