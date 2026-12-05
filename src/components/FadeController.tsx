"use client";

import { useEffect } from "react";

/**
 * Adds the `in` class to every `.fade` element as it scrolls into view,
 * matching the export's single IntersectionObserver (threshold 0.12).
 * Stagger delays are set inline by each section.
 */
export function FadeController() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".fade").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

