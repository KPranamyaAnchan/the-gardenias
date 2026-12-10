import type { ComponentProps, ReactNode } from "react";

type Variant = "solid" | "solid-on-dark" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-[8px] min-h-12 px-7 text-[12px] tracking-[.22em] uppercase font-normal transition-[background-color,color,border-color,translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(0,0,0,.12)] [&_svg]:size-[18px]";

const variants: Record<Variant, string> = {
  solid:
    "bg-gd-espresso text-gd-bg border border-gd-espresso hover:bg-gd-text hover:text-gd-bg hover:border-gd-text",
  // Solid button placed on a dark photo (hero): inverts to light on hover.
  "solid-on-dark":
    "bg-gd-espresso text-gd-bg border border-gd-espresso hover:bg-gd-bg hover:text-gd-espresso hover:border-gd-bg",
  outline:
    "border border-gd-espresso text-gd-espresso hover:bg-gd-espresso hover:text-gd-bg",
  ghost:
    "border border-current text-inherit hover:bg-gd-bg hover:text-gd-espresso hover:border-gd-bg",
};

type Props = {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

/** Call-to-action styled as in the design. Renders a link (anchor or external). */
export function Button({ href, variant = "solid", className = "", children, ...rest }: Props) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
