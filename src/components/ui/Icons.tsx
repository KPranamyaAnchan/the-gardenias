import type { WhyIcon } from "@/content/site";

export function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

export function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function ArrowIcon({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[18px] stroke-current fill-none [stroke-width:1.2]"
      aria-hidden="true"
    >
      <path d={direction === "prev" ? "M20 12H4M10 6l-6 6 6 6" : "M4 12h16M14 6l6 6-6 6"} />
    </svg>
  );
}

const whyPaths: Record<WhyIcon, React.ReactNode> = {
  home: (
    <>
      <path d="M6 32V16L18 6l12 10v16" />
      <path d="M14 32v-9h8v9" />
    </>
  ),
  pin: (
    <>
      <circle cx="18" cy="15" r="6" />
      <path d="M18 31s-10-8.5-10-16a10 10 0 0 1 20 0c0 7.5-10 16-10 16z" />
    </>
  ),
  leaf: (
    <>
      <path d="M18 30c0-8 0-12 0-16" />
      <path d="M18 14c-6 0-9-4-9-9 5 0 9 3 9 9z" />
      <path d="M18 20c5 0 8-3 8-8-4 0-8 3-8 8z" />
      <path d="M8 30h20" />
    </>
  ),
  cup: (
    <>
      <path d="M7 14h18v6a9 9 0 0 1-18 0z" />
      <path d="M25 16h2a3 3 0 0 1 0 6h-2.5" />
      <path d="M12 6v4M16 5v5M20 6v4" />
    </>
  ),
};

export function WhyIconSvg({ name }: { name: WhyIcon }) {
  return (
    <svg
      viewBox="0 0 36 36"
      className="size-9 stroke-gd-espresso fill-none [stroke-width:1]"
      aria-hidden="true"
    >
      {whyPaths[name]}
    </svg>
  );
}

export function InstagramIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" stroke="none" />
    </svg>
  );
}
