"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

export type GalleryPhoto = { src: string; alt: string };

export function ClientGallery({ photos }: { photos: GalleryPhoto[] }) {
  const [active, setActive] = useState<number | null>(null);

  const close = useCallback(() => setActive(null), []);
  const move = useCallback(
    (dir: 1 | -1) =>
      setActive((i) =>
        i === null ? i : (i + dir + photos.length) % photos.length
      ),
    [photos.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active, close, move]);

  return (
    <>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {photos.map((photo, i) => (
          <li key={photo.src}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ampliar: ${photo.alt}`}
              className="group relative block aspect-square w-full overflow-hidden rounded-2xl border border-[#e4d5c5] bg-white/70 shadow-[0_14px_30px_-22px_rgba(74,59,48,0.6)] outline-none transition duration-500 hover:-translate-y-1 hover:border-[#d4a353] hover:shadow-[0_22px_40px_-22px_rgba(139,30,45,0.5)] focus-visible:ring-2 focus-visible:ring-[#d4a353] motion-reduce:transition-none"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, 240px"
                className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4a3b30]/35 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
              />
            </button>
          </li>
        ))}
      </ul>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[active].alt}
          className="animate-backdrop-in fixed inset-0 z-[60] flex items-center justify-center bg-[#2a1f17]/85 p-4 backdrop-blur-sm"
          onClick={close}
        >
          <div
            className="animate-lightbox-zoom relative aspect-square w-full max-w-xl overflow-hidden rounded-3xl bg-[#faf6f1] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={photos[active].src}
              src={photos[active].src}
              alt={photos[active].alt}
              fill
              sizes="(max-width: 640px) 100vw, 576px"
              className="object-cover"
              priority
            />
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Cerrar"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-xl text-[#4a3b30] shadow-lg transition hover:bg-white"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            aria-label="Foto anterior"
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl text-[#4a3b30] shadow-lg transition hover:bg-white sm:left-6"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            aria-label="Foto siguiente"
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-2xl text-[#4a3b30] shadow-lg transition hover:bg-white sm:right-6"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
