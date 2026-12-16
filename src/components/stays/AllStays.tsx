"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { StaysMap } from "./StaysMap";
import { StayPrice, StaySpecs, specIcons, viewBtn } from "./StaySpecs";

export type StayCardData = {
  slug: string;
  name: string;
  type: string;
  area: string;
  sleeps: number;
  bedrooms: number;
  baths: number;
  price: number;
  /** Several rates: the price reads "From ₹…". */
  from: boolean;
  lat: number;
  lng: number;
  /** First photo that exists (for the map popup), or null. */
  cover: string | null;
  slides: ReactNode[];
};

const FILTERS = [
  { label: "All", types: null },
  { label: "Villas", types: ["Villa"] },
  { label: "Farmstays", types: ["Farmstay"] },
  { label: "Cottages & apartments", types: ["Cottage", "Apartment"] },
] as const;

export const formatPrice = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** List + filters + map for the All stays page. */
export function AllStays({
  items,
  head,
  landmark,
}: {
  items: StayCardData[];
  head: ReactNode;
  landmark: { lat: number; lng: number };
}) {
  const [filter, setFilter] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [mapOpen, setMapOpen] = useState(false);

  const visible = useMemo(() => {
    const types = FILTERS[filter].types as readonly string[] | null;
    return items.map((s) => !types || types.includes(s.type));
  }, [filter, items]);

  // Arriving from a link like /stays/#rosewood-villa: highlight that stay.
  useEffect(() => {
    const i = items.findIndex((s) => `#${s.slug}` === window.location.hash);
    if (i < 0) return;
    // Deferred so the effect does not set state synchronously.
    const t = setTimeout(() => setActive(i), 0);
    return () => clearTimeout(t);
  }, [items]);

  return (
    <main className="grid grid-cols-1 desk:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <section className="px-5 pt-[100px] pb-16 sm:px-8 desk:pt-[130px] desk:pr-12 desk:pb-20 desk:pl-[max(32px,calc((100vw-1440px)/2+32px))]">
        {head}

        <div className="fade mt-8 mb-9 flex flex-wrap items-center gap-2.5 border-b border-gd-tint pb-6">
          {FILTERS.map((f, i) => (
            <button
              key={f.label}
              type="button"
              aria-pressed={filter === i}
              onClick={() => setFilter(i)}
              className={`min-h-10 rounded-full border px-[18px] text-[11px] tracking-[.2em] uppercase font-normal transition-colors duration-300 ${
                filter === i
                  ? "border-gd-espresso bg-gd-espresso text-gd-bg"
                  : "border-gd-tint text-gd-muted hover:border-gd-espresso hover:text-gd-espresso"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {items.map((s, i) => (
            <StayCard
              key={s.slug}
              stay={s}
              index={i}
              hidden={!visible[i]}
              highlighted={active === i}
              onHover={(on) => setActive(on ? i : null)}
            />
          ))}
        </div>
      </section>

      <aside
        aria-label="Map of stays"
        className={`fixed inset-x-0 top-[68px] bottom-0 z-[45] bg-gd-sand transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] desk:sticky desk:top-20 desk:z-[1] desk:h-[calc(100vh-80px)] desk:translate-y-0 ${
          mapOpen ? "translate-y-0" : "translate-y-[105%]"
        }`}
      >
        <StaysMap
          stays={items}
          visible={visible}
          active={active}
          onHover={(i, on) => setActive(on ? i : null)}
          onPick={() => setMapOpen(false)}
          landmark={landmark}
          resizeKey={mapOpen}
        />
      </aside>

      <button
        type="button"
        onClick={() => setMapOpen((o) => !o)}
        className="fixed bottom-[22px] left-1/2 z-[55] flex min-h-12 -translate-x-1/2 items-center rounded-full gap-2.5 bg-gd-espresso px-6 text-[11px] tracking-[.24em] uppercase font-normal text-gd-bg shadow-[0_10px_30px_rgba(0,0,0,.25)] desk:hidden"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />
        </svg>
        {mapOpen ? "Show list" : "Show map"}
      </button>
    </main>
  );
}

function StayCard({
  stay,
  index,
  hidden,
  highlighted,
  onHover,
}: {
  stay: StayCardData;
  index: number;
  hidden: boolean;
  highlighted: boolean;
  onHover: (on: boolean) => void;
}) {
  const [slide, setSlide] = useState(0);
  const n = stay.slides.length;

  // Photos change on their own every few seconds; each card starts a little later
  // than the one before so they do not all switch at once. Off for reduced motion.
  useEffect(() => {
    if (n < 2 || hidden || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      setSlide((k) => (k + 1) % n);
      timer = setInterval(() => setSlide((k) => (k + 1) % n), 3500);
    }, 2000 + index * 700);
    return () => {
      clearTimeout(start);
      if (timer) clearInterval(timer);
    };
  }, [n, hidden, index]);

  const enter = () => onHover(true);
  const leave = () => onHover(false);

  return (
    // The fade-in sits on a wrapper whose class never changes: the fade controller adds
    // its "in" class to the element directly, and a re-render of a changing className
    // (hover highlight, filters) would drop it and the card would fade away.
    <div
      className="fade"
      style={{ transitionDelay: `${(index % 4) * 110}ms`, display: hidden ? "none" : undefined }}
    >
    <article
      id={stay.slug}
      onMouseEnter={enter}
      onMouseLeave={leave}
      className={`group relative flex h-full scroll-mt-28 animate-[cardIn_.8s_cubic-bezier(.22,1,.36,1)_both] flex-col gap-4 rounded-[14px] bg-gd-sand p-3 transition-shadow duration-500 hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,.35)] ${highlighted ? "shadow-[0_18px_40px_-22px_rgba(0,0,0,.35)]" : ""}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-gd-tint">
        <div
          className={`absolute inset-0 transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105 ${
            highlighted ? "scale-105" : ""
          }`}
        >
          {stay.slides.map((node, k) => (
            <div
              key={k}
              className={`absolute inset-0 transition-opacity duration-[800ms] ${k === slide ? "opacity-100" : "opacity-0"}`}
            >
              {node}
            </div>
          ))}
        </div>
        <span className="absolute top-3.5 left-3.5 z-[2] rounded-[6px] bg-gd-bg px-2.5 py-1.5 text-[10px] leading-[1.2] tracking-[.22em] uppercase font-normal text-gd-espresso">
          {stay.type}
        </span>
        {n > 1 && (
          <div className="absolute bottom-3.5 left-1/2 z-[2] flex -translate-x-1/2 gap-1.5" aria-hidden="true">
            {stay.slides.map((_, k) => (
              <i
                key={k}
                className={`block h-1.5 rounded-[3px] transition-[width,background-color] duration-400 ${
                  k === slide ? "w-[18px] bg-gd-bg" : "w-1.5 bg-gd-bg/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-2 pb-2">
        <div className="flex flex-col gap-1">
          <span className="flex items-center gap-1.5 text-[11px] tracking-[.22em] uppercase text-gd-muted">
            {specIcons.pin}
            {stay.area} · Amritsar
          </span>
          <h2 className="text-[22px]">
            {/* Stretched link: the whole card opens the stay page. */}
            <a href={`${stay.slug}/`} className="text-inherit after:absolute after:inset-0 after:z-[3] hover:text-inherit">
              {stay.name}
            </a>
          </h2>
        </div>
        <StaySpecs sleeps={stay.sleeps} bedrooms={stay.bedrooms} baths={stay.baths} />
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-gd-tint pt-4">
          <StayPrice price={stay.price} from={stay.from} />
          <span className={viewBtn}>View details</span>
        </div>
      </div>
    </article>
    </div>
  );
}
