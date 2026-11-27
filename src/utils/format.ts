import type {ConsumptionStatus, ContentType, SourcePlatform} from '../types/library';

export function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return 'Saved recently';

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60_000);
  const diffHours = Math.floor(diffMs / 3_600_000);
  const diffDays = Math.floor(diffMs / 86_400_000);

  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  if (diffDays < 30) {
    const weeks = Math.floor(diffDays / 7);
    return `${weeks}w ago`;
  }

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: date.getFullYear() === now.getFullYear() ? undefined : 'numeric',
  });
}

export function formatFullDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function getPlatformLabel(platform: SourcePlatform): string {
  switch (platform) {
    case 'youtube':
      return 'YouTube';
    case 'instagram':
      return 'Instagram';
    case 'web':
      return 'Web';
  }
}

export function getContentTypeLabel(type: ContentType): string {
  switch (type) {
    case 'video':
      return 'Video';
    case 'reel':
      return 'Reel';
    case 'blog':
      return 'Article';
  }
}

export function getStatusOptions(contentType: ContentType): Array<{
  value: ConsumptionStatus;
  label: string;
}> {
  if (contentType === 'blog') {
    return [
      {value: 'unread', label: 'Unread'},
      {value: 'in_progress', label: 'In Progress'},
      {value: 'read', label: 'Read'},
    ];
  }
  return [
    {value: 'unwatched', label: 'Unwatched'},
    {value: 'in_progress', label: 'In Progress'},
    {value: 'watched', label: 'Watched'},
  ];
}

export function getDefaultStatus(contentType: ContentType): ConsumptionStatus {
  return contentType === 'blog' ? 'unread' : 'unwatched';
}

export function isConsumed(status: ConsumptionStatus): boolean {
  return status === 'watched' || status === 'read';
}

export function getStatusLabel(status: ConsumptionStatus, contentType: ContentType): string {
  if (status === 'in_progress') return 'In Progress';
  if (contentType === 'blog') {
    return status === 'read' || status === 'watched' ? 'Read' : 'Unread';
  }
  return status === 'watched' || status === 'read' ? 'Watched' : 'Unwatched';
}

export function toggleConsumedStatus(
  current: ConsumptionStatus,
  contentType: ContentType,
): ConsumptionStatus {
  if (isConsumed(current)) {
    return contentType === 'blog' ? 'unread' : 'unwatched';
  }
  return contentType === 'blog' ? 'read' : 'watched';
}

export function generateId(prefix: string): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID().slice(0, 12)}`;
  }
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
