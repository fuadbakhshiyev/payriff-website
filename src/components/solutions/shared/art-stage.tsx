import type { CSSProperties, ReactNode } from "react";

/**
 * Holds an illustration drawn at its desktop Figma size and scales it down on smaller cards.
 * `scale` is the phone scale: mobile Figma width / desktop Figma width.
 */
export function ArtStage({
  width,
  height,
  scale,
  mid = Math.max(scale, 0.75),
  className = "",
  children,
}: {
  width: number;
  height: number;
  scale: number;
  /** Scale between 1024 and 1279px. */
  mid?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`absolute top-1/2 left-1/2 shrink-0 [--s:var(--s-phone)] lg:[--s:var(--s-mid)] xl:[--s:1] ${className}`}
      style={
        {
          width,
          height,
          "--s-phone": scale,
          "--s-mid": mid,
          transform: "translate(-50%, -50%) scale(var(--s))",
        } as CSSProperties
      }
    >
      {children}
    </div>
  );
}
