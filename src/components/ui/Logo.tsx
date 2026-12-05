/** "The Gardenias" wordmark, tinted with the current text colour. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="The Gardenias"
      className={`logo-mask block aspect-[512/175] ${className}`}
    />
  );
}
