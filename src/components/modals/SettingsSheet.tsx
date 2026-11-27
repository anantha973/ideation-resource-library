import {useState} from 'react';
import {Moon, RotateCcw, Sun, Trash2} from 'lucide-react';
import {useLibrary} from '../../context/LibraryContext';
import {BottomSheet} from '../ui/BottomSheet';
import {ConfirmDialog} from '../ui/ConfirmDialog';

interface SettingsSheetProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsSheet({open, onClose}: SettingsSheetProps) {
  const {resources, collections, theme, setTheme, restoreDemoContent, resetLibrary} = useLibrary();
  const [confirmReset, setConfirmReset] = useState(false);

  const userCount = resources.filter((r) => !r.isDemo).length;
  const demoCount = resources.filter((r) => r.isDemo).length;

  return (
    <>
      <BottomSheet
        open={open}
        onClose={onClose}
        title="Library preferences"
        subtitle="Appearance and local storage controls."
      >
        <div className="space-y-6">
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

          {/* Local Storage Summary */}
          <section className="rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-bg-subtle)]/60 p-4">
            <h3 className="text-xs font-semibold text-[var(--astryx-text-secondary)]">
              Saved on this browser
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
              Data is stored locally in this browser ({demoCount} sample items, {userCount}{' '}
              personal items). It persists across page refreshes on this device.
            </p>
          </section>

          {/* Demo / Reset Controls */}
          <section className="space-y-2.5">
            <h3 className="text-xs font-semibold text-[var(--astryx-text-secondary)]">
              Library data
            </h3>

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
        description="This clears all saved resources, collections, and notes stored in this browser. You can restore sample demo content at any time."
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
