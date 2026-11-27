import React, {useEffect} from 'react';
import {X} from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  maxWidthClass?: string;
}

export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
  maxWidthClass = 'md:max-w-lg',
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sheet-title"
    >
      <div
        className="fixed inset-0 bg-[var(--astryx-bg-scrim)] backdrop-blur-[2px] transition-opacity duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className={`relative z-10 flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-[var(--astryx-bg-surface)] text-[var(--astryx-text-primary)] shadow-[var(--astryx-shadow-sheet)] md:rounded-[24px] md:border md:border-[var(--astryx-border)] ${maxWidthClass}`}
      >
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-2.5 pb-1 md:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-[var(--astryx-border-strong)]" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--astryx-border)] px-5 pt-3 pb-4 md:px-6 md:pt-5">
          <div className="min-w-0">
            <h2
              id="sheet-title"
              className="font-serif text-xl font-semibold tracking-tight text-[var(--astryx-text-primary)]"
            >
              {title}
            </h2>
            {subtitle && (
              <p className="mt-0.5 text-sm text-[var(--astryx-text-secondary)]">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--astryx-text-secondary)] transition-colors hover:bg-[var(--astryx-bg-subtle)] hover:text-[var(--astryx-text-primary)]"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 md:px-6 md:py-5">{children}</div>

        {/* Optional sticky footer */}
        {footer && (
          <div className="border-t border-[var(--astryx-border)] bg-[var(--astryx-bg-surface)] px-5 py-3.5 pb-safe md:px-6 md:py-4">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
