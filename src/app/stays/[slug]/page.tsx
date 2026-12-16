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
import { StayGallery } from "@/components/stay/StayGallery";
import { StayPrice, StaySpecs, hasFrom, viewBtn } from "@/components/stays/StaySpecs";
import { Accordion } from "@/components/ui/Accordion";
import { CountUp } from "@/components/ui/CountUp";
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
  const aboutThis = (r: (typeof reviews)[number]) => r.place.toLowerCase().startsWith(stay.name.split(" ")[0].toLowerCase());
  // This stay's own listings, with each platform's logo.
  const listings = (stay.listings ?? []).flatMap((l) => {
    const p = bookingPlatforms.find((b) => b.name === l.platform);
    return p ? [{ name: p.name, logo: p.logo, url: l.url }] : [];
  });
  // Reviews written about this stay first, then the rest.
  const stayReviews = reviews.filter(aboutThis);
  const otherStays = stays.filter((s) => s.slug !== stay.slug);

  return (
    <>
      <Navbar solid />
      <main>
        {/* Photos beside the essentials */}
        <section className="pt-[100px] pb-[clamp(56px,7vw,96px)] desk:pt-[124px]">
          {/* With a rate list the text runs taller, so the photos line up with its top label instead of centring */}
          <div className={`wrap grid gap-10 desk:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] desk:gap-16 ${hasFrom(stay) ? "desk:items-start" : "desk:items-center"}`}>
            <div className="fade" style={heroDelay(0)}>
              {photos.length > 0 ? (
                <StayGallery photos={photos} />
              ) : (
                <Photo src={heroSrc} alt={stay.image.alt} preload sizes="(min-width: 1000px) 700px, 100vw" className="aspect-[4/3] overflow-hidden rounded-[14px]" />
              )}
            </div>
            <div className="flex flex-col gap-5">
              <div className="fade flex flex-wrap gap-2.5 text-[12px] tracking-[.24em] uppercase text-gd-muted" style={heroDelay(1)}>
                <span>
                  {stay.type} · {stay.area}
                </span>
              </div>
              <h1 className="fade font-display text-[clamp(36px,4.4vw,54px)] leading-[1.05] text-gd-espresso" style={heroDelay(1)}>
                {stay.name}
              </h1>
              <p className="fade font-display text-[clamp(18px,1.8vw,21px)] leading-[1.35] text-gd-espresso" style={heroDelay(2)}>
                {stay.tagline}
              </p>
              <p className="fade max-w-[56ch] text-[16px] text-gd-muted" style={heroDelay(2)}>
                {body}
              </p>
              <div className="fade" style={heroDelay(3)}>
                <StaySpecs sleeps={stay.sleeps} bedrooms={stay.bedrooms} baths={stay.baths} className="border-y border-gd-tint py-4 !text-[15px] text-gd-text" />
              </div>
              <div className="fade flex flex-wrap items-center justify-between gap-4" style={heroDelay(4)}>
                <span className="font-display text-[clamp(26px,2.6vw,32px)] text-gd-espresso">
                  {hasFrom(stay) && <small className="font-body text-[14px] text-gd-muted">From </small>}
                  <CountUp value={fmt(stay.price)} />
                  <small className="font-body text-[14px] text-gd-muted"> / night</small>
                </span>
                <a
                  href="#book"
                  className="inline-flex min-h-12 items-center rounded-[8px] bg-gd-espresso px-7 text-[12px] tracking-[.22em] uppercase text-gd-bg transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:text-gd-bg hover:shadow-[0_8px_20px_rgba(0,0,0,.15)]"
                >
                  Book now
                </a>
              </div>
              {/* Stays that can be booked in parts list each rate */}
              {hasFrom(stay) && (
                <ul className="fade flex flex-col divide-y divide-gd-tint rounded-[12px] bg-gd-sand px-5 text-[15px]" style={heroDelay(4)}>
                  {stay.rates!.map((r) => (
                    <li key={r.label} className="flex items-center justify-between gap-4 py-3">
                      <span className="text-gd-text">{r.label}</span>
                      <StayPrice price={r.price} className="!text-[17px]" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>

        {/* About the house + enquiry */}
        <Section className="bg-gd-sand">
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
                  <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {story.facts.map((f, i) => (
                      <div key={f.label} className="fade flex flex-col gap-2 rounded-[12px] bg-gd-bg p-4" style={gridDelay(i)}>
                        <dt className="order-2 text-[11px] leading-[1.4] tracking-[.2em] uppercase text-gd-muted">{f.label}</dt>
                        <dd className="order-1 font-display text-[clamp(30px,3.2vw,40px)] leading-none text-gd-caramel">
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
            <div id="book" className="scroll-mt-28">
              <BookingCard
                stayName={stay.name}
                price={stay.price}
                rates={hasFrom(stay) ? stay.rates : undefined}
                maxGuests={Math.max(stay.sleeps, 2)}
                whatsappNumber={contact.whatsappNumber}
                phoneHref={contact.phoneHref}
              />
            </div>
          </div>
        </Section>

        {/* Included details: cards on a dark band */}
        <Section className="bg-gd-espresso text-gd-bg">
          <div className="wrap">
            <div className="mb-12 flex flex-col items-center gap-3 text-center desk:mb-14">
              <Eyebrow tone="tint" fade>
                Included details
              </Eyebrow>
              <h2 className={`fade text-gd-bg ${sectionTitle}`}>Every comfort, considered</h2>
              <p className="fade max-w-[52ch] text-[16px] text-gd-tint">Everything {stay.name} keeps ready for you, from the moment you arrive.</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 desk:grid-cols-3 desk:gap-6">
              {amenityItems.map((a, i) => (
                <div key={a.label} className="fade" style={gridDelay(i % 3)}>
                  <div className="group flex h-full flex-col gap-4 rounded-[14px] bg-gd-bg p-3 pb-6 text-gd-text">
                    {/* Photo grows gently inside its frame when the card is hovered */}
                    <div className="aspect-[16/10] overflow-hidden rounded-[10px]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={a.image}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110"
                      />
                    </div>
                    <div className="flex flex-col gap-2 px-3">
                      <h3 className="text-[20px] text-gd-espresso">{a.label}</h3>
                      {a.note && <p className="text-[15px] text-gd-muted">{a.note}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {story && (
          <>
            {/* What makes it different */}
            <Section>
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
                <ol className="grid gap-5 desk:grid-cols-3 desk:gap-6">
                  {story.details.map((d, i) => (
                    <li key={d.title} className="fade" style={gridDelay(i)}>
                      <div className="flex h-full flex-col gap-4 rounded-[14px] bg-gd-sand p-7 desk:p-8">
                        <span className="grid size-11 place-items-center rounded-[12px] bg-gd-espresso font-display text-[15px] text-gd-bg">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="text-[clamp(22px,2.2vw,26px)] leading-[1.15]">{d.title}</h3>
                        <p className="text-[15px] text-gd-muted">{d.text}</p>
                        <span className="mt-auto pt-2 text-[11px] tracking-[.22em] uppercase text-gd-espresso">{d.tag}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Section>

            {/* Who it's for */}
            <Section className="!pt-0">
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

        {/* Location */}
        <Section className="bg-gd-sand">
          <div className="wrap">
            <SectionHead>
              <Eyebrow fade>Location · {stay.area}</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Where you’ll be</h2>
            </SectionHead>
            <div className="grid gap-10 desk:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] desk:items-center desk:gap-18">
              <div className="fade aspect-[4/3] overflow-hidden rounded-[14px] bg-gd-bg">
                <PinsMap pins={[stayPin(stay)]} landmark={goldenTemple} zoom={13} sites={landmarks} />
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

        {/* Guest reviews: only those written about this stay */}
        {stayReviews.length > 0 && (
        <Section>
          <div className="wrap">
            <div className="mb-12 flex flex-col items-center gap-3 text-center desk:mb-14">
              <Eyebrow fade>Guest review</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>What guests say</h2>
              <p className="fade max-w-[52ch] text-[16px] text-gd-muted">Words from guests who stayed at {stay.name}.</p>
            </div>
            <div className={`grid gap-5 ${stayReviews.length > 1 ? "desk:grid-cols-2" : "mx-auto max-w-[640px]"} desk:gap-6`}>
              {stayReviews.map((r, i) => (
                <figure key={r.name + i} className="fade" style={gridDelay(i)}>
                  <div className="flex h-full flex-col gap-5 rounded-[14px] bg-gd-sand p-7">
                    <blockquote className="text-[16px] leading-[1.65] text-gd-text">“{r.quote}”</blockquote>
                    <figcaption className="mt-auto flex flex-col gap-1 border-t border-gd-tint pt-4">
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
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </Section>
        )}

        {/* Good to know */}
        <Section className="bg-gd-sand">
          <div className="wrap grid gap-10 desk:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] desk:gap-24">
            <SectionHead>
              <Eyebrow fade>Before you arrive</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Good to know</h2>
            </SectionHead>
            <Accordion cards items={stay.policies ?? stayPolicies} />
          </div>
        </Section>

        {/* More to explore */}
        <Section>
          <div className="wrap">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-3">
                <Eyebrow fade>Also in bloom</Eyebrow>
                <h2 className={`fade ${sectionTitle}`}>More to explore</h2>
              </div>
              <a
                href={withBasePath(allStaysHref)}
                className="fade inline-flex min-h-11 items-center rounded-[8px] bg-gd-espresso px-5 text-[11px] tracking-[.2em] uppercase text-gd-bg hover:text-gd-bg"
              >
                All stays
              </a>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 desk:grid-cols-4">
              {otherStays.map((o, i) => (
                <a
                  key={o.slug}
                  href={withBasePath(stayHref(o.slug))}
                  className="fade group flex flex-col gap-4 rounded-[14px] bg-gd-sand p-3 text-inherit transition-shadow duration-500 hover:text-inherit hover:shadow-[0_18px_40px_-22px_rgba(0,0,0,.35)]"
                  style={gridDelay(i)}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-gd-bg">
                    <Photo src={o.image.src} alt={o.image.alt} sizes="(min-width: 1000px) 25vw, (min-width: 640px) 50vw, 100vw" className="absolute inset-0" />
                    <span className="absolute top-3 left-3 z-[2] rounded-[6px] bg-gd-bg px-2.5 py-1.5 text-[10px] leading-[1.2] tracking-[.22em] uppercase text-gd-espresso">
                      {o.type}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-3 px-2 pb-2">
                    <h3 className="text-[20px]">{o.name}</h3>
                    <StaySpecs sleeps={o.sleeps} bedrooms={o.bedrooms} baths={o.baths} className="!text-[13px]" />
                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-gd-tint pt-4">
                      <StayPrice price={o.price} from={hasFrom(o)} className="!text-[18px]" />
                      <span className={viewBtn}>View</span>
                    </div>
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
