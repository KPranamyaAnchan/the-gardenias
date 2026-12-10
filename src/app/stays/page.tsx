import type { Metadata } from "next";
import { FadeController } from "@/components/FadeController";
import { ScrollProgress } from "@/components/ScrollProgress";
import { AllStays, type StayCardData } from "@/components/stays/AllStays";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { Photo, hasPublicFile } from "@/components/ui/Photo";
import { CountUp } from "@/components/ui/CountUp";
import { Eyebrow } from "@/components/ui/Typography";
import { CtaBand } from "@/components/sections/CtaBand";
import { goldenTemple, stays } from "@/content/site";
import { withBasePath } from "@/lib/basePath";

export const metadata: Metadata = {
  title: "All stays · The Gardenias, Amritsar",
  description: "Private homes across Amritsar, each with its own garden. Find every Gardenias stay on the map.",
};

/** How many homes of each kind, for the figures beside the heading. */
const kinds = [
  { label: "Villas", types: ["Villa"] },
  { label: "Farmstay", types: ["Farmstay"] },
  { label: "Cottage & apartment", types: ["Cottage", "Apartment"] },
].map((k) => ({ label: k.label, value: String(stays.filter((s) => k.types.includes(s.type)).length) }));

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
            <dl className="fade flex gap-6 sm:gap-8">
              {kinds.map((k) => (
                <div key={k.label} className="flex flex-col items-start gap-1 sm:items-center sm:text-center">
                  <dd className="font-display text-[clamp(30px,3vw,40px)] leading-none text-gd-caramel">
                    <CountUp value={k.value} />
                  </dd>
                  <dt className="order-2 max-w-[11ch] text-[11px] leading-[1.35] tracking-[.18em] uppercase text-gd-muted">{k.label}</dt>
                </div>
              ))}
            </dl>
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
