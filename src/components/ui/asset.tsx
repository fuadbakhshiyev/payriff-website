import Image from "next/image";
import type { CSSProperties } from "react";

/** Decorative image stretched to an explicitly sized, positioned slot. */
export function Layer({
  src,
  className = "",
  style,
  sizes = "50vw",
}: {
  src: string;
  className?: string;
  style?: CSSProperties;
  sizes?: string;
}) {
  return (
    <span aria-hidden className={`pointer-events-none absolute block ${className}`} style={style}>
      <Image src={src} alt="" fill sizes={sizes} />
    </span>
  );
}
