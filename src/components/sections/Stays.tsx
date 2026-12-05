import { stays, type Stay } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Typography";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHead, sectionTitle } from "@/components/ui/Section";
import { StaysSlider } from "./StaysSlider";

function StayText({ stay }: { stay: Stay }) {
  const name = "text-[clamp(42px,8vw,64px)]";
  const body = "max-w-[42ch] text-[16px] text-gd-espresso";

  if (stay.kind === "feature") {
    return (
      // Description sits level with the top of the photo; name and location
      // are pushed to the bottom (auto gap) on desktop.
      <div className="flex h-full flex-col gap-[18px]">
        <p className={body}>{stay.description}</p>
        <div className="flex flex-col gap-[18px] desk:mt-auto">
          <h3 className={name}>{stay.name}</h3>
          <div className="text-[12px] tracking-[.22em] uppercase text-gd-espresso">{stay.location}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-[18px]">
      <Eyebrow>{stay.type}</Eyebrow>
      <h3 className={name}>{stay.name}</h3>
      <p className={body}>{stay.description}</p>
      <div className="flex gap-[18px] text-[13px] text-gd-espresso">
        <span>{stay.sleeps}</span>
        <span>{stay.bedrooms}</span>
      </div>
      <div className="font-display text-[30px] leading-none text-gd-text [font-synthesis:none]">
        {stay.price}
        <small className="ml-1 font-body text-[12px] text-gd-espresso">/ night</small>
      </div>
      <Button href="#contact" variant="outline" className="self-start">
        View {stay.name}
      </Button>
    </div>
  );
}

export function Stays() {
  return (
    <Section id="stays" className="bg-gd-sand">
      <div className="wrap">
        <SectionHead>
          <Eyebrow fade>Our stays</Eyebrow>
          <h2 className={`fade ${sectionTitle}`}>Homes in Bloom</h2>
        </SectionHead>

        <StaysSlider>
          {stays.map((stay) => (
            <article
              key={stay.name}
              className={`grid grid-cols-1 gap-7 desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] desk:gap-[72px] ${
                stay.kind === "feature" ? "desk:items-stretch" : "desk:items-center"
              }`}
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
