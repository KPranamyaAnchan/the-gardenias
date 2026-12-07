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
        {/* One row of reels that scrolls sideways (swipe, trackpad or shift + wheel) */}
        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 [scrollbar-color:var(--color-gd-tint)_transparent] [scrollbar-width:thin]">
          {occasionVideos.map((v, i) => (
            <Video
              key={v.src}
              src={v.src}
              label={v.label}
              className="fade aspect-[9/16] w-[46vw] max-w-[220px] shrink-0 snap-start sm:w-[220px]"
              style={gridDelay(i)}
            />
          ))}
        </div>
      </div>
    </Section>
  );
}
