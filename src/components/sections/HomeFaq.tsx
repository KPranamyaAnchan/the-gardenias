import { contactPage } from "@/content/pages";
import { Accordion } from "@/components/ui/Accordion";
import { Section, sectionTitle } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Typography";

/** The contact page's questions, on a dark band. */
export function HomeFaq() {
  return (
    <Section className="bg-gd-espresso text-gd-bg">
      <div className="wrap max-w-[920px]">
        <div className="mb-10 flex flex-col items-center gap-3.5 text-center desk:mb-12">
          <Eyebrow tone="tint" fade>
            FAQ
          </Eyebrow>
          <h2 className={`fade text-gd-bg ${sectionTitle}`}>Questions, answered</h2>
          <p className="fade text-[16px] text-gd-tint">Everything you need to know before your stay.</p>
        </div>
        <div className="text-gd-text">
          <Accordion cards items={contactPage.faqs} />
        </div>
      </div>
    </Section>
  );
}
