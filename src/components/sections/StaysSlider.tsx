"use client";

import { Children, useState, type ReactNode } from "react";
import { ArrowIcon } from "@/components/ui/Icons";

const arrow =
  "flex size-12 items-center justify-center transition-[background-color,color] duration-300 hover:text-gd-caramel";

/** One-slide-at-a-time carousel with looping prev/next arrows. */
export function StaysSlider({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const go = (d: number) => setIndex((i) => (i + d + n) % n);

  return (
    <div className="fade">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-800 ease-slide [&>*]:min-w-0 [&>*]:shrink-0 [&>*]:grow-0 [&>*]:basis-full"
          style={{ transform: `translateX(${-100 * index}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} aria-hidden={i !== index} inert={i !== index}>
              {slide}
            </div>
          ))}
        </div>
      </div>
      {/* Right-aligned; the negative margin puts the arrow tip (not its 48px hit area) on the photo edge. */}
      <div className="mt-8 -mr-[17px] flex items-center justify-end gap-5">
        <button type="button" className={arrow} aria-label="Previous" onClick={() => go(-1)}>
          <ArrowIcon direction="prev" />
        </button>
        <button type="button" className={arrow} aria-label="Next" onClick={() => go(1)}>
          <ArrowIcon direction="next" />
        </button>
      </div>
    </div>
  );
}
