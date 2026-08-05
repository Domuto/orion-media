"use client";

import { useCallback, useEffect, useState } from "react";

export default function Gallery({ images, title }) {
  const [open, setOpen] = useState(null); // index or null

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length]
  );

  useEffect(() => {
    if (open === null) return;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  if (!images.length) return null;

  return (
    <>
      <div className="gallery">
        {images.map((src, i) => (
          <button key={src} type="button" onClick={() => setOpen(i)} aria-label={`Open image ${i + 1}`}>
            <img src={src} alt={`${title} — image ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} gallery`}
          onClick={close}
        >
          <img src={images[open]} alt={`${title} — image ${open + 1}`} onClick={(e) => e.stopPropagation()} />

          <button className="lightbox__close" onClick={close} aria-label="Close">
            ✕
          </button>
          <button
            className="lightbox__nav prev"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            className="lightbox__nav next"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            aria-label="Next image"
          >
            ›
          </button>

          <p className="lightbox__count">
            {open + 1} / {images.length}
          </p>
        </div>
      )}
    </>
  );
}
