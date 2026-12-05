"use client";

import { useEffect, useRef, useState } from "react";
import { reviews } from "@/content/site";
import { Eyebrow, ReplaceTag } from "@/components/ui/Typography";

const ROTATE_MS = 7000;

/** Auto-rotating guest quotes; pauses while hovered. */
export function Reviews() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  // Same timing as the export: advance after 7s; while paused, re-check every 500ms.
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (pausedRef.current) {
        t = setTimeout(tick, 500);
        return;
      }
      setActive((i) => (i + 1) % reviews.length);
    };
    t = setTimeout(tick, ROTATE_MS);
    return () => clearTimeout(t);
  }, [active]);

  return (
    <section className="bg-gd-espresso py-20 text-gd-bg desk:py-[120px]">
      <div
        className={`wrap grid grid-cols-1 gap-12 desk:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] desk:gap-20 ${
          paused ? "paused" : ""
        }`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="flex flex-col gap-3.5 desk:justify-between">
          <div className="flex flex-col gap-3.5">
            <Eyebrow tone="tint" fade>
              Guest notes
            </Eyebrow>
            <h2 className="fade text-gd-bg text-[clamp(36px,6vw,56px)]">Kind words</h2>
          </div>
        </div>

        <div className="fade relative grid">
          <span
            aria-hidden="true"
            className="h-[.45em] font-display text-[clamp(96px,16vw,180px)] leading-[.6] text-gd-caramel [font-synthesis:none]"
          >
            “
          </span>
          <div className="grid" aria-live="polite">
            {reviews.map((r, i) => (
              <figure
                key={r.name}
                className={`review flex flex-col gap-9 ${i === active ? "on" : ""}`}
                aria-hidden={i !== active}
              >
                <blockquote className="max-w-[26ch] font-display text-[clamp(26px,4.2vw,44px)] font-light leading-[1.3] text-gd-bg">
                  {r.quote}
                </blockquote>
                <cite className="relative flex max-w-[280px] flex-col gap-1.5 pt-5 not-italic">
                  <span className="font-display text-[clamp(24px,3vw,30px)] leading-[1.1] text-gd-bg [font-synthesis:none]">
                    {r.name}
                  </span>
                  <span className="text-[12px] tracking-[.22em] uppercase text-gd-tint">
                    {r.place} <ReplaceTag onDark />
                  </span>
                </cite>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
