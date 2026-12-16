import type { ReactNode } from "react";

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="size-[16px] flex-none fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true">
    {d}
  </svg>
);
export const specIcons = {
  guests: icon(<path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6" />),
  bed: icon(<path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M7 11.5a1.5 1.5 0 1 0 0-.01" />),
  bath: icon(<path d="M4 12h16v2a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-2zM6 12V6a2 2 0 0 1 3.7-1M7 19l-1 2M17 19l1 2" />),
  pin: icon(<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />),
};

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** Guests, bedrooms and bathrooms in one line of icons. */
export function StaySpecs({
  sleeps,
  bedrooms,
  baths,
  className = "",
}: {
  sleeps: number;
  bedrooms: number;
  baths: number;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-1.5 text-[14px] text-gd-muted ${className}`}>
      <li className="flex items-center gap-1.5">
        {specIcons.guests}
        {plural(sleeps, "guest")}
      </li>
      <li className="flex items-center gap-1.5">
        {specIcons.bed}
        {plural(bedrooms, "bedroom")}
      </li>
      <li className="flex items-center gap-1.5">
        {specIcons.bath}
        {plural(baths, "bathroom")}
      </li>
    </ul>
  );
}

export const fmtPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** True when a stay has several rates, so its price reads "From ₹…". */
export const hasFrom = (s: { rates?: unknown[] }) => (s.rates?.length ?? 0) > 1;

/** "₹12,000 / night" (or "From ₹2,800 / night") in the display face. */
export function StayPrice({ price, from = false, className = "" }: { price: number; from?: boolean; className?: string }) {
  return (
    <span className={`font-display text-[20px] whitespace-nowrap text-gd-espresso ${className}`}>
      {from && <small className="font-body text-[12px] text-gd-muted">From </small>}
      {fmtPrice(price)}
      <small className="font-body text-[12px] text-gd-muted"> / night</small>
    </span>
  );
}

/** Small dark "View details" pill used on stay cards. */
export const viewBtn =
  "inline-flex min-h-10 items-center rounded-[8px] bg-gd-espresso px-4 text-[11px] tracking-[.18em] uppercase whitespace-nowrap text-gd-bg transition-[transform,box-shadow] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_8px_20px_rgba(0,0,0,.15)]";
