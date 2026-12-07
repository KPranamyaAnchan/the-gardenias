import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { CSSProperties } from "react";
import { withBasePath } from "@/lib/basePath";

type Props = {
  /** Path inside /public, e.g. "/images/hero.jpg". */
  src?: string;
  alt?: string;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
  preload?: boolean;
  /** Gently expand the photo on hover (default on). */
  hoverZoom?: boolean;
};

/** True when the file exists in /public at build time (static export). */
export function hasPublicFile(src?: string): src is string {
  if (!src) return false;
  return fs.existsSync(path.join(process.cwd(), "public", src));
}

/**
 * Image slot from the design. Renders the photo when its file exists in
 * /public, otherwise the plain striped placeholder from the export.
 * Server component: it checks the file system during the build.
 */
export function Photo({ src, alt = "", className = "", style, sizes = "100vw", preload, hoverZoom = true }: Props) {
  if (hasPublicFile(src)) {
    return (
      <div className={`ph ${hoverZoom ? "zoom" : ""} ${className}`} style={style}>
        <Image
          src={withBasePath(src)}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      </div>
    );
  }
  return <div className={`ph ${className}`} style={style} />;
}
