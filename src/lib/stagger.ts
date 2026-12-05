import type { CSSProperties } from "react";

/** Stagger used by the export's grids: (index % 3) × 100ms. */
export const gridDelay = (index: number): CSSProperties => ({
  transitionDelay: `${(index % 3) * 100}ms`,
});

/** Stagger used in the hero: each fade element 120ms after the previous. */
export const heroDelay = (index: number): CSSProperties => ({
  transitionDelay: `${index * 120}ms`,
});
