import { whyItems } from "@/content/site";
import { Eyebrow } from "@/components/ui/Typography";
import { Photo } from "@/components/ui/Photo";
import { Section, SectionHead, sectionTitle } from "@/components/ui/Section";
import { gridDelay } from "@/lib/stagger";

type Item = (typeof whyItems)[number];

/** Soft rounded card with a pale gradient, as in the reference layout. */
const card =
  "fade flex rounded-[22px] bg-linear-to-br from-[#fffaf7] to-gd-sand p-2 shadow-[0_1px_0_rgba(104,75,59,.04)] [transition:opacity_.9s_ease,transform_.9s_ease,translate_.5s_ease,box-shadow_.5s_ease] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(104,75,59,.12)]";

function CardText({ item, className = "" }: { item: Item; className?: string }) {
  return (
    <div className={`flex flex-col items-center gap-2 px-5 py-6 text-center ${className}`}>
      <h3 className="text-[22px]">{item.title}</h3>
      <p className="max-w-[34ch] text-[16px] text-gd-espresso">{item.text}</p>
    </div>
  );
}

function CardPhoto({ item, className = "" }: { item: Item; className?: string }) {
  return (
    <Photo
      src={item.image.src}
      alt={item.image.alt}
      sizes="(min-width: 1000px) 560px, 100vw"
      className={`overflow-hidden rounded-[16px] bg-gd-tint ${className}`}
    />
  );
}

/**
 * Bento layout on desktop: tall card left, wide card top right, two cards
 * below it (text-first, then photo-first). Stacks photo-over-text on mobile.
 */
export function WhyStay() {
  const [tall, wide, left, right] = whyItems;
  return (
    <Section>
      <div className="wrap">
        <SectionHead centered>
          <Eyebrow fade>Why stay with us</Eyebrow>
          <h2 className={`fade ${sectionTitle}`}>Small, private, looked after</h2>
        </SectionHead>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 desk:grid-cols-3">
          {/* Tall: photo on top, text below */}
          <div className={`${card} flex-col desk:row-span-2`} style={gridDelay(0)}>
            <CardPhoto item={tall} className="aspect-[4/3] desk:aspect-auto desk:min-h-[320px] desk:flex-1" />
            <CardText item={tall} />
          </div>

          {/* Wide: photo left, text right */}
          <div className={`${card} flex-col desk:col-span-2 desk:flex-row`} style={gridDelay(1)}>
            <CardPhoto item={wide} className="aspect-[4/3] desk:aspect-[2/1] desk:w-[58%] desk:shrink-0" />
            <CardText item={wide} className="justify-center desk:flex-1" />
          </div>

          {/* Small: text on top, photo below (photo first on mobile) */}
          <div className={`${card} flex-col-reverse desk:flex-col`} style={gridDelay(2)}>
            <CardText item={left} />
            <CardPhoto item={left} className="aspect-[4/3] desk:aspect-auto desk:min-h-[200px] desk:flex-1" />
          </div>

          {/* Small: photo on top, text below */}
          <div className={`${card} flex-col`} style={gridDelay(3)}>
            <CardPhoto item={right} className="aspect-[4/3] desk:aspect-auto desk:min-h-[200px] desk:flex-1" />
            <CardText item={right} />
          </div>
        </div>
      </div>
    </Section>
  );
}
