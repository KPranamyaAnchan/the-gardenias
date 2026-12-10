import type { ReactNode } from "react";

/** Form field look shared by the enquiry form and the stay booking card. */
export const fieldInput =
  "min-h-12 w-full rounded-[8px] border border-gd-tint bg-gd-bg px-3.5 text-[15px] text-gd-text transition-colors focus:border-gd-espresso focus:outline-none";

/** Select with the design's small chevron (a neutral grey that reads on both themes). */
export const fieldSelect = `${fieldInput} gd-select pr-9`;

export function Field({ label, htmlFor, className = "", children }: { label: string; htmlFor: string; className?: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className="text-[11px] tracking-[.24em] uppercase font-normal text-gd-muted">
        {label}
      </label>
      {children}
    </div>
  );
}
