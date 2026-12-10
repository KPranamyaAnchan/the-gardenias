"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Seconds each amenity stays highlighted before moving on. */
const STEP = 4;

type Item = { label: string; image: string; note?: string };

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
    <div ref={root} className="grid gap-8 desk:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] desk:items-center desk:gap-16">
      <div className="fade ph relative aspect-[16/10] overflow-hidden rounded-[14px] desk:aspect-[4/3]">
        {images.map((src) => (
          <Image
            key={src}
            src={src}
            alt={src === items[active].image ? items[active].label : ""}
            aria-hidden={src !== items[active].image}
            fill
            sizes="(min-width: 1000px) 640px, 100vw"
            className={`am-img object-cover ${src === items[active].image ? "is-on" : ""}`}
          />
        ))}
        {items[active].note && (
          <div className="absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-black/65 via-black/25 to-transparent px-5 pt-14 pb-4 sm:px-7 sm:pb-6">
            <p key={active} className="am-cap text-[14px] leading-[1.45] text-white sm:text-[15px]">
              {items[active].note}
            </p>
          </div>
        )}
      </div>

      <ul className="border-t border-gd-tint" onMouseLeave={() => setPaused(false)}>
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.label} className="fade relative border-b border-gd-tint" style={{ transitionDelay: `${i * 50}ms` }}>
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
                className="flex w-full cursor-pointer items-center gap-4 py-2 text-left"
              >
                <span className="relative block h-[15px] w-6 flex-none overflow-hidden" aria-hidden="true">
                  <span
                    key={on ? `on-${active}` : "off"}
                    className={`am-num absolute inset-0 block leading-[15px] tracking-[.18em] ${
                      on ? "is-on text-[12px] text-gd-caramel" : "text-[10px] text-gd-muted/60"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <span
                  className={`font-display leading-[1.3] transition-all duration-300 ${
                    on ? "translate-x-1 text-[17px] text-gd-espresso" : "text-[14px] text-gd-muted"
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
