"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-400 ${
        solid ? "bg-gd-bg text-gd-text" : "text-gd-bg"
      } ${scrolled ? "border-gd-tint" : "border-transparent"}`}
    >
      <div className="wrap flex items-center justify-between h-[68px] desk:h-20">
        <a href="#home" aria-label="The Gardenias — home" className="text-inherit hover:text-inherit">
          <Logo className={`w-28 desk:w-[132px] ${solid ? "text-gd-espresso" : ""}`} />
        </a>

        <nav className="hidden desk:flex gap-9 text-[11px] tracking-[.24em] uppercase font-normal">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-inherit transition-colors duration-300 hover:text-gd-caramel"
            >
              {l.label}
            </a>
          ))}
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
                className="font-display text-[28px] text-gd-espresso py-1.5 border-b border-gd-tint [font-synthesis:none]"
              >
                <a
                  href={l.href}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  className="block text-inherit hover:text-inherit"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
