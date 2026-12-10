"use client";

import { useRef, useState, type ReactNode } from "react";
import { Lightbox, type LightboxPhoto } from "@/components/ui/Lightbox";

const ease = "ease-[cubic-bezier(.22,1,.36,1)]";

/**
 * Centre-focus photo carousel: the current photo large in the middle with its
 * caption, its neighbours smaller and behind on either side. Arrows, swipe,
 * ← → keys, or a click on a side photo move it; the middle photo opens the
 * full-screen viewer, or its page when `links` is given.
 * `captions` replace the photo descriptions over the middle photo, and
 * `panels` show the current slide's details under the arrows.
 */
export function StayCarousel({
  photos,
  links,
  captions,
  panels,
  label = "Photos",
}: {
  photos: LightboxPhoto[];
  links?: string[];
  captions?: ReactNode[];
  panels?: ReactNode[];
  label?: string;
}) {
  const n = photos.length;
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  if (!n) return null;

  const go = (step: number) => setCur((c) => (((c + step) % n) + n) % n);
  /** Signed distance from the current photo, wrapping round the ends. */
  const dist = (i: number) => {
    let d = (((i - cur) % n) + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  const arrowBtn =
    "grid size-11 place-items-center rounded-full border border-gd-espresso text-gd-espresso transition-colors duration-300 hover:bg-gd-espresso hover:text-gd-bg";

  return (
    <>
      <div
        className="fade relative overflow-hidden py-6 outline-none"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {/* Sizer: the middle photo's footprint sets the carousel height */}
        <div className="mx-auto aspect-[4/3] w-[78%] sm:w-[60%] desk:w-[46%]" aria-hidden="true" />

        {photos.map((p, i) => {
          const d = dist(i);
          const a = Math.abs(d);
          const on = d === 0;
          const shown = a <= 1;
          const href = on ? links?.[i] : undefined;
          const Tag = href ? "a" : "button";
          return (
            <Tag
              key={p.src}
              {...(href ? { href } : { type: "button" as const })}
              tabIndex={shown ? 0 : -1}
              aria-hidden={!shown}
              onClick={href ? undefined : () => (on ? setOpen(i) : go(d))}
              aria-label={href ? `View ${p.cap}` : on ? `Open photo: ${p.alt}` : `Show photo: ${p.alt}`}
              className={`group absolute top-6 left-1/2 aspect-[4/3] w-[78%] overflow-hidden rounded-[14px] bg-gd-sand transition-[transform,opacity,box-shadow] duration-700 sm:w-[60%] desk:w-[46%] ${ease} ${
                on ? `${href ? "cursor-pointer" : "cursor-zoom-in"} shadow-[0_28px_60px_-20px_rgba(0,0,0,.35)]` : "cursor-pointer"
              }`}
              style={{
                transform: `translateX(calc(-50% + ${d * 66}%)) scale(${on ? 1 : a === 1 ? 0.82 : 0.66})`,
                zIndex: 10 - a,
                opacity: shown ? 1 : 0,
                pointerEvents: shown ? "auto" : "none",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.alt}
                loading={a <= 1 ? "eager" : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ${ease} ${on ? "group-hover:scale-105" : ""}`}
              />
              {/* Side photos sit back in shade */}
              <span
                className={`absolute inset-0 bg-black transition-opacity duration-700 ${on ? "opacity-0" : "opacity-25 group-hover:opacity-10"}`}
                aria-hidden="true"
              />
              <span
                className={`absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/60 via-black/20 to-transparent px-5 pt-16 pb-4 text-left transition-opacity duration-500 sm:px-6 sm:pb-5 ${
                  on ? "opacity-100 delay-200" : "opacity-0"
                }`}
              >
                {captions?.[i] ?? <span className="font-display text-[15px] leading-tight text-white sm:text-[19px]">{p.alt}</span>}
              </span>
            </Tag>
          );
        })}
      </div>

      <div className="mt-6 flex items-center justify-center gap-5">
        <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={arrowBtn}>
          <svg viewBox="0 0 24 24" className="size-[18px] rotate-180 fill-none stroke-current [stroke-width:1.3]" aria-hidden="true">
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </button>
        <span className="min-w-[64px] text-center text-[12px] tracking-[.22em] text-gd-muted tabular-nums" aria-live="polite">
          {String(cur + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => go(1)} aria-label="Next photo" className={arrowBtn}>
          <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current [stroke-width:1.3]" aria-hidden="true">
            <path d="M4 12h16M14 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {panels?.[cur] && (
        <div key={cur} className="am-cap mx-auto mt-8 max-w-[640px] text-center">
          {panels[cur]}
        </div>
      )}

      {!links && <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
