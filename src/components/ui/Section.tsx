import type { ReactNode } from "react";

/** Standard section rhythm from the design: 80px vertical padding, 120px on desktop. */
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
    <section id={id} className={`py-16 desk:py-24 ${className}`}>
      {children}
    </section>
  );
}

/** Eyebrow + heading block. Stacks on mobile; on desktop sits in a row, bottom-aligned. */
export function SectionHead({ centered = false, children }: { centered?: boolean; children: ReactNode }) {
  return (
    <div
      className={`mb-8 flex flex-col gap-3 desk:flex-row ${
        centered ? "items-center justify-center text-center" : "desk:items-end desk:justify-between"
      }`}
    >
      <div className={`flex flex-col gap-3 ${centered ? "items-center" : ""}`}>{children}</div>
    </div>
  );
}

export const sectionTitle = "text-[clamp(34px,6vw,52px)]";
