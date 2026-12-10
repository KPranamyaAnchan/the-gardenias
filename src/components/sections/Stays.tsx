import type { ReactNode } from "react";
import { stayHref, stays } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { Section, sectionTitle } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Typography";
import { withBasePath } from "@/lib/basePath";
import { gridDelay } from "@/lib/stagger";

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="size-[15px] fill-none stroke-current [stroke-width:1.4]" aria-hidden="true">
    {d}
  </svg>
);
const guestsIcon = icon(<path d="M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14a6.5 6.5 0 0 1 3.5 6" />);
const bedIcon = icon(<path d="M3 18V6M3 14h18v4M21 14v-3a3 3 0 0 0-3-3h-7v6M7 11.5a1.5 1.5 0 1 0 0-.01" />);
const pinIcon = icon(<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />);

/** Our stays: a card per home, with its key details, price and a link to its page. */
export function Stays() {
  return (
    <Section id="stays" className="scroll-mt-16 bg-gd-sand">
      <div className="wrap">
        <div className="mb-10 flex flex-col items-center gap-3.5 text-center desk:mb-14">
          <Eyebrow fade>Our stays</Eyebrow>
          <h2 className={`fade ${sectionTitle}`}>Choose your stay</h2>
          <p className="fade max-w-[48ch] text-[16px] text-gd-muted">
            Five private homes across Amritsar, each with its own garden, its own character and its own flower.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 desk:grid-cols-3">
          {stays.map((s, i) => (
            <a
              key={s.slug}
              href={withBasePath(stayHref(s.slug))}
              className="fade group flex flex-col bg-gd-bg text-inherit transition-[translate,box-shadow] duration-500 hover:-translate-y-1 hover:text-inherit hover:shadow-[0_22px_50px_-24px_rgba(0,0,0,.3)]"
              style={gridDelay(i)}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Photo src={s.image.src} alt={s.image.alt} sizes="(min-width: 1000px) 400px, (min-width: 640px) 50vw, 100vw" className="absolute inset-0" />
                <span className="absolute top-3.5 left-3.5 z-[2] bg-gd-bg px-2.5 py-1.5 text-[10px] leading-[1.2] tracking-[.22em] uppercase text-gd-espresso">
                  {s.type}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-4 px-5 pt-5 pb-6 sm:px-6">
                <h3 className="text-[clamp(22px,2.2vw,26px)] leading-[1.15]">{s.name}</h3>
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-gd-muted">
                  <li className="flex items-center gap-1.5">
                    {guestsIcon}
                    {s.sleeps} guests
                  </li>
                  <li className="flex items-center gap-1.5">
                    {bedIcon}
                    {s.bedrooms} {s.bedrooms === 1 ? "bedroom" : "bedrooms"}
                  </li>
                  <li className="flex items-center gap-1.5">
                    {pinIcon}
                    {s.area}
                  </li>
                </ul>
                <p className="line-clamp-3 text-[15px] text-gd-muted">{s.description}</p>
                <div className="mt-auto flex items-center justify-between gap-4 border-t border-gd-tint pt-4">
                  <span className="font-display text-[19px] text-gd-espresso">
                    {fmt(s.price)}
                    <small className="font-body text-[12px] text-gd-muted"> / night</small>
                  </span>
                  <span className="inline-flex min-h-10 items-center bg-gd-espresso px-4 text-[11px] tracking-[.2em] uppercase text-gd-bg transition-colors duration-300 group-hover:bg-gd-text">
                    View details
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}
