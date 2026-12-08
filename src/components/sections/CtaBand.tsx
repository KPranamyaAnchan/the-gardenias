import { contact, whatsappHref } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Eyebrow } from "@/components/ui/Typography";

/** Closing call to action. `title` lets a page use its own line. */
export function CtaBand({ title = "Tell us your dates. We’ll find your flower." }: { title?: string }) {
  return (
    <section className="py-15 text-center desk:py-21">
      <div className="wrap flex flex-col items-center gap-5">
        <Eyebrow fade>Plan your stay</Eyebrow>
        <h2 className="fade max-w-[16ch] text-[clamp(30px,5.5vw,48px)]">
          {title}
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
