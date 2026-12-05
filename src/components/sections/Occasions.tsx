import { images } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { Photo } from "@/components/ui/Photo";
import { Section, sectionTitle } from "@/components/ui/Section";
import { gridDelay } from "@/lib/stagger";

export function Occasions() {
  return (
    <Section className="pt-0">
      <div className="wrap">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Eyebrow fade>Made for</Eyebrow>
          <h2 className={`fade max-w-[18ch] ${sectionTitle}`}>
            Family gatherings, wedding stays &amp; quiet pilgrimages
          </h2>
          <p className="fade max-w-[48ch] text-gd-espresso">
            Whole homes for the people you travel with, whether that’s a wedding party of twenty or just the two
            of you.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {images.occasions.map((slot, i) => (
            <Photo
              key={slot.src}
              src={slot.src}
              alt={slot.alt}
              sizes="(min-width: 640px) 33vw, 100vw"
              className="fade aspect-[4/5]"
              style={gridDelay(i)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
