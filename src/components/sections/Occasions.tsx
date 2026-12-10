import { occasionVideos } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { Section, sectionTitle } from "@/components/ui/Section";
import { VideoRow } from "@/components/ui/VideoRow";

export function Occasions() {
  return (
    <Section className="pt-14 sm:pt-0">
      <div className="wrap">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Eyebrow fade>Made for</Eyebrow>
          <h2 className={`fade max-w-[18ch] ${sectionTitle}`}>
            Family gatherings, wedding stays &amp; quiet pilgrimages
          </h2>
        </div>
        <VideoRow videos={occasionVideos} />
      </div>
    </Section>
  );
}
