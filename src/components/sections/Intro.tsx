import { Eyebrow, Hairline } from "@/components/ui/Typography";

export function Intro() {
  return (
    <section id="about" className="pt-15 pb-[54px] text-center scroll-mt-20">
      <div className="wrap flex max-w-[760px] flex-col items-center gap-[22px]">
        <Eyebrow fade>Welcome</Eyebrow>
        <h2 className="fade italic text-[clamp(30px,5.4vw,46px)]">A slower Amritsar, kept for you</h2>
        <p className="fade max-w-[56ch] text-[18px] text-gd-espresso">
          The Gardenias is a small family of homes, each with its own garden, its own character and its own
          flower. Come for the Golden Temple and the food; stay for the birdsong, the long breakfasts and the
          quiet.
        </p>
        <Hairline className="fade" />
      </div>
    </section>
  );
}
