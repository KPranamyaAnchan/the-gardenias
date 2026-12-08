"use client";

import { useMemo, useState } from "react";
import { fieldSelect } from "@/components/ui/Field";
import { Lightbox } from "@/components/ui/Lightbox";

export type GalleryItem = {
  src: string;
  alt: string;
  cat: string;
  stay: string | null;
  stayName: string | null;
  w: number;
  h: number;
};

/** Category tabs + stay filter, a masonry of photos, and the full-screen viewer. */
export function GalleryGrid({
  items,
  categories,
  stays,
}: {
  items: GalleryItem[];
  categories: string[];
  stays: { slug: string; name: string }[];
}) {
  const [cat, setCat] = useState("all");
  const [stay, setStay] = useState("all");
  const [open, setOpen] = useState<number | null>(null);

  const shown = useMemo(
    () => items.filter((it) => (cat === "all" || it.cat === cat) && (stay === "all" || it.stay === stay)),
    [items, cat, stay],
  );
  const caption = (it: GalleryItem) => (it.stayName ? `${it.stayName} · ${it.cat}` : it.cat);

  return (
    <>
      <div className="sticky top-[68px] z-20 border-b border-gd-tint bg-gd-bg desk:top-20">
        <div className="wrap flex items-center gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {["all", ...categories].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`relative min-h-10 flex-none px-4 text-[12px] tracking-[.22em] uppercase font-normal transition-colors after:absolute after:inset-x-4 after:bottom-1.5 after:h-px after:bg-gd-espresso after:transition-transform after:duration-500 hover:text-gd-espresso ${
                cat === c ? "text-gd-espresso after:scale-x-100" : "text-gd-muted after:scale-x-0"
              }`}
            >
              {c === "all" ? "All" : c}
            </button>
          ))}
          <select
            aria-label="Filter by stay"
            value={stay}
            onChange={(e) => setStay(e.target.value)}
            className={`${fieldSelect} ml-auto !min-h-10 !w-auto flex-none text-[12px] tracking-[.2em] uppercase text-gd-muted`}
          >
            <option value="all">All stays</option>
            {stays.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <section className="wrap pb-20">
        <p className="pt-6 text-[12px] tracking-[.22em] uppercase text-gd-muted">
          {shown.length} {shown.length === 1 ? "photo" : "photos"}
        </p>
        {shown.length === 0 ? (
          <p className="py-16 text-center text-gd-muted">No photos here yet.</p>
        ) : (
          <div key={`${cat}-${stay}`} className="columns-2 gap-2.5 pt-8 desk:columns-3 desk:gap-3.5">
            {shown.map((it, i) => (
              <button
                key={it.src}
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${it.alt}`}
                className="group relative mb-2.5 block w-full animate-[cardIn_.8s_cubic-bezier(.22,1,.36,1)_both] cursor-zoom-in overflow-hidden break-inside-avoid bg-gd-sand desk:mb-3.5"
                style={{ aspectRatio: `${it.w} / ${it.h}`, animationDelay: `${(i % 6) * 70}ms` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={it.src}
                  alt={it.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-2.5 bg-[linear-gradient(to_top,rgba(0,0,0,.6),rgba(0,0,0,0))] px-4 pt-12 pb-3.5 text-left text-white opacity-0 transition-[opacity,translate] duration-500 group-hover:opacity-100 max-desk:opacity-100 desk:translate-y-2 desk:group-hover:translate-y-0">
                  <b className="font-display text-[clamp(16px,1.8vw,20px)] font-normal">{it.stayName ?? "The Gardenias"}</b>
                  <span className="text-[10px] tracking-[.22em] uppercase text-white/80">{it.cat}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </section>

      <Lightbox
        photos={shown.map((it) => ({ src: it.src, alt: it.alt, cap: caption(it) }))}
        index={open}
        onIndex={setOpen}
        onClose={() => setOpen(null)}
      />
    </>
  );
}
