import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PhotoItem } from '../types/gallery';

interface PhotoModalProps {
  items: PhotoItem[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

function getModalTrimClass(trimEdge: PhotoItem['trimEdge']): string {
  if (trimEdge === 'medium') {
    return 'scale-[1.055]';
  }
  if (trimEdge === 'subtle') {
    return 'scale-[1.03]';
  }
  return '';
}

export function PhotoModal({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: PhotoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [imageError, setImageError] = useState(false);

  const item = items[activeIndex];
  const total = items.length;
  const hasMultiple = total > 1;

  useEffect(() => {
    setImageError(false);
  }, [item?.id]);

  // Preload adjacent frames for instant keyboard/click stepping
  useEffect(() => {
    if (!hasMultiple) {
      return;
    }
    const prevPhoto = items[(activeIndex - 1 + total) % total];
    const nextPhoto = items[(activeIndex + 1) % total];
    [prevPhoto, nextPhoto].forEach((photo) => {
      if (photo?.src) {
        const preload = new Image();
        preload.src = photo.src;
      }
    });
  }, [activeIndex, hasMultiple, items, total]);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        event.preventDefault();
        onNavigate((activeIndex + 1) % total);
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        event.preventDefault();
        onNavigate((activeIndex - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, hasMultiple, onClose, onNavigate, total]);

  if (!item) {
    return null;
  }

  const formattedCurrent = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Просмотр фотографии ${item.number}`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col bg-[#0e0e0d]/95 text-[#f0f0ec]"
    >
      {/* Minimalist top header */}
      <div
        onClick={(event) => event.stopPropagation()}
        className="flex shrink-0 items-center justify-between px-4 py-4 sm:px-8 sm:py-5"
      >
        <div className="flex items-center gap-3 text-xs tracking-[0.08em] text-[#9e9e97] sm:text-sm lg:text-base">
          <span className="tabular-nums text-[#f0f0ec]">
            {formattedCurrent} / {formattedTotal}
          </span>
          <span aria-hidden="true" className="text-[#4a4a45]">
            ·
          </span>
          <span>{item.categoryLabel}</span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Закрыть просмотр"
          className="flex h-11 w-11 cursor-pointer items-center justify-center border border-transparent text-[#f0f0ec] transition-colors duration-150 hover:border-[#343430] hover:bg-[#1a1a18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0f0ec]"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>

      {/* Centered enlarged photograph stage */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 sm:px-16 sm:pb-10">
        {hasMultiple && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate((activeIndex - 1 + total) % total);
            }}
            aria-label="Предыдущая фотография"
            className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[#2a2a27] bg-[#141413]/90 text-[#f0f0ec] transition-colors duration-150 hover:border-[#f0f0ec] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0f0ec] sm:absolute sm:left-6 sm:z-10 sm:flex"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
        )}

        <div
          onClick={(event) => event.stopPropagation()}
          className="relative flex max-h-full max-w-full items-center justify-center overflow-hidden"
        >
          {!imageError ? (
            <img
              src={item.src}
              alt={item.alt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className={`block max-h-[calc(100vh-148px)] max-w-[calc(100vw-32px)] object-contain sm:max-h-[calc(100vh-128px)] sm:max-w-[calc(100vw-168px)] ${getModalTrimClass(
                item.trimEdge
              )}`}
            />
          ) : (
            <div className="flex h-[50vh] w-[60vw] max-w-[420px] items-center justify-center border border-[#2a2a27] bg-[#1a1a18] text-xs tabular-nums text-[#9e9e97]">
              Кадр {item.number}
            </div>
          )}
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onNavigate((activeIndex + 1) % total);
            }}
            aria-label="Следующая фотография"
            className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[#2a2a27] bg-[#141413]/90 text-[#f0f0ec] transition-colors duration-150 hover:border-[#f0f0ec] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f0f0ec] sm:absolute sm:right-6 sm:z-10 sm:flex"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Touch-friendly mobile navigation strip */}
      {hasMultiple && (
        <div
          onClick={(event) => event.stopPropagation()}
          className="flex shrink-0 items-center justify-center gap-6 pb-5 sm:hidden"
        >
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + total) % total)}
            aria-label="Предыдущая фотография"
            className="flex h-11 w-14 cursor-pointer items-center justify-center border border-[#2a2a27] bg-[#141413] text-[#f0f0ec] transition-colors duration-150 active:border-[#f0f0ec]"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % total)}
            aria-label="Следующая фотография"
            className="flex h-11 w-14 cursor-pointer items-center justify-center border border-[#2a2a27] bg-[#141413] text-[#f0f0ec] transition-colors duration-150 active:border-[#f0f0ec]"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      )}
    </div>
  );
}
