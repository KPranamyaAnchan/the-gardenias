"use client";

import { Children, useRef, type ReactNode } from "react";
import { ArrowIcon } from "@/components/ui/Icons";

/**
 * Sideways row of cards that lines up with the page column on the left and runs
 * off the right edge. Arrows (in the heading row) move one card at a time.
 */
export function HScroll({ head, children }: { head: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: number) => {
    const t = track.current;
    const first = t?.firstElementChild as HTMLElement | null;
    if (!t) return;
    t.scrollBy({ left: dir * ((first?.getBoundingClientRect().width ?? 300) + 16), behavior: "smooth" });
  };

  return (
    <>
      <div className="wrap mb-8 flex items-end justify-between gap-6">
        {head}
        <div className="fade -mr-3 flex gap-1">
          <button type="button" aria-label="Previous" onClick={() => go(-1)} className="flex size-12 items-center justify-center transition-colors hover:text-gd-caramel">
            <ArrowIcon direction="prev" />
          </button>
          <button type="button" aria-label="Next" onClick={() => go(1)} className="flex size-12 items-center justify-center transition-colors hover:text-gd-caramel">
            <ArrowIcon direction="next" />
          </button>
        </div>
      </div>
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden overscroll-x-contain px-5 scroll-px-5 [scrollbar-width:none] sm:px-8 sm:scroll-px-8 desk:pl-[max(32px,calc((100vw-1200px)/2+32px))] desk:scroll-pl-[max(32px,calc((100vw-1200px)/2+32px))] [&::-webkit-scrollbar]:hidden"
      >
        {Children.toArray(children).map((c, i) => (
          <div key={i} className="flex shrink-0 basis-[78%] snap-start flex-col gap-3.5 sm:basis-[44%] desk:basis-[30%]">
            {c}
          </div>
        ))}
      </div>
    </>
  );
}
