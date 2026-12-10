"use client";

import { useRef, useState } from "react";
import { Lightbox, type LightboxPhoto } from "@/components/ui/Lightbox";

/**
 * Large photo with a row of thumbnails under it. A thumbnail, the arrows or a
 * swipe changes the large photo; clicking the large photo opens the viewer.
 */
export function StayGallery({ photos }: { photos: LightboxPhoto[] }) {
  const n = photos.length;
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  if (!n) return null;

  const show = (i: number) => {
    const k = ((i % n) + n) % n;
    setCur(k);
    strip.current?.children[k]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  };
  const arrow =
    "absolute top-1/2 z-[2] grid size-11 -translate-y-1/2 place-items-center rounded-full bg-gd-bg/90 text-gd-espresso opacity-0 transition-[opacity,transform] duration-300 group-hover:opacity-100 hover:scale-110 focus-visible:opacity-100";

  return (
    <div className="flex flex-col gap-3">
      <div
        className="group relative aspect-[4/3] overflow-hidden rounded-[14px] bg-gd-sand"
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
          touchX.current = null;
        }}
      >
        {photos.map((p, i) => (
          <button
            key={p.src}
            type="button"
            tabIndex={i === cur ? 0 : -1}
            aria-hidden={i !== cur}
            aria-label={`Open photo: ${p.alt}`}
            onClick={() => setOpen(i)}
            className={`absolute inset-0 cursor-zoom-in transition-opacity duration-700 ${i === cur ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt={p.alt} loading={i < 2 ? "eager" : "lazy"} className="h-full w-full object-cover" />
          </button>
        ))}
        {n > 1 && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => show(cur - 1)} className={`${arrow} left-3`}>
              <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current [stroke-width:1.8]" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" aria-label="Next photo" onClick={() => show(cur + 1)} className={`${arrow} right-3`}>
              <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current [stroke-width:1.8]" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}
      </div>

      {n > 1 && (
        <div ref={strip} className="flex gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => show(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === cur}
              className={`relative aspect-[4/3] w-[calc((100%-4*10px)/5)] min-w-[76px] flex-none overflow-hidden rounded-[8px] transition-opacity duration-300 ${
                i === cur ? "opacity-100 ring-2 ring-gd-espresso ring-offset-2 ring-offset-gd-bg" : "opacity-60 hover:opacity-100"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
    </div>
  );
}
