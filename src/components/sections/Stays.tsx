import { stays, type Stay } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHead } from "@/components/ui/Section";
import { StaysSlider } from "./StaysSlider";

/**
 * Same layout for every stay: name and location near the top of the photo,
 * description pushed down (auto gap) near its bottom. Vertical padding on
 * desktop insets both from the photo edges so the column reads as centred.
 */
function StayText({ stay }: { stay: Stay }) {
  return (
    <div className="flex h-full flex-col gap-[18px] desk:py-10">
      <div className="flex flex-col gap-[18px]">
        <h3 className="text-[clamp(42px,8vw,64px)]">{stay.name}</h3>
        <div className="text-[12px] tracking-[.22em] uppercase text-gd-espresso">{stay.location}</div>
      </div>
      <p className="max-w-[42ch] text-[16px] text-gd-espresso desk:mt-auto">{stay.description}</p>
    </div>
  );
}

export function Stays() {
  return (
    <Section id="stays" className="bg-gd-sand">
      <div className="wrap">
        <SectionHead>
          <Eyebrow fade>Our stays</Eyebrow>
        </SectionHead>

        <StaysSlider>
          {stays.map((stay) => (
            <article
              key={stay.name}
              className="grid grid-cols-1 gap-7 desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desk:items-stretch desk:gap-[72px]"
            >
              <StayText stay={stay} />
              <Photo
                src={stay.image.src}
                alt={stay.image.alt}
                sizes="(min-width: 1000px) 640px, 100vw"
                className="aspect-[4/3] bg-gd-tint"
              />
            </article>
          ))}
        </StaysSlider>
      </div>
    </Section>
  );
}
