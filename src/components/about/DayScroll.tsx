"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Step = { time: string; title: string; text: string; photo: ReactNode };

/**
 * "A day with us": on desktop the photo stays pinned on the left and changes as
 * each moment reaches the middle of the screen; on mobile each moment shows its
 * own photo inline.
 */
export function DayScroll({ steps }: { steps: Step[] }) {
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setOn(Number((e.target as HTMLElement).dataset.step));
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 desk:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] desk:items-start desk:gap-24">
      <div className="relative hidden overflow-hidden rounded-[14px] desk:sticky desk:top-[120px] desk:block desk:h-[min(calc(100svh-170px),560px)]">
        {steps.map((s, i) => (
          <div
            key={s.title}
            className={`absolute inset-0 transition-[opacity,scale] duration-[1000ms,2400ms] ease-[cubic-bezier(.22,1,.36,1)] ${
              i === on ? "scale-100 opacity-100" : "scale-[1.08] opacity-0"
            }`}
          >
            {s.photo}
          </div>
        ))}
      </div>
      <div className="flex flex-col">
        {steps.map((s, i) => (
          <div
            key={s.title}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-step={i}
            className={`flex flex-col gap-3.5 border-t border-gd-bg/20 py-10 transition-opacity duration-500 desk:py-[18vh] ${
              i === on ? "opacity-100" : "opacity-35"
            }`}
          >
            <span className="text-[12px] tracking-[.28em] uppercase font-normal text-gd-caramel">{s.time}</span>
            <h3 className="text-[clamp(22px,2.6vw,28px)] text-gd-bg">{s.title}</h3>
            <p className="max-w-[42ch] text-[16px] text-gd-tint">{s.text}</p>
            <div className="relative mt-2 aspect-[4/3] overflow-hidden rounded-[14px] desk:hidden">{s.photo}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
