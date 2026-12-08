"use client";

import { useState } from "react";
import { Lightbox, type LightboxPhoto } from "@/components/ui/Lightbox";

/**
 * Photo mosaic under the overview: the first photo large, the rest beside it.
 * Works for 1 to 5 photos; any photo opens the full-screen viewer.
 */
export function StayMosaic({ photos }: { photos: LightboxPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const tiles = photos.slice(0, 5);
  const n = tiles.length;
  if (!n) return null;

  // Desktop grid per photo count: first photo always spans the full height.
  const grid =
    n === 1
      ? "desk:grid-cols-1 desk:grid-rows-[560px]"
      : n === 2
        ? "desk:grid-cols-[2fr_1fr] desk:grid-rows-[560px]"
        : n === 3
          ? "desk:grid-cols-[2fr_1fr] desk:grid-rows-[280px_280px]"
          : "desk:grid-cols-[2fr_1fr_1fr] desk:grid-rows-[280px_280px]";
  const place = (i: number) => {
    if (i === 0) return `col-span-2 aspect-[16/10] desk:col-span-1 ${n <= 2 ? "desk:row-span-1" : "desk:row-span-2"} desk:aspect-auto`;
    if (n === 4 && i === 3) return "col-span-2 aspect-[16/10] desk:col-span-2 desk:aspect-auto";
    if (n === 2) return "col-span-2 aspect-[16/10] desk:col-span-1 desk:aspect-auto";
    return "aspect-square desk:aspect-auto";
  };

  return (
    <>
      <div className={`grid grid-cols-2 gap-2.5 ${grid}`}>
        {tiles.map((p, i) => (
          <button
            key={p.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Open photo: ${p.alt}`}
            className={`fade group relative cursor-zoom-in overflow-hidden bg-gd-sand ${place(i)}`}
            style={{ transitionDelay: `${(i % 3) * 100}ms` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt={p.alt}
              loading={i === 0 ? "eager" : "lazy"}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
            />
            {i === n - 1 && photos.length > 1 && (
              <span className="absolute right-3.5 bottom-3.5 z-[2] inline-flex min-h-10 items-center bg-gd-bg px-4 text-[11px] tracking-[.22em] uppercase text-gd-espresso">
                View all {photos.length} photos
              </span>
            )}
          </button>
        ))}
      </div>
      <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </>
  );
}
