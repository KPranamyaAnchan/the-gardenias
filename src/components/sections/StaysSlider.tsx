"use client";

import { Children, useState, type ReactNode } from "react";
import { ArrowIcon } from "@/components/ui/Icons";

/**
 * Arrow clicking is switched off for now: the arrows are shown but do nothing.
 * Set to true to turn the slider back on.
 */
const NAVIGATION_ENABLED = false;

const arrow = `flex size-12 items-center justify-center transition-[background-color,color] duration-300 ${
  NAVIGATION_ENABLED ? "hover:text-gd-caramel" : "cursor-default"
}`;

/** One-slide-at-a-time carousel with looping prev/next arrows. */
export function StaysSlider({ children }: { children: ReactNode }) {
  const slides = Children.toArray(children);
  const n = slides.length;
  const [index, setIndex] = useState(0);
  const go = (d: number) => setIndex((i) => (i + d + n) % n);

  return (
    <div className="fade relative">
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
      {/*
        Mobile: under the photo, right-aligned. Desktop: bottom of the text
        column, under the description. The negative offsets line up the arrow
        glyphs (not their 48px hit areas) with the text edge and photo bottom.
        Kept outside the sliding track so they stay put between slides.
      */}
      <div className="mt-6 -mr-[17px] flex items-center justify-end gap-5 desk:absolute desk:-bottom-[20px] desk:-left-[18px] desk:mt-0 desk:mr-0 desk:justify-start">
        <button type="button" className={arrow} aria-label="Previous" disabled={!NAVIGATION_ENABLED} onClick={() => go(-1)}>
          <ArrowIcon direction="prev" />
        </button>
        <button type="button" className={arrow} aria-label="Next" disabled={!NAVIGATION_ENABLED} onClick={() => go(1)}>
          <ArrowIcon direction="next" />
        </button>
      </div>
    </div>
  );
}
