import type { Metadata } from "next";
import { FadeController } from "@/components/FadeController";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AllStays, type StayCardData } from "@/components/stays/AllStays";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { Photo, hasPublicFile } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Typography";
import { CtaBand } from "@/components/sections/CtaBand";
import { goldenTemple, stays } from "@/content/site";
import { withBasePath } from "@/lib/basePath";

export const metadata: Metadata = {
  title: "All stays · The Gardenias, Amritsar",
  description: "Private homes across Amritsar, each with its own garden. Find every Gardenias stay on the map.",
};

export default function StaysPage() {
  const items: StayCardData[] = stays.map((s) => {
    const cover = s.photos.find((p) => hasPublicFile(p));
    return {
      slug: s.slug,
      name: s.name,
      type: s.type,
      area: s.area,
      sleeps: s.sleeps,
      bedrooms: s.bedrooms,
      baths: s.baths,
      price: s.price,
      from: (s.rates?.length ?? 0) > 1,
      lat: s.lat,
      lng: s.lng,
      cover: cover ? withBasePath(cover) : null,
      // Server-rendered photo slots (placeholder when the file is missing).
      slides: s.photos.map((src, i) => (
        <Photo
          key={src}
          src={src}
          alt={`${s.name}, photo ${i + 1}`}
          hoverZoom={false}
          sizes="(min-width: 1000px) 340px, (min-width: 640px) 50vw, 100vw"
          className="absolute inset-0"
        />
      )),
    };
  });

  return (
    <>
      <Navbar solid />
      <AllStays
        items={items}
        landmark={goldenTemple}
        head={
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-3.5">
              <Eyebrow fade>Our stays · Amritsar</Eyebrow>
              <h1 className="fade text-[clamp(32px,4.2vw,50px)] leading-[1.08]">All properties</h1>
              <p className="fade max-w-[46ch] text-[16px] text-gd-muted">
                Five private homes across Amritsar, each with its own garden. Hover a home to find it on
                the map.
              </p>
            </div>
          </div>
        }
      />
      <CtaBand />
      <Footer />
      <WhatsAppFloat />
      <FadeController />
      <ScrollProgress />
    </>
  );
}
