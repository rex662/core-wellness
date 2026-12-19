import type { CSSProperties } from "react";

/** Renders an SVG from /public/icons tinted with currentColor. Size defaults to the asset's 24px. */
export function Icon({ name, size = 24, className = "" }: { name: string; size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      className={`icon ${className}`}
      style={{ width: size, height: size, "--icon": `url(/icons/${name}.svg)` } as CSSProperties}
    />
  );
}
