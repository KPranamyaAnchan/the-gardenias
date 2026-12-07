import { testimonialVideos } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { Section, sectionTitle } from "@/components/ui/Section";
import { VideoRow } from "@/components/ui/VideoRow";

/** Guest testimonial reels (tap the speaker button to hear them). */
export function GuestStories() {
  return (
    <Section>
      <div className="wrap">
        <div className="mb-8 flex flex-col items-center gap-4 text-center">
          <Eyebrow fade>Guest Stories</Eyebrow>
          <h2 className={`fade max-w-[18ch] ${sectionTitle}`}>Voices from our villas</h2>
        </div>
        <VideoRow videos={testimonialVideos} />
      </div>
    </Section>
  );
}
