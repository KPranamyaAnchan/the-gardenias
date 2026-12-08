import type { Metadata } from "next";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { FadeController } from "@/components/FadeController";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { WhatsAppFloat } from "@/components/sections/WhatsAppFloat";
import { Accordion } from "@/components/ui/Accordion";
import { Photo } from "@/components/ui/Photo";
import { PinsMap } from "@/components/ui/PinsMap";
import { Section, SectionHead, sectionTitle } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Typography";
import { contactPage } from "@/content/pages";
import { allStaysHref, contact, goldenTemple, stays, whatsappHref } from "@/content/site";
import { withBasePath } from "@/lib/basePath";
import { stayPin } from "@/lib/mapPins";
import { heroDelay } from "@/lib/stagger";

export const metadata: Metadata = {
  title: "Contact · The Gardenias, Amritsar",
  description: "Tell us your dates and who’s coming. We’ll suggest the right home and confirm everything personally.",
};

const lineLink =
  "relative py-0.5 text-[16px] text-gd-text [overflow-wrap:anywhere] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gd-espresso after:transition-transform after:duration-500 hover:text-gd-text hover:after:scale-x-100";

const lines = [
  { label: "WhatsApp", value: contact.phoneDisplay, href: whatsappHref, external: true },
  { label: "Call", value: contact.phoneDisplay, href: `tel:${contact.phoneHref}` },
  { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { label: "Instagram", value: contact.instagram, href: contact.instagramUrl, external: true },
];

export default function ContactPage() {
  return (
    <>
      <Navbar solid />
      <main>
        {/* Photo beside the contact details */}
        <section className="grid grid-cols-1 pt-[68px] desk:min-h-svh desk:grid-cols-2 desk:pt-20">
          <Photo
            src={contactPage.image.src}
            alt={contactPage.image.alt}
            preload
            hoverZoom={false}
            sizes="(min-width: 1000px) 50vw, 100vw"
            className="hero-zoom h-[56svh] min-h-[340px] desk:h-auto desk:min-h-0"
          />
          <div className="flex flex-col justify-center gap-5 px-5 pt-12 pb-16 sm:px-8 sm:pt-14 sm:pb-20 desk:py-20 desk:pr-[max(32px,calc((100vw-1200px)/2+32px))] desk:pl-20">
            <div className="fade" style={heroDelay(0)}>
              <Eyebrow>Contact</Eyebrow>
            </div>
            <h1 className="fade text-[clamp(32px,4.6vw,52px)] leading-none" style={heroDelay(1)}>
              Let’s plan your stay
            </h1>
            <p className="fade max-w-[42ch] text-[16px] text-gd-muted" style={heroDelay(2)}>
              Tell us your dates and who’s coming. We’ll suggest the right home and confirm everything personally.
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-gd-tint pt-7">
              {lines.map((l, i) => (
                <div key={l.label} className="fade flex min-w-0 flex-col items-start gap-1.5" style={heroDelay(i + 3)}>
                  <Eyebrow>{l.label}</Eyebrow>
                  <a
                    href={l.href}
                    className={lineLink}
                    {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {l.value}
                  </a>
                </div>
              ))}
            </div>
            <a href="#enquiry" className="fade group mt-4 inline-flex items-center gap-3 self-start text-[12px] tracking-[.22em] uppercase text-gd-espresso">
              Or write to us below
              <svg viewBox="0 0 24 24" className="size-[18px] rotate-90 fill-none stroke-current transition-transform duration-300 [stroke-width:1.2] group-hover:translate-y-1" aria-hidden="true">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </section>

        {/* Enquiry form */}
        <Section id="enquiry" className="scroll-mt-16 bg-gd-sand">
          <div className="wrap max-w-[960px]">
            <div className="mb-10 flex flex-col items-center gap-3.5 text-center desk:mb-14">
              <Eyebrow fade>Enquiry</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Send us a note</h2>
            </div>
            <EnquiryForm whatsappNumber={contact.whatsappNumber} stays={stays.map((s) => s.name)} occasions={contactPage.occasions} />
          </div>
        </Section>

        {/* Map of every home */}
        <Section>
          <div className="wrap">
            <div className="mb-8 flex flex-col gap-4 desk:flex-row desk:items-end desk:justify-between">
              <div className="flex flex-col gap-3">
                <Eyebrow fade>Find us</Eyebrow>
                <h2 className={`fade ${sectionTitle}`}>Five homes across Amritsar</h2>
              </div>
              <a
                href={withBasePath(allStaysHref)}
                className="fade group inline-flex items-center gap-3 self-start text-[12px] tracking-[.22em] uppercase text-gd-espresso desk:self-auto"
              >
                Browse all stays
                <svg viewBox="0 0 24 24" className="size-[18px] fill-none stroke-current transition-transform duration-300 [stroke-width:1.2] group-hover:translate-x-1.5" aria-hidden="true">
                  <path d="M4 12h16M14 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="fade h-[70vh] max-h-[720px] min-h-[420px] bg-gd-sand">
            <PinsMap pins={stays.map(stayPin)} landmark={goldenTemple} namesFirst />
          </div>
        </Section>

        {/* FAQ */}
        <Section className="!pt-0">
          <div className="wrap grid gap-10 desk:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] desk:gap-24">
            <SectionHead>
              <Eyebrow fade>Questions</Eyebrow>
              <h2 className={`fade ${sectionTitle}`}>Before you ask</h2>
            </SectionHead>
            <Accordion items={contactPage.faqs.map((f) => ({ q: f.q, a: f.a }))} />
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
