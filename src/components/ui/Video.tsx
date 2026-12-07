import fs from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import { withBasePath } from "@/lib/basePath";

type Props = {
  /** Path inside /public, e.g. "/videos/occasion-1.mp4". */
  src: string;
  /** Short description for screen readers. */
  label: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * Silent looping video slot. Plays like a moving photo (muted, inline, no
 * controls). Until the file exists in /public it shows the striped placeholder.
 * Server component: it checks the file system during the build.
 */
export function Video({ src, label, className = "", style }: Props) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", src));
  return (
    <div className={`ph ${className}`} style={style}>
      {exists && (
        <video
          src={withBasePath(src)}
          aria-label={label}
          className="absolute inset-0 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      )}
    </div>
  );
}
