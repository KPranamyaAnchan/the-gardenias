import type { ReactNode } from "react";
import { stayHref, stays } from "@/content/site";
import { StayCarousel } from "@/components/stay/StayCarousel";
import { Section, sectionTitle } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Typography";
import { withBasePath } from "@/lib/basePath";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Stays whose card leaves out the area (the client asked for Magnolia's to go). */
const hideArea = new Set(["magnolia-farmstay"]);

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="size-[15px] fill-none stroke-current [stroke-width:1.4]" aria-hidden="true">
    {d}
  </svg>
);
const guestsIcon = icon(<path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6" />);
const bedIcon = icon(<path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M7 11.5a1.5 1.5 0 1 0 0-.01" />);
const pinIcon = icon(<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />);

/**
 * Our stays, in the same centre-focus carousel as the photos on each stay's
 * page: the current home large in the middle (click it to open its page),
 * its details under the arrows.
 */
export function Stays() {
  return (
    <Section id="stays" className="scroll-mt-16 overflow-hidden bg-gd-sand">
      <div className="wrap">
        <div className="mb-4 flex flex-col items-center gap-3.5 text-center desk:mb-6">
          <Eyebrow fade>Our stays</Eyebrow>
          <h2 className={`fade ${sectionTitle}`}>Choose your stay</h2>
          <p className="fade max-w-[48ch] text-[16px] text-gd-muted">
            Five private homes across Amritsar, each with its own garden, its own character and its own flower.
          </p>
        </div>

        <StayCarousel
          label="Our stays"
          photos={stays.map((s) => ({ src: withBasePath(s.image.src), alt: s.image.alt, cap: s.name }))}
          links={stays.map((s) => withBasePath(stayHref(s.slug)))}
          captions={stays.map((s) => (
            <span key={s.slug} className="flex flex-col gap-1">
              <span className="text-[10px] tracking-[.24em] uppercase text-white/80 sm:text-[11px]">{s.type}</span>
              <span className="font-display text-[22px] leading-tight text-white sm:text-[28px]">{s.name}</span>
            </span>
          ))}
          panels={stays.map((s) => (
            <div key={s.slug} className="flex flex-col items-center gap-4">
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-gd-muted">
                <li className="flex items-center gap-1.5">
                  {guestsIcon}
                  {s.sleeps} guests
                </li>
                <li className="flex items-center gap-1.5">
                  {bedIcon}
                  {s.bedrooms} {s.bedrooms === 1 ? "bedroom" : "bedrooms"}
                </li>
                {!hideArea.has(s.slug) && (
                  <li className="flex items-center gap-1.5">
                    {pinIcon}
                    {s.area}
                  </li>
                )}
              </ul>
              <p className="text-[15px] text-gd-muted">{s.description}</p>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-1">
                <span className="font-display text-[20px] text-gd-espresso">
                  {fmt(s.price)}
                  <small className="font-body text-[12px] text-gd-muted"> / night</small>
                </span>
                <a
                  href={withBasePath(stayHref(s.slug))}
                  className="inline-flex min-h-11 items-center rounded-[8px] bg-gd-espresso px-5 text-[11px] tracking-[.2em] uppercase text-gd-bg transition-colors duration-300 hover:bg-gd-text hover:text-gd-bg"
                >
                  View {s.name}
                </a>
              </div>
            </div>
          ))}
        />
      </div>
    </Section>
  );
}
