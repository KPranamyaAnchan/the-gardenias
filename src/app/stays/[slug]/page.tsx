import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FadeController } from "@/components/FadeController";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BookingPlatforms } from "@/components/sections/BookingPlatforms";
import { CtaBand } from "@/components/sections/CtaBand";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { BookingCard } from "@/components/stay/BookingCard";
import { StayMosaic } from "@/components/stay/StayMosaic";
import { Accordion } from "@/components/ui/Accordion";
import { PageHero } from "@/components/ui/PageHero";
import { Photo, hasPublicFile } from "@/components/ui/Photo";
import { PinsMap } from "@/components/ui/PinsMap";
import { Section, SectionHead, sectionTitle } from "@/components/ui/Section";
import { Eyebrow, Hairline } from "@/components/ui/Typography";
import { defaultAmenities, landmarks, stayPolicies } from "@/content/pages";
import { allStaysHref, bookingPlatforms, contact, goldenTemple, reviews, stayHref, stays } from "@/content/site";
import { withBasePath } from "@/lib/basePath";
import { stayPin } from "@/lib/mapPins";
import { gridDelay, heroDelay } from "@/lib/stagger";

export const dynamicParams = false;

export function generateStaticParams() {
  return stays.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = stays.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: `${s.name} · ${s.type} in Amritsar · The Gardenias`, description: s.tagline };
}

const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Straight-line distance in km between two map points. */
function km(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const r = Math.PI / 180;
  const x = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lng - a.lng) * r) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(x));
}

