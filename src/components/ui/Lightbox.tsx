"use client";

import { useEffect, useRef } from "react";
import { ArrowIcon } from "@/components/ui/Icons";

export type LightboxPhoto = { src: string; alt: string; cap: string };

/** Full-screen photo viewer: arrows, swipe, Esc to close, ← → to move. */
export function Lightbox({
  photos,
  index,
  onIndex,
  onClose,
}: {
  photos: LightboxPhoto[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const open = index !== null && photos.length > 0;
  const n = photos.length;
  const i = index ?? 0;
  const startX = useRef<number | null>(null);
  const step = (d: number) => onIndex((i + d + n) % n);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onIndex((i - 1 + n) % n);
      if (e.key === "ArrowRight") onIndex((i + 1) % n);
    };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
    };
  }, [open, i, n, onClose, onIndex]);

  const p = photos[i];
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(20,14,12,.96)] text-white transition-[opacity,visibility] duration-500 ${
        open ? "visible opacity-100" : "invisible opacity-0"
      }`}
    >
      {open && p && (
        <>
          <div
            className="relative aspect-[3/2] max-h-[74vh] w-[min(92vw,1200px)]"
            onPointerDown={(e) => (startX.current = e.clientX)}
            onPointerUp={(e) => {
              if (startX.current === null) return;
              const d = e.clientX - startX.current;
              startX.current = null;
              if (Math.abs(d) > 50) step(d < 0 ? 1 : -1);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={p.src} src={p.src} alt={p.alt} className="absolute inset-0 h-full w-full animate-[lbIn_.7s_cubic-bezier(.22,1,.36,1)] object-contain" />
          </div>
          {n > 1 && (
            <>
              <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="absolute top-1/2 left-2 flex size-12 -translate-y-1/2 items-center justify-center hover:text-gd-caramel">
                <ArrowIcon direction="prev" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => step(1)} className="absolute top-1/2 right-2 flex size-12 -translate-y-1/2 items-center justify-center hover:text-gd-caramel">
                <ArrowIcon direction="next" />
              </button>
            </>
          )}
          <button type="button" aria-label="Close" onClick={onClose} className="absolute top-3.5 right-3.5 flex size-12 items-center justify-center hover:text-gd-caramel">
            <svg viewBox="0 0 24 24" className="size-[22px] fill-none stroke-current [stroke-width:1.2]" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <div className="absolute inset-x-5 bottom-[18px] flex justify-between gap-4 text-[11px] tracking-[.24em] uppercase text-white/75">
            <span>{p.cap}</span>
            <span>
              {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
