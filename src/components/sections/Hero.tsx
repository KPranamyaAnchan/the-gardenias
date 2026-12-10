import type { ReactNode } from "react";
import { images, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Typography";
import { Photo } from "@/components/ui/Photo";
import { heroDelay } from "@/lib/stagger";

const icon = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" className="size-[22px] fill-none stroke-current [stroke-width:1.3]" aria-hidden="true">
    {d}
  </svg>
);

/** Quick facts in the strip along the bottom of the hero. */
const facts = [
  {
    title: "Five private homes",
    text: "Villas, a farmstay, a cottage and an apartment",
    icon: icon(<path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5M10 20v-5h4v5" />),
  },
  {
    title: "Pools & lawns",
    text: "Private pools at Lavender, Magnolia and Rosewood",
    icon: icon(<path d="M3 17c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M8 14V5.5a1.5 1.5 0 0 1 3 0M16 14V5.5a1.5 1.5 0 0 1 3 0M8 8h8M8 11h8" />),
  },
  {
    title: "The Golden Temple",
    text: "About ten minutes from our homes",
    icon: icon(<path d="M12 3v2M8.5 10a3.5 3.5 0 0 1 7 0M7 10h10v3H7zM5 13h14v7H5zM10 20v-4h4v4M3 20h18" />),
  },
  {
    title: "Personally hosted",
    text: "Every booking confirmed by our team",
    icon: icon(<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20.5a7.5 7.5 0 0 1 15 0" />),
  },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen min-h-svh flex-col pt-[120px] text-gd-bg before:absolute before:inset-0 before:z-[1] before:bg-[linear-gradient(to_top,rgba(0,0,0,.6)_0%,rgba(0,0,0,.15)_55%,rgba(0,0,0,.25)_100%)] before:content-['']"
    >
      <Photo src={images.hero.src} alt={images.hero.alt} className="hero-zoom absolute inset-0 bg-gd-deep" hoverZoom={false} preload />
      {/* Even black tint over the whole photo so the text reads clearly */}
      <div aria-hidden="true" className="absolute inset-0 z-[1] bg-black/30" />
      <div className="wrap relative z-[2] flex flex-1 flex-col items-center justify-center gap-6 pb-12 text-center desk:pb-16">
        <Eyebrow tone="sand" fade style={heroDelay(0)}>
          Boutique villas · Amritsar
        </Eyebrow>
        <h1 className="fade text-gd-bg text-[clamp(34px,5.4vw,64px)] leading-[1.05]" style={heroDelay(1)}>
          Stay · Unwind · Belong
        </h1>
        <p className="fade max-w-[46ch] text-[16px] text-gd-sand sm:text-[17px]" style={heroDelay(2)}>
          Private villas and short stays in a quiet corner of Amritsar, ten minutes from the Golden Temple.
        </p>
        <div className="fade mt-2 flex flex-wrap justify-center gap-3" style={heroDelay(3)}>
          <Button href="#stays" variant="solid-on-dark">
            View our stays
          </Button>
          <Button href={whatsappHref} variant="ghost">
            Enquire on WhatsApp
          </Button>
        </div>
      </div>

      {/* Fact strip, half over the photo: the page colour fills the lower half behind it */}
      <div className="relative z-[3] before:absolute before:inset-x-0 before:bottom-0 before:h-1/2 before:bg-gd-bg before:content-['']">
        <div className="wrap relative">
        <ul className="fade grid grid-cols-2 overflow-hidden rounded-[14px] bg-gd-bg text-gd-text shadow-[0_24px_60px_-24px_rgba(0,0,0,.45)] desk:grid-cols-4" style={heroDelay(4)}>
          {facts.map((f, i) => (
            <li
              key={f.title}
              className={`flex flex-col gap-2 px-4 py-5 sm:px-6 desk:px-7 desk:py-7 ${i % 2 ? "border-l border-gd-tint" : ""} ${i > 1 ? "border-t border-gd-tint desk:border-t-0" : ""} ${i === 2 ? "desk:border-l" : ""}`}
            >
              <span className="text-gd-caramel">{f.icon}</span>
              <span className="font-display text-[17px] leading-tight text-gd-espresso sm:text-[19px]">{f.title}</span>
              <span className="text-[13px] leading-[1.45] text-gd-muted sm:text-[14px]">{f.text}</span>
            </li>
          ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
