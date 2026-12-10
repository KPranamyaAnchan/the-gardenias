import type { ReactNode } from "react";
import { whyItems } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { Photo } from "@/components/ui/Photo";
import { Section, sectionTitle } from "@/components/ui/Section";
import { gridDelay } from "@/lib/stagger";

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="size-[22px] fill-none stroke-current [stroke-width:1.3]" aria-hidden="true">
    {d}
  </svg>
);

/** One icon per card, in whyItems order. */
const icons = [
  icon(<path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5M10 20v-5h4v5" />),
  icon(<path d="M12 21v-8M12 13c0-4 3-7 7-7 0 4-3 7-7 7zM12 16c0-3-2.5-5.5-6-5.5 0 3 2.5 5.5 6 5.5z" />),
  icon(<path d="M12 3v2M8.5 10a3.5 3.5 0 0 1 7 0M7 10h10v3H7zM5 13h14v7H5zM10 20v-4h4v4M3 20h18" />),
  icon(<path d="M4 10h13v3a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-3zM17 11h1.5a2 2 0 0 1 0 4H17M8 3c0 1.5 1 1.5 1 3M12 3c0 1.5 1 1.5 1 3" />),
];

/** Why stay with us: a dark band of photo cards, each with an icon badge. */
export function WhyStay() {
  return (
    <Section className="bg-gd-espresso text-gd-bg">
      <div className="wrap">
        <div className="mb-10 flex flex-col items-center gap-3.5 text-center desk:mb-14">
          <Eyebrow tone="tint" fade>
            Why stay with us
          </Eyebrow>
          <h2 className={`fade text-gd-bg ${sectionTitle}`}>Small, private, looked after</h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 desk:grid-cols-4 desk:gap-5">
          {whyItems.map((it, i) => (
            <div key={it.title} className="fade group flex flex-col overflow-hidden rounded-[14px] bg-gd-bg text-gd-text" style={gridDelay(i)}>
              <div className="relative">
                <Photo src={it.image.src} alt={it.image.alt} sizes="(min-width: 1000px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[16/10] overflow-hidden bg-gd-tint desk:aspect-[4/3]" />
                <span className="absolute bottom-0 left-1/2 z-[2] grid size-14 -translate-x-1/2 translate-y-1/2 place-items-center rounded-full border border-gd-tint bg-gd-bg text-gd-caramel transition-transform duration-500 group-hover:-translate-y-[40%]">
                  {icons[i % icons.length]}
                </span>
              </div>
              <div className="flex flex-1 flex-col items-center gap-2 px-5 pt-11 pb-7 text-center">
                <h3 className="text-[clamp(20px,1.8vw,22px)]">{it.title}</h3>
                <p className="max-w-[36ch] text-[15px] text-gd-muted">{it.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
