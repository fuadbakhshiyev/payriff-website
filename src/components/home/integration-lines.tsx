import type { CSSProperties } from "react";

/** The five Figma connectors, in the 455×348 frame of integration.webp, with the circle each one reaches. */
const lines = [
  { d: "M75 175H170.5A72.5 72.5 0 0 0 243 102.5A72.5 72.5 0 0 1 315.5 30H395", y: 30 },
  { d: "M75 175H199.5A36.5 36.5 0 0 0 236 138.5A36.5 36.5 0 0 1 272.5 102H395", y: 102 },
  { d: "M75 175H395", y: 174 },
  { d: "M75 175H198A35.5 35.5 0 0 1 233.5 210.5A35.5 35.5 0 0 0 269 246H395", y: 246 },
  { d: "M75 175H167.5A71.5 71.5 0 0 1 239 246.5A71.5 71.5 0 0 0 310.5 318H395", y: 318 },
];
const R = 29.5;

/** Stacked slices, long and faint to short and bright: together a beam with a soft head and a fading tail. */
const slices = Array.from({ length: 9 }, (_, i) => ({
  length: 0.4 * (1 - i / 9) ** 1.35,
  lead: 0.045 * (1 - i / 8),
  opacity: 0.09 + 0.035 * i,
}));

function Slice({ length, lead }: { length: number; lead: number }) {
  // pathLength evens out the lengths, so all five beams leave and arrive together.
  return lines.map(({ d }) => (
    <path
      key={d}
      d={d}
      pathLength={1}
      className="beam"
      style={{ "--beam-length": `${length}px`, "--beam-lead": `${lead}px` } as CSSProperties}
    />
  ));
}

/** Light leaves the Payriff node, runs through the connectors, circles every service and ripples out. */
export function IntegrationLines() {
  return (
    <svg aria-hidden viewBox="0 0 455 348" fill="none" className="absolute inset-0 size-full overflow-visible">
      <defs>
        <filter id="beam-glow" filterUnits="userSpaceOnUse" x="-45" y="-45" width="545" height="438">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>

      <circle cx={36} cy={175} r={36} className="beam-hub" stroke="#4dbdc6" />

      <g className="beam-after" stroke="#4dbdc6" strokeWidth={1}>
        {lines.map(({ d }) => (
          <path key={d} d={d} />
        ))}
      </g>

      <g filter="url(#beam-glow)" stroke="#4dbdc6" strokeWidth={5}>
        {[slices[1], slices[4], slices[6]].map((slice) => (
          <g key={slice.length} opacity={0.32}>
            <Slice {...slice} />
          </g>
        ))}
        {lines.map(({ y }) => (
          <circle key={y} cx={425} cy={y} r={R} className="beam-ring-glow" />
        ))}
      </g>

      <g strokeWidth={1.5} stroke="#8fdbe1">
        {slices.map((slice) => (
          <g key={slice.length} opacity={slice.opacity}>
            <Slice {...slice} />
          </g>
        ))}
      </g>

      {lines.map(({ y }) => (
        <g key={y} stroke="#7fd0d7" strokeWidth={1.2}>
          <circle cx={425} cy={y} r={R} className="beam-ripple" />
          <path d={`M${425 - R} ${y}a${R} ${R} 0 0 1 ${2 * R} 0`} pathLength={1} className="beam-ring" />
          <path d={`M${425 - R} ${y}a${R} ${R} 0 0 0 ${2 * R} 0`} pathLength={1} className="beam-ring" />
        </g>
      ))}
    </svg>
  );
}
