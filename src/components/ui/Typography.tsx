import type { CSSProperties, ReactNode } from "react";

const eyebrowTones = {
  deep: "text-gd-deep",
  sand: "text-gd-sand",
  tint: "text-gd-tint",
} as const;

type EyebrowProps = {
  children: ReactNode;
  tone?: keyof typeof eyebrowTones;
  fade?: boolean;
  style?: CSSProperties;
};

/** Small uppercase label above headings. */
export function Eyebrow({ children, tone = "deep", fade = false, style }: EyebrowProps) {
  return (
    <span
      className={`text-[11px] tracking-[.28em] uppercase font-normal ${eyebrowTones[tone]} ${fade ? "fade" : ""}`}
      style={style}
    >
      {children}
    </span>
  );
}

/** Monospace "REPLACE" marker for copy still to be supplied. */
export function ReplaceTag({ onDark = false }: { onDark?: boolean }) {
  return (
    <span
      className={`inline-block font-code text-[10px] tracking-[.04em] px-1.5 py-0.5 align-middle ${
        onDark ? "bg-[rgba(250,243,239,.12)] text-gd-sand" : "bg-gd-sand text-gd-deep"
      }`}
    >
      REPLACE
    </span>
  );
}

/** The single caramel hairline used as a divider. */
export function Hairline({ className = "" }: { className?: string }) {
  return <span className={`block w-14 h-px bg-gd-caramel ${className}`} />;
}
