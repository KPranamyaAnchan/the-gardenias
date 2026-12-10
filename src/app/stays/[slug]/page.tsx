import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FadeController } from "@/components/FadeController";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BookingPlatforms } from "@/components/sections/BookingPlatforms";
import { CtaBand } from "@/components/sections/CtaBand";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { AmenityShowcase } from "@/components/stay/AmenityShowcase";
import { BookingCard } from "@/components/stay/BookingCard";
import { StayCarousel } from "@/components/stay/StayCarousel";
import { Accordion } from "@/components/ui/Accordion";
import { CountUp } from "@/components/ui/CountUp";
import { PageHero } from "@/components/ui/PageHero";
import { Photo, hasPublicFile } from "@/components/ui/Photo";
import { PinsMap } from "@/components/ui/PinsMap";
import { Section, SectionHead, sectionTitle } from "@/components/ui/Section";
import { Eyebrow, Hairline } from "@/components/ui/Typography";
import { defaultAmenities, landmarks, stayPolicies } from "@/content/pages";
import { stayGalleries } from "@/content/stayPhotos";
import { defaultAmenityNotes, stayStories } from "@/content/stayStories";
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

  const own = (stayGalleries[stay.slug] ?? []).filter((p) => hasPublicFile(p.src));
  const photos = (
    own.length
      ? own
      : [...new Set([...stay.photos, stay.image.src])]
          .filter((p) => hasPublicFile(p))
          .map((p, i) => ({ src: p, alt: p === stay.image.src ? stay.image.alt : `${stay.name}, photo ${i + 1}` }))
  ).map((p) => ({ src: withBasePath(p.src), alt: p.alt, cap: stay.name }));
  const heroSrc = photos.length ? stay.photos.find((p) => hasPublicFile(p))! : stay.image.src;
  const story = stayStories[stay.slug];
  const amenities = stay.highlights ?? defaultAmenities;
  const amenityItems = amenities.map((label, i) => {
    const own = stay.amenityPhotos?.[label];
    const image = own && hasPublicFile(own) ? withBasePath(own) : (photos[i % Math.max(photos.length, 1)]?.src ?? withBasePath(stay.image.src));
    return { label, image, note: story?.notes[label] ?? defaultAmenityNotes[label] };
  });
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
                <b className="font-display text-[clamp(20px,2.2vw,24px)] leading-[1.1] font-normal text-gd-bg">
                  <CountUp value={s.value} />
                </b>
              </div>
            ))}
          </div>
        </PageHero>

        {/* Overview + enquiry */}
        <Section>
          <div className="wrap grid gap-14 desk:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] desk:items-start desk:gap-24">
            <div className="flex flex-col gap-6">
              <Eyebrow fade>About the {stay.type === "Apartment" ? "apartment" : "house"}</Eyebrow>
              {story ? (
                <>
                  <h2 className={`fade ${sectionTitle}`}>{story.title}</h2>
                  {story.paragraphs.map((p, i) => (
                    <p key={i} className="fade max-w-[60ch] text-[16px] text-gd-muted" style={gridDelay(i + 1)}>
                      {p}
                    </p>
                  ))}
                  <dl className="mt-4 grid grid-cols-2 gap-y-6 border-t border-gd-tint pt-7 sm:grid-cols-4">
                    {story.facts.map((f, i) => (
                      <div key={f.label} className="fade flex flex-col gap-1.5 pr-4" style={gridDelay(i)}>
                        <dt className="order-2 text-[11px] leading-[1.4] tracking-[.22em] uppercase text-gd-muted">{f.label}</dt>
                        <dd className="order-1 font-display text-[clamp(34px,3.6vw,44px)] leading-none text-gd-caramel">
                          <CountUp value={f.value} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              ) : (
                <>
                  <p className="fade font-display text-[clamp(20px,2.4vw,28px)] leading-[1.25] text-gd-espresso">{stay.tagline}</p>
                  <p className="fade max-w-[60ch] text-[16px] text-gd-muted">{body}</p>
                  <Hairline className="fade" />
                </>
              )}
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
              <div className="mb-4 flex flex-col items-center gap-3.5 text-center desk:mb-6">
                <Eyebrow fade>Gallery</Eyebrow>
                <h2 className={`fade ${sectionTitle}`}>Every corner of {stay.name}</h2>
              </div>
              <StayCarousel photos={photos} />
            </div>
          </Section>
        )}

        {story && (
          <>
            {/* What makes it different */}
            <Section className="bg-gd-sand">
              <div className="wrap">
                <div className="mb-10 grid gap-4 desk:mb-14 desk:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] desk:items-end desk:gap-24">
                  <div className="flex flex-col gap-3">
                    <Eyebrow fade>What makes it different</Eyebrow>
                    <h2 className={`fade ${sectionTitle}`}>Three quiet details</h2>
                  </div>
                  <p className="fade max-w-[52ch] text-[16px] text-gd-muted">
                    At {stay.name}, it’s the considered particulars that linger, long after you’ve left and found yourself wanting
                    to return.
                  </p>
                </div>
                <ol className="grid gap-10 desk:grid-cols-3 desk:gap-0">
                  {story.details.map((d, i) => (
                    <li
                      key={d.title}
                      className="fade flex flex-col gap-4 border-t border-gd-tint pt-6 desk:border-t-0 desk:border-l desk:px-10 desk:pt-0 desk:first:border-l-0 desk:first:pl-0"
                      style={gridDelay(i)}
                    >
                      <span className="font-display text-[15px] tracking-[.18em] text-gd-caramel">{String(i + 1).padStart(2, "0")}</span>
                      <h3 className="text-[clamp(22px,2.2vw,26px)] leading-[1.15]">{d.title}</h3>
                      <p className="text-[15px] text-gd-muted">{d.text}</p>
                      <span className="mt-auto pt-2 text-[11px] tracking-[.22em] uppercase text-gd-espresso">{d.tag}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Section>

            {/* Who it's for */}
            <Section>
              <div className="wrap">
                <div className="mb-10 flex flex-col items-center gap-3.5 text-center desk:mb-12">
                  <Eyebrow fade>Who it’s for</Eyebrow>
                  <h2 className={`fade ${sectionTitle}`}>Kept for those who travel slowly</h2>
                </div>
                <div className="grid gap-4 desk:grid-cols-3 desk:gap-6">
                  {story.forWhom.map((w, i) => (
                    <div
                      key={w.title}
                      className="fade group flex flex-col gap-3 rounded-[14px] border border-gd-tint px-7 py-8 transition-colors duration-500 hover:bg-gd-sand desk:px-9 desk:py-10"
                      style={gridDelay(i)}
                    >
                      <span className="mb-2 block h-px w-10 bg-gd-caramel transition-[width] duration-500 group-hover:w-16" aria-hidden="true" />
                      <h3 className="text-[clamp(21px,2vw,24px)] leading-[1.2]">{w.title}</h3>
                      <p className="text-[15px] text-gd-muted">{w.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Section>
          </>
        )}

        {/* What's included */}
        <Section className="bg-gd-sand">
          <div className="wrap">
            <div className="mb-8 flex flex-col gap-3 desk:mb-10">
              <Eyebrow fade>Included details</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Every comfort, considered</h2>
            </div>
            <AmenityShowcase items={amenityItems} />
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
              <div className="fade aspect-[4/3] overflow-hidden rounded-[14px] bg-gd-sand">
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
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-gd-bg">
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
