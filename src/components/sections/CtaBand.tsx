import { contact, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Eyebrow } from "@/components/ui/Typography";

export function CtaBand() {
  return (
    <section className="py-24 text-center desk:py-[140px]">
      <div className="wrap flex flex-col items-center gap-5">
        <Eyebrow fade>Plan your stay</Eyebrow>
        <h2 className="fade max-w-[16ch] text-[clamp(36px,7vw,60px)]">
          Tell us your dates. We’ll find your flower.
        </h2>
        <div className="fade mt-3 flex w-full max-w-[320px] flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center">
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
    </section>
  );
}
