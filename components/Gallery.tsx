'use client';

import { useEffect, useState } from 'react';
import { BASE_PATH } from '../lib/base-path';

export interface GalleryImage {
  file: string;
  caption: string;
}

export default function Gallery({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i === null ? i : (i + 1) % images.length));
      if (e.key === 'ArrowLeft')
        setOpen((i) => (i === null ? i : (i - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, images.length]);

  return (
    <>
      <div className="gallery">
        {images.map((img, i) => (
          <figure key={img.file}>
            <button
              type="button"
              className="gallery-btn"
              onClick={() => setOpen(i)}
              aria-label={`Enlarge photo: ${img.caption}`}
            >
              <img loading="lazy" src={`${BASE_PATH}/images/${img.file}`} alt={img.caption} />
              <figcaption>{img.caption}</figcaption>
            </button>
          </figure>
        ))}
      </div>
      {open !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={images[open].caption}
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close"
            onClick={() => setOpen(null)}
          >
            ×
          </button>
          <button
            type="button"
            className="lightbox-nav lightbox-prev"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + images.length) % images.length);
            }}
          >
            ‹
          </button>
          <img
            src={`${BASE_PATH}/images/${images[open].file}`}
            alt={images[open].caption}
            onClick={(e) => e.stopPropagation()}
          />
          <p className="lightbox-caption">{images[open].caption}</p>
          <button
            type="button"
            className="lightbox-nav lightbox-next"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % images.length);
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
