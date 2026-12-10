import fs from "node:fs";
import path from "node:path";
import { bookingPlatforms } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { withBasePath } from "@/lib/basePath";
import { gridDelay } from "@/lib/stagger";

const tile =
  "fade flex h-12 items-center justify-center font-display text-[24px] text-gd-text";

/** True when the logo file exists in /public at build time. */
function hasLogo(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

/**
 * Row of booking-platform logos, each linking to its listing.
 * Homepage: every platform ("Also find us on"). Stay pages pass that stay's own listings.
 */
export function BookingPlatforms({
  title = "Also find us on",
  platforms = bookingPlatforms,
  className = "",
}: {
  title?: string;
  platforms?: { name: string; logo: string; url?: string }[];
  className?: string;
}) {
  const logo = (p: { name: string; logo: string }) =>
    hasLogo(p.logo) ? (
      // Plain <img>: logos are small static files, often SVG.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={withBasePath(p.logo)} alt={p.name} className="h-8 w-auto max-w-[150px] object-contain" />
    ) : (
      p.name
    );

  // A full row of platforms scrolls past as a marquee; a stay's two or three
  // listings stay as a still row.
  if (platforms.length >= 4) {
    // Three copies make each half wider than the screen; the track moves by one half.
    const loop = [0, 1, 2, 3, 4, 5].flatMap((k) => platforms.map((p) => ({ ...p, key: `${k}-${p.name}`, copy: k > 0 })));
    return (
      <section className={`overflow-hidden py-[42px] desk:py-15 ${className}`}>
        <div className="wrap mb-8 flex justify-center">
          <Eyebrow fade>{title}</Eyebrow>
        </div>
        <div className="mq fade [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]">
          <ul className="mq-track flex w-max items-center [animation-duration:40s]">
            {loop.map((p) => (
              <li key={p.key} aria-hidden={p.copy || undefined} className="px-7 desk:px-10">
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={p.copy ? -1 : undefined}
                    className="flex h-12 items-center justify-center font-display text-[24px] text-gd-text transition-[scale] duration-300 hover:scale-110 focus-visible:scale-110"
                  >
                    {logo(p)}
                  </a>
                ) : (
                  <span className="flex h-12 items-center justify-center font-display text-[24px] text-gd-text">{logo(p)}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-[42px] desk:py-15 ${className}`}>
      <div className="wrap flex flex-col items-center gap-8 text-center">
        <Eyebrow fade>{title}</Eyebrow>
        <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 desk:gap-x-16">
          {platforms.map((p, i) => {
            const content = logo(p);
            return (
              <li key={p.name}>
                {p.url ? (
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${tile} [transition:opacity_.9s_ease,transform_.9s_ease,scale_.35s_ease] hover:scale-110 focus-visible:scale-110`}
                    style={gridDelay(i)}
                  >
                    {content}
                  </a>
                ) : (
                  <span className={tile} style={gridDelay(i)}>
                    {content}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
