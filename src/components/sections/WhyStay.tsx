import { whyItems } from "@/content/site";
import { WhyIconSvg } from "@/components/ui/Icons";
import { Eyebrow } from "@/components/ui/Typography";
import { Section, SectionHead, sectionTitle } from "@/components/ui/Section";
import { gridDelay } from "@/lib/stagger";

export function WhyStay() {
  return (
    <Section>
      <div className="wrap">
        <SectionHead centered>
          <Eyebrow fade>Why stay with us</Eyebrow>
          <h2 className={`fade ${sectionTitle}`}>Small, private, looked after</h2>
        </SectionHead>
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 desk:grid-cols-4">
          {whyItems.map((item, i) => (
            <div
              key={item.title}
              className="fade flex flex-col items-center gap-3 text-center"
              style={gridDelay(i)}
            >
              <WhyIconSvg name={item.icon} />
              <h3 className="text-[22px]">{item.title}</h3>
              <p className="max-w-[26ch] text-[14px] text-gd-espresso">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
