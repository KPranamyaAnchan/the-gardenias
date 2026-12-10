import { reviews, stays } from "@/content/site";
import { CountUp } from "@/components/ui/CountUp";
import { Section, sectionTitle } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Typography";
import { gridDelay } from "@/lib/stagger";

/** Homes whose amenities include a swimming pool (not the pool table). */
const pools = stays.filter((s) => (s.highlights ?? []).some((h) => /pool(?! table)/i.test(h))).length;

/** Figures above the quotes, all counted from the site's own stay details. */
const figures = [
  { value: String(stays.length), label: "Private homes" },
  { value: String(pools), label: "Private pools" },
  { value: "10 min", label: "To the Golden Temple" },
];

/** Guest notes: three figures, then the quotes drifting past as cards (pauses on hover). */
export function Reviews() {
  return (
    <Section className="overflow-hidden">
      <div className="wrap">
        <div className="mb-10 flex flex-col items-center gap-3.5 text-center">
          <Eyebrow fade>Guest notes</Eyebrow>
          <h2 className={`fade ${sectionTitle}`}>Kind words</h2>
          <p className="fade max-w-[46ch] text-[16px] text-gd-muted">What our guests remember about their stay.</p>
        </div>
        <dl className="mx-auto mb-12 grid max-w-[880px] grid-cols-3 gap-4 text-center desk:mb-14">
          {figures.map((f, i) => (
            <div key={f.label} className="fade flex flex-col gap-2" style={gridDelay(i)}>
              <dt className="order-2 text-[11px] leading-[1.4] tracking-[.22em] uppercase text-gd-muted sm:text-[12px]">{f.label}</dt>
              <dd className="order-1 font-display text-[clamp(30px,4vw,46px)] leading-none text-gd-caramel">
                <CountUp value={f.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mq fade">
        <div className="mq-track flex w-max gap-5 px-2.5">
          {[...reviews, ...reviews].map((r, i) => (
            <figure
              key={`${r.name}-${i}`}
              aria-hidden={i >= reviews.length}
              className="flex w-[300px] flex-none flex-col gap-5 rounded-[14px] bg-gd-sand px-7 py-8 sm:w-[380px]"
            >
              <span aria-hidden="true" className="h-[.4em] font-display text-[64px] leading-[.6] text-gd-caramel">
                “
              </span>
              <blockquote className="flex-1 text-[15px] leading-[1.65] text-gd-text">{r.quote}</blockquote>
              <figcaption className="flex flex-col gap-1 border-t border-gd-tint pt-4">
                <span className="flex gap-0.5 pb-1 text-gd-caramel" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }, (_, s) => (
                    <svg key={s} viewBox="0 0 24 24" className="size-[15px] fill-current" aria-hidden="true">
                      <path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z" />
                    </svg>
                  ))}
                </span>
                <span className="font-display text-[18px] text-gd-espresso">{r.name}</span>
                <span className="text-[11px] tracking-[.22em] uppercase text-gd-muted">{r.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Section>
  );
}
