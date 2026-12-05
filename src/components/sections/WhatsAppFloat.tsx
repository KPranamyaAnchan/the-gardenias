import { whatsappHref } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-[18px] bottom-[18px] z-[60] flex size-14 items-center justify-center rounded-full bg-gd-espresso text-gd-bg shadow-[0_8px_24px_rgba(62,42,37,.25)] transition-[transform,background-color] duration-300 hover:[transform:translateY(-2px)] hover:bg-gd-text hover:text-gd-bg desk:right-7 desk:bottom-7 desk:size-[60px]"
    >
      <WhatsAppIcon className="size-[26px]" />
    </a>
  );
}
