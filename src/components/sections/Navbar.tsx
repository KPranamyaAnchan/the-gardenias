"use client";

import { useEffect, useState } from "react";
import { allStaysHref, navLinks, stayHref, stays } from "@/content/site";
import { withBasePath } from "@/lib/basePath";

/** Stays dropdown entries: every stay (its card on the All stays page), then "All properties". */
const stayMenu = [
  ...stays.map((st) => ({ label: st.name, href: stayHref(st.slug) })),
  { label: "All properties", href: allStaysHref },
];

/** Root-relative links get the deployment prefix; in-page "#..." links stay as they are. */
const href = (h: string) => (h.startsWith("/") ? withBasePath(h) : h);
import { Logo } from "@/components/ui/Logo";

/** `solid`: always use the light bar (pages without a dark hero). */
export function Navbar({ solid: alwaysSolid = false }: { solid?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = alwaysSolid || scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-400 ${
        solid ? "bg-gd-bg text-gd-text" : "text-gd-bg"
      } ${scrolled || alwaysSolid ? "border-gd-tint" : "border-transparent"}`}
    >
      <div className="wrap flex items-center justify-between h-[68px] desk:h-20">
        <a href={href("/#home")} aria-label="The Gardenias — home" className="text-inherit hover:text-inherit">
          <Logo className={`w-28 desk:w-[132px] ${solid ? "text-gd-espresso" : ""}`} />
        </a>

        <nav className="hidden desk:flex gap-9 text-[11px] tracking-[.24em] uppercase font-normal">
          {navLinks.map((l) =>
            l.label === "Stays" ? (
              <div key={l.label} className="group relative">
                <a
                  href={href(l.href)}
                  aria-haspopup="true"
                  className="inline-flex items-center gap-1.5 text-inherit transition-colors duration-300 hover:text-gd-caramel group-focus-within:text-gd-caramel group-hover:text-gd-caramel"
                >
                  {l.label}
                  <svg viewBox="0 0 10 6" className="w-2 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
                    <path d="m1 1 4 4 4-4" />
                  </svg>
                </a>
                <div className="invisible absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 transition-[opacity,visibility] duration-300 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="min-w-[220px] rounded-[12px] border border-gd-tint bg-gd-bg py-2 text-[14px] tracking-normal normal-case text-gd-text shadow-[0_12px_32px_rgba(62,42,37,.12)]">
                    {stayMenu.map((m, i) => (
                      <li key={m.label} className={i === stayMenu.length - 1 ? "mt-1 border-t border-gd-tint pt-1" : ""}>
                        <a
                          href={href(m.href)}
                          className={`block px-5 py-2.5 text-gd-text transition-colors hover:bg-gd-sand hover:text-gd-text ${
                            i === stayMenu.length - 1 ? "text-[11px] tracking-[.24em] uppercase" : ""
                          }`}
                        >
                          {m.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <a
                key={l.label}
                href={href(l.href)}
                className="text-inherit transition-colors duration-300 hover:text-gd-caramel"
              >
                {l.label}
              </a>
            ),
          )}
        </nav>

        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
          className="desk:hidden size-11 flex flex-col justify-center items-end gap-1.5"
        >
          <i
            className={`block h-px w-6 bg-current transition-[transform,opacity] duration-300 ${
              open ? "[transform:translateY(3.5px)_rotate(45deg)]" : ""
            }`}
          />
          <i
            className={`block h-px bg-current transition-[transform,opacity] duration-300 ${
              open ? "w-6 [transform:translateY(-3.5px)_rotate(-45deg)]" : "w-4"
            }`}
          />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`desk:hidden grid transition-[grid-template-rows] duration-400 bg-gd-bg text-gd-text ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-1 pt-2 px-5 pb-7">
            {navLinks.map((l) => (
              <li
                key={l.label}
                className="font-display text-[24px] text-gd-espresso py-1.5 border-b border-gd-tint [font-synthesis:none]"
              >
                <a
                  href={href(l.href)}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="block text-inherit hover:text-inherit"
                >
                  {l.label}
                </a>
                {l.label === "Stays" && (
                  <ul className="flex flex-col gap-1 pt-1 pb-2 pl-4 font-body text-[16px] text-gd-muted">
                    {stayMenu.map((m) => (
                      <li key={m.label}>
                        <a
                          href={href(m.href)}
                          tabIndex={open ? 0 : -1}
                          onClick={() => setOpen(false)}
                          className="block py-1 text-inherit hover:text-gd-text"
                        >
                          {m.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
