import type { CSSProperties, ReactNode } from "react";

const eyebrowTones = {
  dark: "text-gd-espresso",
  sand: "text-gd-sand",
  tint: "text-gd-tint",
} as const;

/**
 * "lg" is larger text in the same 18.7px line box as "sm" (11px × 1.7),
 * so switching size does not move anything around it.
 */
const eyebrowSizes = {
  sm: "text-[11px]",
  lg: "text-[14px] leading-[18.7px]",
} as const;

type EyebrowProps = {
  children: ReactNode;
  tone?: keyof typeof eyebrowTones;
  size?: keyof typeof eyebrowSizes;
  fade?: boolean;
  style?: CSSProperties;
};

/** Small uppercase label above headings. */
export function Eyebrow({ children, tone = "dark", size = "sm", fade = false, style }: EyebrowProps) {
  return (
    <span
      className={`${eyebrowSizes[size]} tracking-[.28em] uppercase font-normal ${eyebrowTones[tone]} ${fade ? "fade" : ""}`}
      style={style}
    >
      {children}
    </span>
  );
}

/** The single caramel hairline used as a divider. */
export function Hairline({ className = "" }: { className?: string }) {
  return <span className={`block w-14 h-px bg-gd-caramel ${className}`} />;
}
