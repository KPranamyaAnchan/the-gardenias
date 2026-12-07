import fs from "node:fs";
import path from "node:path";
import { bookingPlatforms } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { withBasePath } from "@/lib/basePath";
import { gridDelay } from "@/lib/stagger";

const tile =
  "fade flex h-[80px] min-w-[180px] items-center justify-center rounded-[16px] border border-gd-tint bg-gd-bg px-8 font-display text-[24px] text-gd-text";

/** True when the logo file exists in /public at build time. */
function hasLogo(src: string) {
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

/** "Also find us on": the booking platforms that list The Gardenias. */
export function BookingPlatforms() {
  return (
    <section className="bg-gd-sand py-14 desk:py-20">
      <div className="wrap flex flex-col items-center gap-8 text-center">
        <Eyebrow fade>Also find us on</Eyebrow>
        <ul className="flex flex-wrap justify-center gap-4">
          {bookingPlatforms.map((p, i) => {
            const content = hasLogo(p.logo) ? (
              // Plain <img>: logos are small static files, often SVG.
              // eslint-disable-next-line @next/next/no-img-element
              <img src={withBasePath(p.logo)} alt={p.name} className="h-8 w-auto max-w-[140px] object-contain" />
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
                    className={`${tile} transition-colors hover:border-gd-caramel hover:text-gd-text`}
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
