import {CheckCircle2, Info, X} from 'lucide-react';
import {useLibrary} from '../../context/LibraryContext';

export function Toast() {
  const {toast, dismissToast} = useLibrary();

  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 top-4 z-[60] flex justify-center md:inset-x-auto md:top-auto md:right-6 md:bottom-6 md:justify-end"
    >
      <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-[var(--astryx-border)] bg-[var(--astryx-text-primary)] px-4 py-3 text-sm font-medium text-[var(--astryx-bg-surface)] shadow-[var(--astryx-shadow-float)]">
        {toast.tone === 'success' ? (
          <CheckCircle2 size={17} className="shrink-0 text-[var(--astryx-status-done)]" />
        ) : (
          <Info size={17} className="shrink-0 opacity-80" />
        )}
        <span>{toast.text}</span>
        <button
          type="button"
          onClick={dismissToast}
          aria-label="Dismiss notification"
          className="ml-1 rounded-full p-1 opacity-75 transition-opacity hover:opacity-100"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
