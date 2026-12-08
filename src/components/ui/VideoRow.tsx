import { Video } from "@/components/ui/Video";

/**
 * One row of 9:16 reels that scrolls sideways (swipe, trackpad or shift + wheel), no scrollbar.
 * The fade-in sits on the row, not on each reel: a reel sliding up inside the
 * scroller would make the row taller than its reels and let it scroll up and down.
 */
export function VideoRow({ videos }: { videos: { src: string; label: string }[] }) {
  return (
    <div className="fade flex snap-x snap-mandatory gap-3 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {videos.map((v) => (
        <Video
          key={v.src}
          src={v.src}
          label={v.label}
          className="aspect-[9/16] w-[46vw] max-w-[220px] shrink-0 snap-start rounded-[14px] sm:w-[220px]"
        />
      ))}
    </div>
  );
}
