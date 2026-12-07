import { Video } from "@/components/ui/Video";
import { gridDelay } from "@/lib/stagger";

/** One row of 9:16 reels that scrolls sideways (swipe, trackpad or shift + wheel), no scrollbar. */
export function VideoRow({ videos }: { videos: { src: string; label: string }[] }) {
  return (
    <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {videos.map((v, i) => (
        <Video
          key={v.src}
          src={v.src}
          label={v.label}
          className="fade aspect-[9/16] w-[46vw] max-w-[220px] shrink-0 snap-start rounded-[14px] sm:w-[220px]"
          style={gridDelay(i)}
        />
      ))}
    </div>
  );
}
