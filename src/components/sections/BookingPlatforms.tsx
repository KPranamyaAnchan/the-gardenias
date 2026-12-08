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
  return (
    <section className={`py-[42px] desk:py-15 ${className}`}>
      <div className="wrap flex flex-col items-center gap-8 text-center">
        <Eyebrow fade>{title}</Eyebrow>
        <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 desk:gap-x-16">
          {platforms.map((p, i) => {
            const content = hasLogo(p.logo) ? (
              // Plain <img>: logos are small static files, often SVG.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={withBasePath(p.logo)} alt={p.name} className="h-8 w-auto max-w-[150px] object-contain" />
            ) : (
              p.name
            );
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
