import fs from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import { withBasePath } from "@/lib/basePath";
import { VideoPlayer } from "./VideoPlayer";

type Props = {
  /** Path inside /public, e.g. "/videos/occasion-1.mp4". */
  src: string;
  /** Short description for screen readers. */
  label: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * Looping video slot. Plays like a moving photo (muted, inline) with a small
 * mute / unmute button. Until the file exists in /public it shows the striped placeholder.
 * Server component: it checks the file system during the build.
 */
export function Video({ src, label, className = "", style }: Props) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", src));
  return (
    // Black behind a real video until its first frame arrives; the striped placeholder only when the file is missing.
    <div className={`ph zoom ${className}`} style={exists ? { ...style, background: "#000" } : style}>
      {exists && <VideoPlayer src={withBasePath(src)} label={label} />}
    </div>
  );
}
