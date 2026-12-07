import { bookingPlatforms } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { gridDelay } from "@/lib/stagger";

const tile =
  "fade flex min-h-[72px] min-w-[200px] items-center justify-center rounded-[16px] border border-gd-tint bg-gd-bg px-8 font-display text-[24px] text-gd-text";

/** "Also find us on": the booking platforms that list The Gardenias. */
export function BookingPlatforms() {
  return (
    <section className="bg-gd-sand py-14 desk:py-20">
      <div className="wrap flex flex-col items-center gap-8 text-center">
        <Eyebrow fade>Also find us on</Eyebrow>
        <ul className="flex flex-wrap justify-center gap-4">
          {bookingPlatforms.map((p, i) => (
            <li key={p.name}>
              {p.url ? (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${tile} transition-colors hover:border-gd-caramel hover:text-gd-text`}
                  style={gridDelay(i)}
                >
                  {p.name}
                </a>
              ) : (
                <span className={tile} style={gridDelay(i)}>
                  {p.name}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