const arrowLink = "group inline-flex items-center gap-3 text-[12px] tracking-[.22em] uppercase text-gd-espresso";
const arrow = (
  <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current transition-transform duration-300 [stroke-width:1.2] group-hover:translate-x-1.5" aria-hidden="true">
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export default async function StayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const stay = stays.find((s) => s.slug === slug);
  if (!stay) notFound();

  const photos = [...new Set([...stay.photos, stay.image.src])]
    .filter((p) => hasPublicFile(p))
    .map((p, i) => ({ src: withBasePath(p), alt: p === stay.image.src ? stay.image.alt : `${stay.name}, photo ${i + 1}`, cap: stay.name }));
  const heroSrc = photos.length ? stay.photos.find((p) => hasPublicFile(p))! : stay.image.src;
  const amenities = stay.highlights ?? defaultAmenities;
  const features = (stay.features ?? []).filter((f) => hasPublicFile(f.image)).slice(0, 3);
  // The lead line already shows the tagline; skip it if the description opens with it.
  const body = stay.description.startsWith(stay.tagline) ? stay.description.slice(stay.tagline.length).trim() : stay.description;
  const review = reviews.find((r) => r.place.toLowerCase().startsWith(stay.name.split(" ")[0].toLowerCase()));
  // This stay's own listings, with each platform's logo.
  const listings = (stay.listings ?? []).flatMap((l) => {
    const p = bookingPlatforms.find((b) => b.name === l.platform);
    return p ? [{ name: p.name, logo: p.logo, url: l.url }] : [];
  });
  const others = stays.filter((s) => s.slug !== stay.slug).slice(0, 3);
  const stats = [
    { label: "Sleeps", value: `${stay.sleeps} guests` },
    { label: "Bedrooms", value: String(stay.bedrooms) },
    { label: "Bathrooms", value: String(stay.baths) },
    { label: "From / night", value: fmt(stay.price) },
  ];

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          image={{ src: heroSrc, alt: heroSrc === stay.image.src ? stay.image.alt : stay.name }}
          top={
            <div className="flex flex-wrap gap-2.5 text-[12px] tracking-[.24em] uppercase text-gd-sand">
              <a href={withBasePath(allStaysHref)} className="text-gd-sand hover:text-gd-bg">
                Stays
              </a>
              <span>/</span>
              <span>
                {stay.type} · {stay.area}
              </span>
            </div>
          }
          title={stay.name}
        >
          <p className="fade max-w-[44ch] text-[16px] text-gd-sand" style={heroDelay(2)}>
            {stay.tagline}
          </p>
          <div className="fade mt-4 grid grid-cols-2 border-t border-white/30 sm:grid-cols-4" style={heroDelay(3)}>
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-0.5 py-4">
                <span className="text-[11px] tracking-[.26em] uppercase text-gd-tint">{s.label}</span>
                <b className="font-display text-[clamp(20px,2.2vw,24px)] leading-[1.1] font-normal text-gd-bg">{s.value}</b>
              </div>
            ))}
          </div>
        </PageHero>

        {/* Overview + enquiry */}
        <Section>
          <div className="wrap grid gap-14 desk:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] desk:items-start desk:gap-24">
            <div className="flex flex-col gap-6">
              <Eyebrow fade>The {stay.type.toLowerCase()}</Eyebrow>
              <p className="fade font-display text-[clamp(20px,2.4vw,28px)] leading-[1.25] text-gd-espresso">{stay.tagline}</p>
              <p className="fade max-w-[60ch] text-[16px] text-gd-muted">{body}</p>
              <Hairline className="fade" />
            </div>
            <BookingCard
              stayName={stay.name}
              price={stay.price}
              maxGuests={Math.max(stay.sleeps, 2)}
              whatsappNumber={contact.whatsappNumber}
              phoneHref={contact.phoneHref}
            />
          </div>
        </Section>

        {/* Photos */}
        {photos.length > 0 && (
          <Section className="!pt-0">
            <div className="wrap">
              <StayMosaic photos={photos} />
            </div>
          </Section>
        )}

        {/* What's included */}
        <Section className="bg-gd-sand">
          <div className="wrap">
            <div className="mb-10 flex flex-col gap-5 desk:mb-14 desk:flex-row desk:items-end desk:justify-between desk:gap-24">
              <div className="flex flex-col gap-3">
                <Eyebrow fade>What’s included</Eyebrow>
                <h2 className={`fade ${sectionTitle}`}>Everything, looked after</h2>
              </div>
              <p className="fade max-w-[44ch] text-[16px] text-gd-muted">
                Thoughtful comforts in every corner of the {stay.type.toLowerCase()}, and someone always a call away.
              </p>
            </div>
            {features.length > 0 && (
              <div className={`mb-12 grid grid-cols-1 gap-x-5 gap-y-8 desk:mb-16 ${features.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                {features.map((f, i) => (
                  <figure key={f.image} className="fade flex flex-col gap-4" style={gridDelay(i)}>
                    <Photo
                      src={f.image}
                      alt={f.title}
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className={features.length >= 3 ? "aspect-[4/3] sm:aspect-[4/5]" : "aspect-[4/3]"}
                    />
                    <figcaption className="flex items-baseline gap-4 border-b border-gd-tint pb-4">
                      <span className="text-[11px] tracking-[.24em] text-gd-caramel">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[clamp(18px,1.8vw,21px)] leading-[1.2] text-gd-espresso">{f.title}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
            <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 desk:grid-cols-4">
              {amenities.map((a, i) => (
                <li
                  key={a}
                  className="fade flex items-center gap-4 border-b border-gd-tint py-4 text-[16px] before:h-px before:w-[18px] before:flex-none before:bg-gd-caramel"
                  style={gridDelay(i)}
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* Location */}
        <Section>
          <div className="wrap">
            <SectionHead>
              <Eyebrow fade>Location · {stay.area}</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Where you’ll be</h2>
            </SectionHead>
            <div className="grid gap-10 desk:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] desk:items-center desk:gap-18">
              <div className="fade aspect-[4/3] bg-gd-sand">
                <PinsMap pins={[stayPin(stay)]} landmark={goldenTemple} zoom={13} />
              </div>
              <div>
                <ul className="border-t border-gd-tint">
                  {landmarks.map((l, i) => (
                    <li key={l.name} className="fade flex items-baseline justify-between gap-4 border-b border-gd-tint py-5" style={gridDelay(i)}>
                      <span className="font-display text-[19px] text-gd-espresso">{l.name}</span>
                      <em className="text-[13px] tracking-[.14em] uppercase not-italic text-gd-muted">≈ {km(stay, l).toFixed(1)} km</em>
                    </li>
                  ))}
                </ul>
                <p className="fade mt-4 text-[14px] text-gd-muted">Straight-line distances. Ask us for drive times.</p>
              </div>
            </div>
          </div>
        </Section>

        {/* Guest review */}
        {review && (
          <Section className="bg-gd-sand text-center">
            <div className="wrap flex max-w-[900px] flex-col items-center gap-7">
              <span className="fade h-[.4em] font-display text-[80px] leading-[.5] text-gd-caramel" aria-hidden="true">
                “
              </span>
              <blockquote className="fade max-w-[40ch] font-body text-[clamp(17px,1.6vw,19px)] font-light leading-[1.6] text-gd-espresso">
                {review.quote}
              </blockquote>
              <cite className="fade flex flex-col items-center gap-1 not-italic">
                <b className="font-body text-[16px] font-normal text-gd-text">{review.name}</b>
                <span className="text-[12px] tracking-[.24em] uppercase text-gd-muted">{review.place}</span>
              </cite>
            </div>
          </Section>
        )}

        {/* Good to know */}
        <Section>
          <div className="wrap grid gap-10 desk:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] desk:gap-24">
            <SectionHead>
              <Eyebrow fade>Before you arrive</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Good to know</h2>
            </SectionHead>
            <Accordion items={stay.policies ?? stayPolicies} />
          </div>
        </Section>

        {/* Other stays */}
        <Section className="bg-gd-sand">
          <div className="wrap">
            <div className="mb-8 flex flex-col gap-4 desk:flex-row desk:items-end desk:justify-between">
              <div className="flex flex-col gap-3">
                <Eyebrow fade>Also in bloom</Eyebrow>
                <h2 className={`fade ${sectionTitle}`}>Other stays</h2>
              </div>
              <a href={withBasePath(allStaysHref)} className={`fade ${arrowLink}`}>
                All stays on the map
                {arrow}
              </a>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-3">
              {others.map((o, i) => (
                <a key={o.slug} href={withBasePath(stayHref(o.slug))} className="fade group flex flex-col gap-4 text-inherit hover:text-inherit" style={gridDelay(i)}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-gd-bg">
                    <Photo src={o.image.src} alt={o.image.alt} sizes="(min-width: 640px) 33vw, 100vw" className="absolute inset-0" />
                    <span className="absolute top-3.5 left-3.5 z-[2] bg-gd-bg px-2.5 py-1.5 text-[10px] leading-[1.2] tracking-[.22em] uppercase text-gd-espresso">
                      {o.type}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <h3 className="text-[20px]">{o.name}</h3>
                      <span className="font-display text-[16px] text-gd-text">
                        {fmt(o.price)}
                        <small className="font-body text-[11px] text-gd-muted"> / night</small>
                      </span>
                    </div>
                    <div className="text-[11px] tracking-[.22em] uppercase text-gd-muted">{o.area} · Amritsar</div>
                    <span className="relative mt-2.5 block h-px bg-gd-tint">
                      <span className="absolute inset-0 origin-left scale-x-0 bg-gd-espresso transition-transform duration-700 group-hover:scale-x-100" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Section>

        {listings.length > 0 && <BookingPlatforms title={`Book ${stay.name} on`} platforms={listings} />}

        <CtaBand />
      </main>
      <Footer />
      <WhatsAppFloat />
      <FadeController />
      <ScrollProgress />
    </>
  );
}
