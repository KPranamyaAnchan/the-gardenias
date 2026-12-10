"use client";

import { useRef, useState, type ReactNode } from "react";
import { Lightbox, type LightboxPhoto } from "@/components/ui/Lightbox";

const ease = "ease-[cubic-bezier(.22,1,.36,1)]";

/** Width of the middle slide; side slides are drawn from it. */
const widths = {
  regular: "w-[78%] sm:w-[60%] desk:w-[46%]",
  compact: "w-[86%] sm:w-[62%] desk:w-[40%]",
};

/**
 * Centre-focus photo carousel: the current photo large in the middle with its
 * caption, its neighbours smaller and behind on either side. Arrows, swipe,
 * ← → keys, or a click on a side photo move it; the middle photo opens the
 * full-screen viewer, or its page when `links` is given.
 * `captions` replace the photo descriptions over the middle photo.
 */
export function StayCarousel({
  photos,
  links,
  captions,
  label = "Photos",
  size = "regular",
}: {
  photos: LightboxPhoto[];
  links?: string[];
  captions?: ReactNode[];
  label?: string;
  size?: keyof typeof widths;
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
    "grid size-12 place-items-center text-gd-espresso transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] hover:scale-[1.3] focus-visible:scale-[1.3]";
  const arrowSvg = "h-[20px] w-[28px] fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round] [stroke-linejoin:round]";

  return (
    <>
      <div
        className="fade relative overflow-hidden pt-6 pb-14 outline-none"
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
        <div className={`mx-auto aspect-[4/3] ${widths[size]}`} aria-hidden="true" />

        {photos.map((p, i) => {
          const d = dist(i);
          const a = Math.abs(d);
          const on = d === 0;
          const shown = a <= 1;
          const className = `group absolute top-6 left-1/2 block aspect-[4/3] overflow-hidden rounded-[14px] bg-gd-sand transition-[transform,opacity,box-shadow] duration-700 ${widths[size]} ${ease} ${
            on ? `${links ? "cursor-pointer" : "cursor-zoom-in"} shadow-[0_24px_48px_-24px_rgba(0,0,0,.4)]` : "cursor-pointer"
          }`;
          const style = {
            transform: `translateX(calc(-50% + ${d * 66}%)) scale(${on ? 1 : a === 1 ? 0.82 : 0.66})`,
            zIndex: 10 - a,
            opacity: shown ? 1 : 0,
            pointerEvents: shown ? ("auto" as const) : ("none" as const),
          };
          const inner = (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.alt}
                loading={a <= 2 ? "eager" : "lazy"}
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ${ease} ${on ? "group-hover:scale-105" : ""}`}
              />
              {/* Side photos sit back in shade */}
              <span
                className={`absolute inset-0 bg-black transition-opacity duration-700 ${on ? "opacity-0" : "opacity-25 group-hover:opacity-10"}`}
                aria-hidden="true"
              />
              <span
                className={`absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/75 via-black/35 to-transparent px-5 pt-20 pb-4 text-left transition-opacity duration-500 sm:px-6 sm:pb-5 ${
                  on ? "opacity-100 delay-200" : "opacity-0"
                }`}
              >
                {captions?.[i] ?? <span className="font-display text-[15px] leading-tight text-white sm:text-[19px]">{p.alt}</span>}
              </span>
            </>
          );

          // Every slide keeps the same element type, so a slide that becomes the
          // middle one glides there instead of being rebuilt (which made it jump).
          return links ? (
            <a
              key={p.src}
              href={links[i]}
              tabIndex={shown ? 0 : -1}
              aria-hidden={!shown}
              aria-label={on ? `View ${p.cap}` : `Show ${p.cap}`}
              onClick={(e) => {
                if (on) return;
                e.preventDefault();
                go(d);
              }}
              className={className}
              style={style}
            >
              {inner}
            </a>
          ) : (
            <button
              key={p.src}
              type="button"
              tabIndex={shown ? 0 : -1}
              aria-hidden={!shown}
              onClick={() => (on ? setOpen(i) : go(d))}
              aria-label={on ? `Open photo: ${p.alt}` : `Show photo: ${p.alt}`}
              className={className}
              style={style}
            >
              {inner}
            </button>
          );
        })}
      </div>

      <div className="-mt-6 flex items-center justify-center gap-10">
        <button type="button" onClick={() => go(-1)} aria-label="Previous" className={arrowBtn}>
          <svg viewBox="0 0 28 20" className={arrowSvg} aria-hidden="true">
            <path d="M27 10H2M10 2l-8 8 8 8" />
          </svg>
        </button>
        <button type="button" onClick={() => go(1)} aria-label="Next" className={arrowBtn}>
          <svg viewBox="0 0 28 20" className={arrowSvg} aria-hidden="true">
            <path d="M1 10h25M18 2l8 8-8 8" />
          </svg>
        </button>
      </div>

      {!links && <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}
