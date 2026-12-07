import { images, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Typography";
import { Photo } from "@/components/ui/Photo";
import { heroDelay } from "@/lib/stagger";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen min-h-svh items-center pt-[120px] text-gd-bg before:absolute before:inset-0 before:z-[1] before:bg-[linear-gradient(to_top,rgba(62,42,37,.78)_0%,rgba(62,42,37,.25)_55%,rgba(62,42,37,.35)_100%)] before:content-['']"
    >
      <Photo
        src={images.hero.src}
        alt={images.hero.alt}
        className="absolute inset-0 bg-gd-deep"
        preload
      />
      {/* Even dark brown tint over the whole photo so the text reads clearly */}
      <div aria-hidden="true" className="absolute inset-0 z-[1] bg-gd-text/50" />
      <div className="wrap relative z-[2] flex flex-col items-center gap-6 pb-[72px] text-center desk:pb-[110px]">
        <Eyebrow tone="sand" fade style={heroDelay(0)}>
          Boutique villas · Amritsar
        </Eyebrow>
        <h1 className="fade text-gd-bg text-[clamp(34px,7vw,68px)]" style={heroDelay(1)}>
          Stay · Unwind · Belong
        </h1>
        <p className="fade max-w-[44ch] text-[18px] text-gd-sand" style={heroDelay(2)}>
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
    </section>
  );
}
