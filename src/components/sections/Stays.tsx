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
  <svg viewBox="0 0 24 24" className="size-[14px] fill-none stroke-current [stroke-width:1.5]" aria-hidden="true">
    {d}
  </svg>
);
const guestsIcon = icon(<path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6" />);
const bedIcon = icon(<path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M7 11.5a1.5 1.5 0 1 0 0-.01" />);
const pinIcon = icon(<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />);

/**
 * Our stays, in the same centre-focus carousel as the photos on each stay's
 * page. Every detail sits on the middle card, so the section fits one screen;
 * click the middle card to open that stay's page.
 */
export function Stays() {
  return (
    <Section id="stays" className="scroll-mt-16 overflow-hidden bg-gd-sand">
      <div className="wrap">
        <div className="mb-2 flex flex-col items-center gap-3 text-center">
          <Eyebrow fade>Our stays</Eyebrow>
          <h2 className={`fade ${sectionTitle}`}>Choose your stay</h2>
          <p className="fade max-w-[56ch] text-[15px] text-gd-muted">
            Five private homes across Amritsar, each with its own garden, its own character and its own flower.
          </p>
        </div>

        <StayCarousel
          label="Our stays"
          size="compact"
          photos={stays.map((s) => ({ src: withBasePath(s.image.src), alt: s.image.alt, cap: s.name }))}
          links={stays.map((s) => withBasePath(stayHref(s.slug)))}
          captions={stays.map((s) => (
            <span key={s.slug} className="flex w-full flex-col gap-2 text-white">
              <span className="text-[10px] tracking-[.24em] uppercase text-white/80">{s.type}</span>
              <span className="font-display text-[22px] leading-tight sm:text-[28px]">{s.name}</span>
              {/* Details: folded away on screens with a pointer until the card is hovered or focused */}
              <span className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)] [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:opacity-100">
              <span className="flex min-h-0 flex-col gap-2 overflow-hidden">
              <span className="flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-white/85 sm:text-[13px]">
                <span className="flex items-center gap-1.5">
                  {guestsIcon}
                  {s.sleeps} guests
                </span>
                <span className="flex items-center gap-1.5">
                  {bedIcon}
                  {s.bedrooms} {s.bedrooms === 1 ? "bedroom" : "bedrooms"}
                </span>
                {!hideArea.has(s.slug) && (
                  <span className="flex items-center gap-1.5">
                    {pinIcon}
                    {s.area}
                  </span>
                )}
              </span>
              <span className="hidden text-[13px] leading-[1.5] text-white/85 sm:line-clamp-2">{s.description}</span>
              <span className="mt-1 flex items-center justify-between gap-4 border-t border-white/25 pt-3">
                <span className="font-display text-[18px] sm:text-[20px]">
                  {(s.rates?.length ?? 0) > 1 && <small className="font-body text-[11px] text-white/75">From </small>}
                  {fmt(s.price)}
                  <small className="font-body text-[11px] text-white/75"> / night</small>
                </span>
                <span className="inline-flex min-h-9 items-center rounded-[8px] bg-white/95 px-4 text-[10px] tracking-[.2em] uppercase text-gd-espresso transition-colors duration-300 group-hover:bg-white sm:text-[11px]">
                  View details
                </span>
              </span>
              </span>
              </span>
            </span>
          ))}
        />
      </div>
    </Section>
  );
}
