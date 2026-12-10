"use client";

import { useEffect, useRef, useState } from "react";

const DURATION = 1600;

/**
 * Counts the number inside `value` up from zero the first time it scrolls into
 * view, keeping any text around it ("10 min", "₹10,727", "9 guests").
 * Values without a number ("∞") show as they are. The page is built showing
 * the final value, so it reads correctly before scripts load.
 */
export function CountUp({ value, className = "" }: { value: string; className?: string }) {
  const m = value.match(/^(\D*)([\d,]+)(.*)$/);
  const target = m ? Number(m[2].replace(/,/g, "")) : NaN;
  const grouped = !!m && m[2].includes(",");
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || Number.isNaN(target)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (t: number) => {
          const p = Math.min((t - start) / DURATION, 1);
          setN(Math.round(target * (1 - (1 - p) ** 3)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  if (!m || n === null) return <span ref={ref} className={className}>{value}</span>;
  const shown = grouped ? n.toLocaleString("en-IN") : String(n);
  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}>
      {m[1]}
      {shown}
      {m[3]}
    </span>
  );
}
