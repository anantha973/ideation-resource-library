import {Bookmark} from 'lucide-react';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-[28px] bg-[var(--astryx-accent-soft)]">
        <Bookmark
          size={36}
          className="fill-[var(--astryx-accent)] text-[var(--astryx-accent)]"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>

      <h2 className="font-serif text-2xl font-semibold tracking-tight text-[var(--astryx-text-primary)]">
        {title}
      </h2>
      <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[var(--astryx-text-secondary)]">
        {description}
      </p>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-7 min-h-[46px] min-w-[200px] rounded-full bg-[var(--astryx-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--astryx-accent-ink)] shadow-sm transition-all duration-150 hover:bg-[var(--astryx-accent-hover)] active:scale-[0.98] whitespace-nowrap"
        >
          {actionLabel}
        </button>
      )}

      {secondaryActionLabel && onSecondaryAction && (
        <button
          type="button"
          onClick={onSecondaryAction}
          className="mt-3 min-h-[44px] px-4 py-2 text-sm font-medium text-[var(--astryx-accent)] underline underline-offset-4 transition-opacity hover:opacity-80 whitespace-nowrap"
        >
          {secondaryActionLabel}
        </button>
      )}
    </div>
  );
}
