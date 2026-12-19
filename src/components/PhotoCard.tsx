import { useState } from 'react';
import type { PhotoItem } from '../types/gallery';

interface PhotoCardProps {
  item: PhotoItem;
  priority?: boolean;
  onSelect: (id: string) => void;
}

function getImageScaleClass(trimEdge: PhotoItem['trimEdge']): string {
  if (trimEdge === 'medium') {
    return 'scale-[1.06] group-hover:scale-[1.078]';
  }
  if (trimEdge === 'subtle') {
    return 'scale-[1.035] group-hover:scale-[1.052]';
  }
  return 'scale-100 group-hover:scale-[1.018]';
}

export function PhotoCard({
  item,
  priority = false,
  onSelect,
}: PhotoCardProps) {
  const [imageError, setImageError] = useState(false);

  const aspectClass =
    item.orientation === 'horizontal' ? 'aspect-[3/2]' : 'aspect-[2/3]';

  return (
    <article className="flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(item.id)}
        aria-label={`Открыть кадр ${item.number} — ${item.alt}`}
        className="group relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[var(--border-strong)]"
      >
        {/* Quiet optical registration marks that appear only on hover or keyboard focus */}
        <div className="relative">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -left-2 h-2 w-2 border-t border-l border-[var(--mark)] opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-55 group-focus-visible:opacity-75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 -right-2 h-2 w-2 border-t border-r border-[var(--mark)] opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-55 group-focus-visible:opacity-75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -left-2 h-2 w-2 border-b border-l border-[var(--mark)] opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-55 group-focus-visible:opacity-75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-2 -bottom-2 h-2 w-2 border-r border-b border-[var(--mark)] opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-55 group-focus-visible:opacity-75"
          />

          <div
            className={`relative ${aspectClass} w-full overflow-hidden bg-[var(--surface)]`}
          >
            {!imageError ? (
              <img
                src={item.src}
                alt={item.alt}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                referrerPolicy="no-referrer"
                style={{
                  objectPosition: item.objectPosition ?? 'center center',
                }}
                onError={() => setImageError(true)}
                className={`h-full w-full object-cover transition-transform duration-300 ease-out ${getImageScaleClass(
                  item.trimEdge
                )}`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center border border-[var(--border)] text-xs tabular-nums text-[var(--ink-subtle)]">
                {item.number}
              </div>
            )}
          </div>
        </div>

        {/* Quiet archival print index */}
        <div className="mt-2.5 flex items-baseline justify-between gap-4 text-xs tracking-[0.06em] lg:mt-3 lg:text-sm">
          <span className="tabular-nums text-[var(--ink-subtle)] transition-colors duration-150 group-hover:text-[var(--ink)]">
            {item.number}
          </span>
          <span className="truncate text-[var(--ink-muted)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
            {item.categoryLabel}
          </span>
        </div>
      </button>
    </article>
  );
}
