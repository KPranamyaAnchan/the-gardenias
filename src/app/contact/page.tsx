import type { Metadata } from "next";
import type { ReactNode } from "react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { FadeController } from "@/components/FadeController";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { Accordion } from "@/components/ui/Accordion";
import { Photo } from "@/components/ui/Photo";
import { PinsMap } from "@/components/ui/PinsMap";
import { Section, sectionTitle } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Typography";
import { contactPage } from "@/content/pages";
import { allStaysHref, contact, goldenTemple, stays, whatsappHref } from "@/content/site";
import { withBasePath } from "@/lib/basePath";
import { stayPin } from "@/lib/mapPins";
import { gridDelay, heroDelay } from "@/lib/stagger";

export const metadata: Metadata = {
  title: "Contact · The Gardenias, Amritsar",
  description: "Tell us your dates and who’s coming. We’ll suggest the right home and confirm everything personally.",
};

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="size-[22px] fill-none stroke-current [stroke-width:1.3]" aria-hidden="true">
    {d}
  </svg>
);

const lines = [
  {
    label: "WhatsApp",
    value: contact.phoneDisplay,
    href: whatsappHref,
    external: true,
    icon: icon(<path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8L4 20z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2L9 9.5z" />),
  },
  {
    label: "Call",
    value: contact.phoneDisplay,
    href: `tel:${contact.phoneHref}`,
    icon: icon(<path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z" />),
  },
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    icon: icon(
      <>
        <rect x="3.5" y="5.5" width="17" height="13" />
        <path d="M4 6.5l8 6 8-6" />
      </>,
    ),
  },
  {
    label: "Instagram",
    value: contact.instagram,
    href: contact.instagramUrl,
    external: true,
    icon: icon(
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="16.9" cy="7.1" r=".6" />
      </>,
    ),
  },
];

const arrow = (
  <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current transition-transform duration-300 [stroke-width:1.2] group-hover:translate-x-1.5" aria-hidden="true">
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export default function ContactPage() {
  return (
    <>
      <Navbar solid />
      <main>
        {/* Contact details beside the enquiry form */}
        <section className="pt-[108px] pb-12 desk:pt-[148px] desk:pb-[72px]">
          <div className="wrap grid items-start gap-12 desk:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] desk:gap-20">
            <div className="flex flex-col gap-5 desk:sticky desk:top-28">
              <div className="fade" style={heroDelay(0)}>
                <Eyebrow>Contact</Eyebrow>
              </div>
              <h1 className="fade text-[clamp(32px,4.6vw,52px)] leading-none" style={heroDelay(1)}>
                Get in touch
              </h1>
              <p className="fade max-w-[44ch] text-[16px] text-gd-muted" style={heroDelay(2)}>
                Have a question or ready to plan your stay? Send us a note, or reach us directly. We reply personally, usually
                within a few hours.
              </p>
              <ul className="mt-4 flex flex-col gap-6">
                {lines.map((l, i) => (
                  <li key={l.label} className="fade" style={heroDelay(i + 3)}>
                    <a
                      href={l.href}
                      className="group flex items-center gap-5"
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <span className="grid size-14 flex-none place-items-center rounded-[12px] bg-gd-espresso text-gd-bg transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-1">
                        {l.icon}
                      </span>
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="font-display text-[20px] leading-none text-gd-espresso">{l.label}</span>
                        <span className="text-[15px] text-gd-muted [overflow-wrap:anywhere] transition-colors duration-300 group-hover:text-gd-text">
                          {l.value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div id="enquiry" className="fade scroll-mt-24 rounded-[14px] bg-gd-sand px-[22px] py-8 sm:px-10 sm:py-10 desk:px-12 desk:py-12" style={heroDelay(2)}>
              <h2 className="mb-2 text-[clamp(26px,3vw,34px)] leading-[1.1]">Write to us</h2>
              <p className="mb-8 text-[15px] text-gd-muted">Your dates, your guests, your plans. We’ll suggest the right home.</p>
              <EnquiryForm bare whatsappNumber={contact.whatsappNumber} stays={stays.map((s) => s.name)} occasions={contactPage.occasions} />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <Section>
          <div className="wrap max-w-[920px]">
            <div className="mb-10 flex flex-col items-center gap-3.5 text-center desk:mb-12">
              <Eyebrow fade>FAQ</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Questions, answered</h2>
              <p className="fade text-[16px] text-gd-muted">Everything you need to know before your stay.</p>
            </div>
            <Accordion cards items={contactPage.faqs.map((f) => ({ q: f.q, a: f.a }))} />
          </div>
        </Section>

        {/* Map of every home */}
        <Section className="!pt-0">
          <div className="wrap">
            <div className="mb-8 flex flex-col gap-4 desk:flex-row desk:items-end desk:justify-between">
              <div className="flex flex-col gap-3">
                <Eyebrow fade>Find us</Eyebrow>
                <h2 className={`fade ${sectionTitle}`}>Five homes across Amritsar</h2>
              </div>
            </div>
            <div className="fade h-[62vh] max-h-[620px] min-h-[380px] overflow-hidden rounded-[14px] bg-gd-sand">
              <PinsMap pins={stays.map(stayPin)} landmark={goldenTemple} namesFirst />
            </div>
          </div>
        </Section>

        {/* Closing banner */}
        <Section className="!pt-0">
          <div className="wrap">
            <div className="grid overflow-hidden rounded-[14px] bg-gd-sand desk:grid-cols-[minmax(0,6fr)_minmax(0,7fr)]">
              <Photo
                src={contactPage.banner.src}
                alt={contactPage.banner.alt}
                sizes="(min-width: 1000px) 560px, 100vw"
                className="fade aspect-[4/3] desk:aspect-auto desk:min-h-[420px]"
              />
              <div className="flex flex-col items-start justify-center gap-5 px-[22px] py-10 sm:px-10 desk:px-16 desk:py-14">
                <Eyebrow fade>Our stays</Eyebrow>
                <h2 className={`fade ${sectionTitle}`} style={gridDelay(1)}>
                  Rest, the Amritsar way
                </h2>
                <p className="fade max-w-[42ch] text-[16px] text-gd-muted" style={gridDelay(2)}>
                  Five private homes, from a quiet garden cottage to a villa with its own pool. Find the one that fits your
                  family.
                </p>
                <a
                  href={withBasePath(allStaysHref)}
                  className="fade group mt-2 inline-flex min-h-12 items-center gap-3 bg-gd-espresso px-7 text-[12px] tracking-[.22em] uppercase text-gd-bg transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-gd-text"
                >
                  View all stays
                  {arrow}
                </a>
              </div>
            </div>
          </div>
        </Section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <FadeController />
      <ScrollProgress />
    </>
  );
}
