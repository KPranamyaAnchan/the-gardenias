import type { ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";
import { heroDelay } from "@/lib/stagger";
import type { ImageSlot } from "@/content/site";

/**
 * Full-height photo hero for inner pages (About, stay pages), with the same black
 * overlay as the homepage hero. `top` sits above the title (eyebrow or breadcrumb).
 */
export function PageHero({
  image,
  top,
  title,
  children,
}: {
  image: ImageSlot;
  top: ReactNode;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative flex h-svh min-h-[600px] items-end overflow-hidden text-gd-bg">
      <Photo src={image.src} alt={image.alt} preload hoverZoom={false} className="hero-zoom !absolute inset-0" />
      <div
        className="absolute inset-0 z-[1] bg-black/30 bg-[linear-gradient(to_top,rgba(0,0,0,.6)_0%,rgba(0,0,0,.15)_55%,rgba(0,0,0,.25)_100%)]"
        aria-hidden="true"
      />
      <div className="wrap relative z-[2] flex flex-col gap-5 pb-16 desk:pb-24">
        <div className="fade" style={heroDelay(0)}>
          {top}
        </div>
        <h1 className="fade max-w-[16ch] text-[clamp(36px,6.5vw,68px)] leading-none text-gd-bg" style={heroDelay(1)}>
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
