import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { DayScroll } from "@/components/about/DayScroll";
import { FadeController } from "@/components/FadeController";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CtaBand } from "@/components/sections/CtaBand";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { HScroll } from "@/components/ui/HScroll";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHead, sectionTitle } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Typography";
import { about } from "@/content/pages";
import { reviews } from "@/content/site";
import { Video } from "@/components/ui/Video";
import { gridDelay, heroDelay } from "@/lib/stagger";

export const metadata: Metadata = {
  title: "About · The Gardenias, Amritsar",
  description: "A family of private homes in Amritsar, each named for a flower and quietly looked after.",
};

const body = "text-[16px] text-gd-muted";
// A real guest review for the closing quote.
const guestQuote = reviews[1];

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="size-[22px] fill-none stroke-current [stroke-width:1.5] [stroke-linecap:round] [stroke-linejoin:round]" aria-hidden="true">
    {d}
  </svg>
);
/** One icon per belief, in the order of about.pillars. */
const pillarIcons = [
  icon(<path d="M20 4C10 4 4 9 4 16c0 1.5.3 2.8.8 4M4.8 20C7 14 11 10.5 16 8.5M20 4c0 9-5 15-12 15" />),
  icon(<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />),
  icon(<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />),
];
/** One icon per "Rooted in Punjab" item, in the order of about.local.items. */
const localIcons = [
  icon(<path d="M4 11h16v2a7 7 0 0 1-7 7h-2a7 7 0 0 1-7-7v-2zM2.5 11h19M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3" />),
  icon(<path d="M12 21v-9M12 12C12 8 9 6 5 6c0 4 3 6 7 6zM12 14c0-3.5 2.5-5.5 7-5.5 0 3.5-2.5 5.5-7 5.5z" />),
  icon(<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 11.5V6a1.5 1.5 0 0 1 3 0v7.5c0 4-2.5 6.5-6 6.5-2.4 0-3.8-1-5-3l-2.4-4a1.5 1.5 0 0 1 2.6-1.5L8 13" />),
];
const iconTile = "grid size-12 place-items-center rounded-[12px]";

export default function AboutPage() {
  return (
    <>
      <Navbar solid />
      <main>
        {/* Our story: text beside a photo, opening the page */}
        <section className="pt-[120px] pb-[clamp(64px,8vw,110px)] desk:pt-[150px]">
          <div className="wrap grid items-center gap-12 desk:grid-cols-2 desk:gap-20">
            <div className="flex flex-col gap-5">
              <div className="fade" style={heroDelay(0)}>
                <Eyebrow>Our story</Eyebrow>
              </div>
              <h1 className="fade font-display text-[clamp(34px,4.6vw,56px)] leading-[1.08] text-gd-espresso" style={heroDelay(1)}>
                A family of homes, each named for a flower
              </h1>
              <h2 className="fade text-[clamp(20px,2vw,24px)] text-gd-espresso" style={heroDelay(2)}>
                {about.story.title}
              </h2>
              {about.story.paragraphs.map((p, i) => (
                <p key={p} className={`fade max-w-[54ch] ${body}`} style={heroDelay(3 + i)}>
                  {p}
                </p>
              ))}
            </div>
            <div className="relative pb-10 desk:pb-14">
              <Photo
                src={about.hero.src}
                alt={about.hero.alt}
                preload
                sizes="(min-width: 1000px) 560px, 100vw"
                className="fade aspect-[5/4] overflow-hidden rounded-[14px]"
                style={heroDelay(1)}
              />
              <Photo
                src={about.story.images[1].src}
                alt={about.story.images[1].alt}
                sizes="(min-width: 1000px) 220px, 40vw"
                className="fade !absolute bottom-0 -left-4 aspect-square w-[38%] overflow-hidden rounded-[14px] outline-[8px] outline-gd-bg outline-solid desk:-left-10"
                style={heroDelay(3)}
              />
            </div>
          </div>
        </section>

        {/* What we believe: icon cards on a dark band */}
        <Section className="bg-gd-espresso text-gd-bg">
          <div className="wrap">
            <div className="mb-12 flex flex-col items-center gap-3 text-center desk:mb-14">
              <Eyebrow tone="tint" fade>
                What we believe
              </Eyebrow>
              <h2 className={`fade text-gd-bg ${sectionTitle}`}>Three things, done well</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-3 desk:gap-6">
              {about.pillars.map((p, i) => (
                <div key={p.title} className="fade" style={gridDelay(i)}>
                  <div className="flex h-full flex-col gap-4 rounded-[14px] bg-gd-bg p-4 pb-7 text-gd-text">
                    <Photo src={p.image.src} alt={p.image.alt} sizes="(min-width: 640px) 33vw, 100vw" className="aspect-[4/3] overflow-hidden rounded-[10px]" />
                    <div className="flex flex-col gap-3 px-2">
                      <span className={`${iconTile} bg-gd-sand text-gd-espresso`}>{pillarIcons[i]}</span>
                      <h3 className="text-[22px] text-gd-espresso">{p.title}</h3>
                      <p className={body}>{p.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* Your host: the Gardenias reel and words side by side in one card */}
        <Section>
          <div className="wrap">
            <div className="fade grid overflow-hidden rounded-[14px] bg-gd-sand desk:grid-cols-[360px_1fr]">
              {/* Portrait (9:16) reel: shown whole on desktop, trimmed to 4:5 on phones */}
              <Video src="/videos/about-hosts.mp4" label="Five properties, one promise: a short film about The Gardenias" className="aspect-[4/5] desk:aspect-[9/16]" />
              <div className="flex flex-col justify-center gap-6 p-7 sm:p-10 desk:p-14">
                <Eyebrow>Your hosts</Eyebrow>
                <blockquote className="font-display text-[clamp(17px,1.6vw,20px)] leading-[1.45] text-gd-espresso">“{about.hosts.quote}”</blockquote>
                <cite className="flex flex-col gap-1 not-italic">
                  <b className="font-display text-[20px] font-normal text-gd-espresso">{about.hosts.name}</b>
                  <span className="text-[12px] tracking-[.24em] uppercase text-gd-muted">{about.hosts.role}</span>
                </cite>
              </div>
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

        {/* Local by design: centred head, icon cards, two photos */}
        <Section>
          <div className="wrap">
            <div className="mb-12 flex flex-col items-center gap-3 text-center desk:mb-14">
              <Eyebrow fade>Local by design</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Rooted in Punjab</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-3 desk:gap-6">
              {about.local.items.map((it, i) => (
                <div key={it.title} className="fade" style={gridDelay(i)}>
                  <div className="flex h-full flex-col gap-3 rounded-[14px] bg-gd-sand p-7">
                    <span className={`${iconTile} bg-gd-espresso text-gd-bg`}>{localIcons[i]}</span>
                    <h3 className="mt-2 text-[22px] text-gd-espresso">{it.title}</h3>
                    <p className={body}>{it.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 grid grid-cols-2 gap-5 desk:mt-6 desk:gap-6">
              {about.local.images.map((im, i) => (
                <Photo
                  key={im.src}
                  src={im.src}
                  alt={im.alt}
                  sizes="(min-width: 1000px) 600px, 50vw"
                  className="fade aspect-[16/10] overflow-hidden rounded-[14px]"
                  style={gridDelay(i)}
                />
              ))}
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
                <Photo
                  src={pl.image.src}
                  alt={pl.image.alt}
                  sizes="(min-width: 1000px) 270px, 62vw"
                  className="fade aspect-[4/5] overflow-hidden rounded-[14px]"
                  style={gridDelay(i)}
                />
                <h3 className="text-[18px]">{pl.title}</h3>
                <p className="-mt-2 max-w-[34ch] text-[15px] text-gd-muted">{pl.text}</p>
              </Fragment>
            ))}
          </HScroll>
        </Section>

        {/* Guest quote */}
        <Section className="text-center">
          <div className="wrap flex max-w-[960px] flex-col items-center gap-7">
            <span className="fade h-[.4em] font-display text-[80px] leading-[.5] text-gd-caramel" aria-hidden="true">
              “
            </span>
            <blockquote className="fade max-w-[36ch] font-body text-[clamp(17px,1.6vw,19px)] leading-[1.6] text-gd-espresso">
              {guestQuote.quote}
            </blockquote>
            <cite className="fade flex flex-col items-center gap-1.5 not-italic">
              <b className="font-display text-[20px] font-normal text-gd-espresso">{guestQuote.name}</b>
              {/* Shown as the guest’s home town here only; elsewhere the review is labelled The Gardenias */}
              <span className="text-[12px] tracking-[.24em] uppercase text-gd-muted">Jammu</span>
            </cite>
          </div>
        </Section>

        <CtaBand image={about.story.images[0]} />
      </main>
      <Footer />
      <WhatsAppFloat />
      <FadeController />
      <ScrollProgress />
    </>
  );
}
