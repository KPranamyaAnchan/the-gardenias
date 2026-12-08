import type { ReactNode } from "react";

/** Standard section rhythm from the design: 48px vertical padding, 72px on desktop. */
export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`py-12 desk:py-[72px] ${className}`}>
      {children}
    </section>
  );
}

/**
 * Eyebrow + heading block. Stacks on mobile; on desktop sits in a row, bottom-aligned.
 * `tight` halves the space below it (32px -> 16px).
 */
export function SectionHead({
  centered = false,
  tight = false,
  children,
}: {
  centered?: boolean;
  tight?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`${tight ? "mb-4" : "mb-8"} flex flex-col gap-3 desk:flex-row ${
        centered ? "items-center justify-center text-center" : "desk:items-end desk:justify-between"
      }`}
    >
      <div className={`flex flex-col gap-3 ${centered ? "items-center" : ""}`}>{children}</div>
    </div>
  );
}

export const sectionTitle = "text-[clamp(26px,3.4vw,36px)]";
