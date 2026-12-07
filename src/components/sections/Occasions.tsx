import { occasionVideos } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { Video } from "@/components/ui/Video";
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
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {occasionVideos.map((v, i) => (
            <Video
              key={v.src}
              src={v.src}
              label={v.label}
              className="fade aspect-[9/16]"
              style={gridDelay(i % 3)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
