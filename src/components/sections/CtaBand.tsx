import { contact, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Photo } from "@/components/ui/Photo";
import { Eyebrow } from "@/components/ui/Typography";

/** Closing call to action: a photo beside the line and buttons. `title` lets a page use its own line. */
export function CtaBand({
  title = "Tell us your dates. We’ll find your flower.",
  image = { src: "/images/rosewood-villa.jpg", alt: "Rosewood Villa with its rose mural, pool and garden seating" },
}: {
  title?: string;
  image?: { src: string; alt: string };
}) {
  return (
    <section className="py-12 desk:py-[72px]">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[14px] bg-gd-sand desk:grid-cols-[minmax(0,6fr)_minmax(0,7fr)]">
          <Photo src={image.src} alt={image.alt} sizes="(min-width: 1000px) 560px, 100vw" className="fade aspect-[4/3] desk:aspect-auto desk:min-h-[400px]" />
          <div className="flex flex-col items-start justify-center gap-5 px-[22px] py-10 sm:px-10 desk:px-16 desk:py-14">
            <Eyebrow fade>Plan your stay</Eyebrow>
            <h2 className="fade max-w-[16ch] text-[clamp(26px,3.6vw,38px)]">{title}</h2>
            <div className="fade mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button href={whatsappHref} variant="solid">
                <WhatsAppIcon />
                WhatsApp us
              </Button>
              <Button href={`tel:${contact.phoneHref}`} variant="outline">
                <PhoneIcon />
                Call {contact.phoneDisplay}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
