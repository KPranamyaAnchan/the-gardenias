"use client";

import { useState } from "react";

/** Question list with a plus/minus toggle; one answer open at a time, the first to start. */
export function Accordion({ items, cards = false }: { items: { q: string; a: string }[]; /** Each question in its own panel. */ cards?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const toggle = (i: number) => setOpen((cur) => (cur === i ? null : i));

  return (
    <div className={cards ? "flex flex-col gap-3" : "fade border-t border-gd-tint"}>
      {items.map((it, i) => {
        const on = open === i;
        return (
          // Cards: the fade-in sits on a wrapper whose classes never change. The
          // fade controller adds its "in" class to the element directly, and a
          // React re-render of a changing className would drop it (the card vanished).
          <div key={it.q} className={cards ? "fade" : "border-b border-gd-tint"} style={cards ? { transitionDelay: `${i * 60}ms` } : undefined}>
          <div
            className={
              cards
                ? `rounded-[12px] px-5 transition-colors duration-300 sm:px-7 ${on ? "bg-gd-bg ring-1 ring-gd-tint ring-inset" : "bg-gd-sand"}`
                : undefined
            }
          >
            <button
              type="button"
              aria-expanded={on}
              onClick={() => toggle(i)}
              className="flex min-h-11 w-full items-center justify-between gap-5 py-5 text-left font-display text-[clamp(18px,1.8vw,20px)] leading-[1.2] text-gd-espresso"
            >
              {it.q}
              <i className="relative h-3.5 w-3.5 flex-none" aria-hidden="true">
                <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                <span
                  className={`absolute inset-x-0 top-1/2 h-px bg-current transition-transform duration-500 ${
                    on ? "rotate-0" : "rotate-90"
                  }`}
                />
              </i>
            </button>
            <div
              className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
                on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-[62ch] pb-6 text-gd-muted">{it.a}</p>
              </div>
            </div>
          </div>
          </div>
        );
      })}
    </div>
  );
}
