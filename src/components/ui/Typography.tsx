import type { CSSProperties, ReactNode } from "react";

const eyebrowTones = {
  dark: "text-gd-espresso",
  sand: "text-gd-sand",
  tint: "text-gd-tint",
} as const;

type EyebrowProps = {
  children: ReactNode;
  tone?: keyof typeof eyebrowTones;
  fade?: boolean;
  style?: CSSProperties;
};

/**
 * Small uppercase label above headings. 14px text in an 18.7px line box
 * (the design's original 11px × 1.7), so the larger size adds no height.
 */
export function Eyebrow({ children, tone = "dark", fade = false, style }: EyebrowProps) {
  return (
    <span
      className={`text-[14px] leading-[18.7px] tracking-[.28em] uppercase font-normal ${eyebrowTones[tone]} ${fade ? "fade" : ""}`}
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
