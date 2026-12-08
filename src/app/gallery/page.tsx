import path from "node:path";
import type { Metadata } from "next";
import sharp from "sharp";
import { FadeController } from "@/components/FadeController";
import { GalleryGrid, type GalleryItem } from "@/components/gallery/GalleryGrid";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CtaBand } from "@/components/sections/CtaBand";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { hasPublicFile } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Typography";
import { galleryCategories, galleryPhotos } from "@/content/pages";
import { stays } from "@/content/site";
import { withBasePath } from "@/lib/basePath";
import { heroDelay } from "@/lib/stagger";

export const metadata: Metadata = {
  title: "Gallery · The Gardenias, Amritsar",
  description: "Mornings in the garden, long lunches, lamp-lit evenings. A look inside every Gardenias home.",
};

/** Photos that exist in /public, with their pixel size (read at build time) for the masonry. */
async function loadItems(): Promise<GalleryItem[]> {
  const present = galleryPhotos.filter((p) => hasPublicFile(p.src));
  return Promise.all(
    present.map(async (p) => {
      const meta = await sharp(path.join(process.cwd(), "public", p.src)).metadata();
      const stay = stays.find((s) => s.slug === p.stay);
      return {
        src: withBasePath(p.src),
        alt: p.alt,
        cat: p.cat,
        stay: stay?.slug ?? null,
        stayName: stay?.name ?? null,
        w: meta.width ?? 4,
        h: meta.height ?? 3,
      };
    }),
  );
}

export default async function GalleryPage() {
  const items = await loadItems();
  const categories = galleryCategories.filter((c) => items.some((it) => it.cat === c));
  // Two drifting strips above the grid, each holding two copies for a seamless loop.
  const rows = [items.filter((_, i) => i % 2 === 0), items.filter((_, i) => i % 2 === 1)];

  return (
    <>
      <Navbar solid />
      <main>
        <div className="wrap flex flex-col gap-4 pt-[130px] pb-12 desk:pt-[170px] desk:pb-16">
          <div className="fade" style={heroDelay(0)}>
            <Eyebrow>Gallery</Eyebrow>
          </div>
          <h1 className="fade text-[clamp(32px,4.6vw,52px)] leading-none" style={heroDelay(1)}>
            Life at The Gardenias
          </h1>
          <p className="fade max-w-[46ch] text-[16px] text-gd-muted" style={heroDelay(2)}>
            Mornings in the garden, long lunches, lamp-lit evenings. A look inside all five homes.
          </p>
        </div>

        <div className="mq fade flex flex-col gap-3 overflow-hidden pb-[72px]" aria-hidden="true">
          {rows.map((row, r) => (
            <div key={r} className={`mq-track flex w-max gap-3 ${r === 1 ? "rev" : ""}`}>
              {[...row, ...row].map((it, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={`${it.src}-${i}`}
                  src={it.src}
                  alt=""
                  loading="lazy"
                  className="h-[220px] flex-none object-cover sm:h-[280px] desk:h-[320px]"
                  style={{ aspectRatio: `${it.w} / ${it.h}` }}
                />
              ))}
            </div>
          ))}
        </div>

        <GalleryGrid items={items} categories={categories} stays={stays.map((s) => ({ slug: s.slug, name: s.name }))} />

        <CtaBand title="Seen enough? Come and see it for yourself." />
      </main>
      <Footer />
      <WhatsAppFloat />
      <FadeController />
      <ScrollProgress />
    </>
  );
}
