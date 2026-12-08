"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Seconds each amenity stays highlighted before moving on. */
const STEP = 4;

type Item = { label: string; image: string };

/**
 * "What's included": a photo on the left and the amenity list on the right.
 * The list steps through on its own; a thin line under the active amenity fills
 * while it is shown, and the photo changes with it. Hover or tap to pick one.
 * `image` is already prefixed with the base path.
 */
export function AmenityShowcase({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  // Only run the timer while the section is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const images = [...new Set(items.map((i) => i.image))];
  const running = visible && !paused;
  const next = () => setActive((a) => (a + 1) % items.length);

  return (
    <div ref={root} className="grid gap-8 desk:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] desk:items-center desk:gap-20">
      <div className="fade ph relative aspect-[4/3] desk:aspect-[5/6]">
        {images.map((src) => (
          <Image
            key={src}
            src={src}
            alt={src === items[active].image ? items[active].label : ""}
            aria-hidden={src !== items[active].image}
            fill
            sizes="(min-width: 1000px) 640px, 100vw"
            className={`object-cover transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              src === items[active].image ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <span className="absolute bottom-0 left-0 bg-gd-bg/90 px-4 py-2.5 text-[11px] tracking-[.24em] uppercase text-gd-espresso">
          {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </span>
      </div>

      <ul className="border-t border-gd-tint" onMouseLeave={() => setPaused(false)}>
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.label} className="fade relative border-b border-gd-tint">
              <button
                type="button"
                onMouseEnter={() => {
                  setActive(i);
                  setPaused(true);
                }}
                onFocus={() => setActive(i)}
                onClick={() => {
                  setActive(i);
                  setPaused(false);
                }}
                aria-current={on}
                className="flex w-full cursor-pointer items-baseline gap-5 py-3.5 text-left"
              >
                <span className={`w-6 flex-none text-[11px] tracking-[.2em] transition-colors duration-300 ${on ? "text-gd-caramel" : "text-gd-muted/60"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-display text-[clamp(17px,1.6vw,20px)] leading-[1.25] transition-all duration-300 ${
                    on ? "translate-x-1 text-gd-espresso" : "text-gd-muted"
                  }`}
                >
                  {it.label}
                </span>
              </button>
              {on && (
                <span
                  key={active}
                  aria-hidden="true"
                  onAnimationEnd={next}
                  className="absolute -bottom-px left-0 h-[2px] w-full origin-left bg-gd-caramel"
                  style={{
                    transform: "scaleX(0)",
                    animation: `rvfill ${STEP}s linear forwards`,
                    animationPlayState: running ? "running" : "paused",
                  }}
                />
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
