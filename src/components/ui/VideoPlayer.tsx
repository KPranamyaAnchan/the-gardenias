"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Looping inline video with a small mute / unmute toggle in the corner. Starts muted (needed for autoplay).
 * Loads and plays only while on screen, and pauses when scrolled away, so a page full of reels
 * does not download every video up front.
 */
export function VideoPlayer({ src, label }: { src: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    const next = !muted;
    // Only one video plays sound at a time: mute the others when unmuting this one.
    if (!next) {
      document.querySelectorAll<HTMLVideoElement>("video[data-sound]").forEach((other) => {
        if (other !== v && !other.muted) other.dispatchEvent(new Event("gd-mute"));
      });
    }
    v.muted = next;
    if (!next) void v.play();
    setMuted(next);
  };

  return (
    <>
      <video
        ref={(el) => {
          video.current = el;
          if (el && !el.dataset.sound) {
            el.dataset.sound = "";
            el.addEventListener("gd-mute", () => {
              el.muted = true;
              setMuted(true);
            });
          }
        }}
        src={src}
        aria-label={label}
        className="absolute inset-0 size-full bg-black object-cover"
        muted
        loop
        playsInline
        preload="none"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={muted ? `Unmute ${label}` : `Mute ${label}`}
        aria-pressed={!muted}
        className="absolute right-2.5 bottom-2.5 z-[1] flex size-8 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition-colors hover:bg-black/65"
      >
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor" />
          {muted ? (
            <path d="m16 9 5 6m0-6-5 6" />
          ) : (
            <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
          )}
        </svg>
      </button>
    </>
  );
}
