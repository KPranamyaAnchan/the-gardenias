import type { Metadata } from "next";
import { Fragment } from "react";
import { DayScroll } from "@/components/about/DayScroll";
import { FadeController } from "@/components/FadeController";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CtaBand } from "@/components/sections/CtaBand";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { HScroll } from "@/components/ui/HScroll";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHead, sectionTitle } from "@/components/ui/Section";
import { Eyebrow, Hairline } from "@/components/ui/Typography";
import { about } from "@/content/pages";
import { reviews } from "@/content/site";
import { gridDelay } from "@/lib/stagger";

export const metadata: Metadata = {
  title: "About · The Gardenias, Amritsar",
  description: "A family of private homes in Amritsar, each named for a flower and quietly looked after.",
};

const body = "text-[17px] text-gd-muted";
// A real guest review for the closing quote.
const guestQuote = reviews[1];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <PageHero image={about.hero} top={<Eyebrow tone="sand">About The Gardenias</Eyebrow>} title="A family of homes, each named for a flower" />

        {/* Story */}
        <Section>
          <div className="wrap grid items-center gap-14 desk:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] desk:gap-24">
            <div className="flex flex-col gap-5">
              <Eyebrow fade>Our story</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>{about.story.title}</h2>
              {about.story.paragraphs.map((p) => (
                <p key={p} className={`fade max-w-[52ch] ${body}`}>
                  {p}
                </p>
              ))}
              <Hairline className="fade" />
            </div>
            <div className="grid grid-cols-12 pb-12">
              <Photo
                src={about.story.images[0].src}
                alt={about.story.images[0].alt}
                sizes="(min-width: 1000px) 480px, 75vw"
                className="fade col-start-1 col-end-10 row-start-1 aspect-[4/5]"
              />
              <Photo
                src={about.story.images[1].src}
                alt={about.story.images[1].alt}
                sizes="(min-width: 1000px) 320px, 50vw"
                className="fade z-[1] col-start-7 col-end-13 row-start-1 -mb-12 aspect-square self-end outline-[10px] outline-gd-bg outline-solid"
                style={gridDelay(1)}
              />
            </div>
          </div>
        </Section>

        {/* Beliefs */}
        <Section className="!pt-0">
          <div className="wrap">
            <SectionHead>
              <Eyebrow fade>What we believe</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Three things, done well</h2>
            </SectionHead>
            <div className="grid gap-14 sm:grid-cols-3 sm:gap-6 desk:gap-10">
              {about.pillars.map((p, i) => (
                <div key={p.title} className={`fade flex flex-col gap-4 ${i === 1 ? "sm:mt-20 desk:mt-30" : ""}`} style={gridDelay(i)}>
                  <Photo src={p.image.src} alt={p.image.alt} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[3/4]" />
                  <h3 className="text-[clamp(26px,3vw,32px)]">{p.title}</h3>
                  <p className={`max-w-[34ch] ${body}`}>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* A day with us */}
        <Section className="bg-gd-espresso text-gd-bg">
          <div className="wrap">
            <SectionHead>
              <Eyebrow tone="tint" fade>
                A day with us
              </Eyebrow>
              <h2 className={`fade ${sectionTitle} text-gd-bg`}>From dawn to lamplight</h2>
            </SectionHead>
            <DayScroll
              steps={about.day.map((d) => ({
                time: d.time,
                title: d.title,
                text: d.text,
                photo: (
                  <Photo src={d.image.src} alt={d.image.alt} hoverZoom={false} sizes="(min-width: 1000px) 640px, 100vw" className="!absolute inset-0" />
                ),
              }))}
            />
          </div>
        </Section>

        {/* Hosts */}
        <Section className="bg-gd-sand">
          <div className="wrap grid items-center gap-12 desk:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] desk:gap-24">
            <Photo src={about.hosts.image.src} alt={about.hosts.image.alt} sizes="(min-width: 1000px) 480px, 100vw" className="fade aspect-[4/5]" />
            <div className="flex flex-col gap-6">
              <Eyebrow fade>Your hosts</Eyebrow>
              <blockquote className="fade font-display text-[clamp(24px,3.2vw,36px)] leading-[1.3] text-gd-espresso">
                “{about.hosts.quote}”
              </blockquote>
              <cite className="fade flex flex-col gap-1 not-italic">
                <b className="font-display text-[24px] font-normal text-gd-espresso">{about.hosts.name}</b>
                <span className="text-[12px] tracking-[.24em] uppercase text-gd-muted">{about.hosts.role}</span>
              </cite>
            </div>
          </div>
        </Section>

        {/* Local by design */}
        <Section>
          <div className="wrap grid items-center gap-12 desk:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] desk:gap-24">
            <div className="grid grid-cols-2 gap-3">
              {about.local.images.map((im, i) => (
                <Photo
                  key={im.src}
                  src={im.src}
                  alt={im.alt}
                  sizes="(min-width: 1000px) 320px, 50vw"
                  className={`fade aspect-[3/4] ${i === 1 ? "mt-16" : ""}`}
                  style={gridDelay(i)}
                />
              ))}
            </div>
            <div className="flex flex-col gap-7">
              <div className="flex flex-col gap-3">
                <Eyebrow fade>Local by design</Eyebrow>
                <h2 className={`fade ${sectionTitle}`}>Rooted in Punjab</h2>
              </div>
              <ul className="border-t border-gd-tint">
                {about.local.items.map((it, i) => (
                  <li key={it.title} className="fade flex flex-col gap-1.5 border-b border-gd-tint py-6" style={gridDelay(i)}>
                    <b className="font-display text-[24px] font-normal text-gd-espresso">{it.title}</b>
                    <span className="text-[16px] text-gd-muted">{it.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        {/* Around Amritsar */}
        <Section className="bg-gd-sand">
          <HScroll
            head={
              <div className="flex flex-col gap-3">
                <Eyebrow fade>On your doorstep</Eyebrow>
                <h2 className={`fade ${sectionTitle}`}>Around Amritsar</h2>
              </div>
            }
          >
            {about.around.map((pl, i) => (
              <Fragment key={pl.title}>
              <Photo src={pl.image.src} alt={pl.image.alt} sizes="(min-width: 1000px) 360px, 78vw" className="fade aspect-[3/4]" style={gridDelay(i)} />
              <h3 className="text-[24px]">
                {pl.title}
              </h3>
              <p className="-mt-2 max-w-[34ch] text-[15px] text-gd-muted">
                {pl.text}
              </p>
</Fragment>
            ))}
          </HScroll>
        </Section>

        {/* Guest quote */}
        <Section className="text-center">
          <div className="wrap flex max-w-[960px] flex-col items-center gap-7">
            <span className="fade h-[.4em] font-display text-[120px] leading-[.5] text-gd-caramel" aria-hidden="true">
              “
            </span>
            <blockquote className="fade max-w-[36ch] font-body text-[clamp(18px,2vw,22px)] font-light leading-[1.6] text-gd-espresso">
              {guestQuote.quote}
            </blockquote>
            <cite className="fade text-[12px] tracking-[.24em] uppercase not-italic text-gd-muted">
              {guestQuote.name} · {guestQuote.place}
            </cite>
          </div>
        </Section>

        <CtaBand />
      </main>
      <Footer />
      <WhatsAppFloat />
      <FadeController />
      <ScrollProgress />
    </>
  );
}
