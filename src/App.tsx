import { useEffect, useMemo, useState } from 'react';
import { PhotoCard } from './components/PhotoCard';
import { PhotoModal } from './components/PhotoModal';
import {
  EDITORIAL_ROWS,
  PHOTO_CATEGORIES,
  PHOTOS_BY_ID,
} from './data/photos';
import type { PhotoCategory, PhotoItem } from './types/gallery';

const CONTACT_EMAIL = 'mamosinaliza@gmail.com';
const SURFACE_STORAGE_KEY = 'mamoshina-surface-tone';

type GallerySurface = 'light' | 'dark';

function readInitialSurface(): GallerySurface {
  try {
    const saved = window.localStorage.getItem(SURFACE_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage read errors in restricted contexts
  }
  return 'light';
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>('all');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [surface, setSurface] = useState<GallerySurface>(readInitialSurface);

  useEffect(() => {
    document.documentElement.dataset.surface = surface;
    try {
      window.localStorage.setItem(SURFACE_STORAGE_KEY, surface);
    } catch {
      // Ignore storage write errors
    }
  }, [surface]);

  const visibleRows = useMemo(() => {
    if (activeCategory === 'all') {
      return EDITORIAL_ROWS;
    }
    return EDITORIAL_ROWS.filter((row) => row.category === activeCategory);
  }, [activeCategory]);

  const visiblePhotos = useMemo<PhotoItem[]>(() => {
    const list: PhotoItem[] = [];
    for (const row of visibleRows) {
      for (const id of row.photoIds) {
        const photo = PHOTOS_BY_ID[id];
        if (photo) {
          list.push(photo);
        }
      }
    }
    return list;
  }, [visibleRows]);

  const activeIndex = activeId
    ? visiblePhotos.findIndex((item) => item.id === activeId)
    : -1;

  const handleSelectCategory = (category: PhotoCategory) => {
    setActiveCategory(category);
    setActiveId(null);
  };

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)] transition-colors duration-200">
      <main className="mx-auto flex min-h-screen w-full max-w-[1160px] flex-col px-5 sm:px-8 lg:px-12">
        {/* Centered minimalist header */}
        <header className="flex flex-col items-center justify-center pt-16 pb-10 text-center sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-16">
          <h1 className="max-w-4xl text-[clamp(2.25rem,5.6vw,5.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--ink)] text-balance">
            Мамошина Елизавета
          </h1>

          <p className="mt-4 text-sm font-normal tracking-[0.14em] text-[var(--ink-muted)] sm:mt-5 sm:text-base lg:mt-6 lg:text-xl">
            портфолио фотохудожника
          </p>

          <div
            aria-hidden="true"
            className="my-6 h-px w-10 bg-[var(--border-strong)]/25 sm:my-7 lg:my-8 lg:w-12"
          />

          <h2 className="text-xs font-normal tracking-[0.18em] text-[var(--ink-subtle)] sm:text-sm lg:text-base">
            фотографии
          </h2>
        </header>

        {/* Quiet series navigation & light/dark gallery wall switch */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 border-b border-[var(--border)] pb-4 sm:mb-14 sm:flex-row lg:pb-5">
          <nav
            aria-label="Разделы портфолио"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 sm:justify-start lg:gap-x-8"
          >
            {PHOTO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleSelectCategory(category.id)}
                  aria-pressed={isActive}
                  className={`relative cursor-pointer py-2 text-xs tracking-[0.06em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--border-strong)] sm:text-sm lg:text-base ${
                    isActive
                      ? 'font-medium text-[var(--ink)]'
                      : 'font-normal text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {category.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-0 bottom-0 left-0 h-px bg-[var(--border-strong)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Subtle conceptual detail: switch between light archival paper and dark gallery wall */}
          <div
            role="group"
            aria-label="Освещение фона галереи"
            className="flex items-center gap-3 text-xs tracking-[0.1em] text-[var(--ink-subtle)] lg:text-sm"
          >
            <button
              type="button"
              onClick={() => setSurface('light')}
              aria-pressed={surface === 'light'}
              className={`cursor-pointer py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--border-strong)] ${
                surface === 'light'
                  ? 'text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-[6px]'
                  : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
              }`}
            >
              свет
            </button>
            <span aria-hidden="true" className="text-[var(--border)]">
              /
            </span>
            <button
              type="button"
              onClick={() => setSurface('dark')}
              aria-pressed={surface === 'dark'}
              className={`cursor-pointer py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--border-strong)] ${
                surface === 'dark'
                  ? 'text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-[6px]'
                  : 'text-[var(--ink-subtle)] hover:text-[var(--ink)]'
              }`}
            >
              тень
            </button>
          </div>
        </div>

        {/* Curated monograph sequence */}
        <section
          aria-label="Галерея фотографий"
          className="flex-1 space-y-12 pb-20 sm:space-y-16 sm:pb-28 lg:space-y-20"
        >
          {visibleRows.map((row, rowIndex) => {
            const photos = row.photoIds
              .map((id) => PHOTOS_BY_ID[id])
              .filter((photo): photo is PhotoItem => Boolean(photo));

            if (row.layout === 'panorama') {
              const widePhoto = photos[0];
              if (!widePhoto) {
                return null;
              }
              return (
                <div
                  key={row.id}
                  className="mx-auto w-full max-w-[920px] py-2 sm:py-4"
                >
                  <PhotoCard
                    item={widePhoto}
                    priority={rowIndex === 0}
                    onSelect={(id) => setActiveId(id)}
                  />
                </div>
              );
            }

            if (row.layout === 'diptych') {
              return (
                <div
                  key={row.id}
                  className="mx-auto grid w-full max-w-[920px] grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:gap-x-10"
                >
                  {photos.map((photo) => (
                    <PhotoCard
                      key={photo.id}
                      item={photo}
                      priority={rowIndex === 0}
                      onSelect={(id) => setActiveId(id)}
                    />
                  ))}
                </div>
              );
            }

            return (
              <div
                key={row.id}
                className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-3 sm:gap-x-6 lg:gap-x-8"
              >
                {photos.map((photo) => (
                  <PhotoCard
                    key={photo.id}
                    item={photo}
                    priority={rowIndex === 0}
                    onSelect={(id) => setActiveId(id)}
                  />
                ))}
              </div>
            );
          })}
        </section>

        {/* Minimalist contact section */}
        <footer
          aria-labelledby="contact-heading"
          className="mt-auto border-t border-[var(--border)] pt-14 pb-12 text-center sm:pt-20 sm:pb-16"
        >
          <h2
            id="contact-heading"
            className="text-xs font-normal tracking-[0.18em] text-[var(--ink-muted)] sm:text-sm lg:text-base"
          >
            контактная информация
          </h2>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-base text-[var(--ink)] sm:text-lg lg:mt-7 lg:gap-3 lg:text-2xl">
            <span className="text-sm text-[var(--ink-muted)] lg:text-lg">
              Почта
            </span>
            <span aria-hidden="true" className="text-[var(--ink-subtle)]">
              ·
            </span>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="border-b border-[var(--border-strong)]/35 pb-0.5 font-normal text-[var(--ink)] transition-colors duration-150 hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--border-strong)]"
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <p className="mt-12 text-xs tracking-[0.08em] text-[var(--ink-subtle)] lg:mt-14 lg:text-sm">
            © Мамошина Елизавета
          </p>
        </footer>
      </main>

      {activeIndex !== -1 && (
        <PhotoModal
          items={visiblePhotos}
          activeIndex={activeIndex}
          onClose={() => setActiveId(null)}
          onNavigate={(nextIndex) => {
            const target = visiblePhotos[nextIndex];
            if (target) {
              setActiveId(target.id);
            }
          }}
        />
      )}
    </div>
  );
}
