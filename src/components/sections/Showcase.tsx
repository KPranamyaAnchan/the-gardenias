import { images } from "@/content/site";
import { Photo } from "@/components/ui/Photo";
import { gridDelay } from "@/lib/stagger";

export function Showcase() {
  return (
    <section id="gallery" className="pb-12 scroll-mt-20">
      <div className="wrap">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {images.showcase.map((slot, i) => (
            <Photo
              key={slot.src}
              src={slot.src}
              alt={slot.alt}
              sizes={slot.wide ? "(min-width: 1200px) 1136px, 100vw" : "(min-width: 640px) 50vw, 100vw"}
              className={`fade overflow-hidden rounded-[14px] ${
                slot.wide ? "aspect-video sm:col-span-full sm:aspect-[21/9]" : "aspect-video sm:aspect-[4/3]"
              }`}
              style={gridDelay(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
