"use client";

import { useCycle } from "@/components/ui/use-cycle";
import css from "./contact.module.css";

/** A question, typing dots, an answer. Step 0 is the finished chat, which is what reduced motion shows. */
export function SalesScene() {
  const { ref, step } = useCycle<HTMLDivElement>(5, 1500);
  const answered = step < 3;
  const typing = step === 4;
  const answer = "absolute top-0 right-0 flex h-11 items-center rounded-[18px] rounded-br-[5px] bg-white px-4 text-night";
  return (
    <div ref={ref} className="flex h-full flex-col gap-3.5 px-9 pt-11 text-sm/5 font-medium">
      <p className="flex h-[46px] items-center self-start rounded-[18px] rounded-bl-[5px] border border-white/10 bg-white/8 px-4 whitespace-nowrap text-white/86">
        Can we accept Apple Pay in our store?
      </p>
      <div className="relative h-11">
        <p className={`${answer} transition duration-500 ease-out ${answered ? "" : "translate-y-2 opacity-0"}`}>Sure! Let’s set it up together.</p>
        <span className={`${answer} gap-1 transition-opacity duration-300 ${typing ? "" : "opacity-0"}`}>
          {[0, 1, 2].map((dot) => (
            <span key={dot} className={`${css.dot} size-1.5 rounded-full bg-night`} style={{ animationDelay: `${dot * 0.16}s` }} />
          ))}
        </span>
      </div>
    </div>
  );
}

/** The 24-hour dial: a light keeps travelling around the ticks (the ticks are the mask, the light turns behind it). */
export function SupportScene() {
  return (
    <div className="absolute top-0 left-1/2 h-[212px] w-[400px] -translate-x-1/2 overflow-hidden">
      <span className="absolute top-[-10px] left-[78px] size-[244px] rounded-full border border-white/7" />
      <span className={`${css.dial} absolute top-[21px] left-[109px] size-[182px] bg-white/20`}>
        <span className={`${css.sweep} absolute inset-0`} />
      </span>
      <span className="absolute top-[68px] left-[156px] flex size-[88px] items-center justify-center rounded-full border border-white/14 bg-white/6">
        <span className="size-10 bg-white" style={{ mask: "url(/contact/headphones.svg) center / contain no-repeat" }} />
      </span>
    </div>
  );
}

const point = (x: number, y: number, z: number) => `${(200 + (x - y) * 25.98).toFixed(1)} ${(34 + (x + y) * 15 - z * 30).toFixed(1)}`;

/** Nine lots, back to front. Heights are in lot units; the middle one is the office. */
const heights = [
  [0.5, 0.9, 0.35],
  [0.7, 1.35, 0.6],
  [0.3, 0.55, 0.25],
];
const blocks = [0, 1, 2]
  .flatMap((i) => [0, 1, 2].map((j) => ({ i, j })))
  .sort((a, b) => a.i + a.j - b.i - b.j)
  .map(({ i, j }) => {
    const [x, y, h] = [i * 2 + 0.2, j * 2 + 0.2, heights[i][j]];
    const [right, front] = [x + 1.4, y + 1.4];
    const office = i === 1 && j === 1;
    const [top, left, side] = office ? ["#fff", "#b9bac2", "#7d7e89"] : ["#34343d", "#26262e", "#1d1c23"];
    return {
      key: `${i}${j}`,
      office,
      faces: [
        { fill: left, d: `M${point(x, front, h)}L${point(right, front, h)}L${point(right, front, 0)}L${point(x, front, 0)}Z` },
        { fill: side, d: `M${point(right, y, h)}L${point(right, front, h)}L${point(right, front, 0)}L${point(right, y, 0)}Z` },
        { fill: top, d: `M${point(x, y, h)}L${point(right, y, h)}L${point(right, front, h)}L${point(x, front, h)}Z` },
      ],
    };
  });
const streets = [-0.1, 1.9, 3.9, 5.9].map((at) => `M${point(at, -1.5, 0)}L${point(at, 7.5, 0)}M${point(-1.5, at, 0)}L${point(7.5, at, 0)}`).join("");
const pin = "M200 78C195 70 179 60 179 42A21 21 0 1 1 221 42C221 60 205 70 200 78Z";

/** A small block of buildings; the pin hovers over the office. Not a real map. */
export function OfficeScene() {
  return (
    <div className="absolute top-0 left-1/2 h-[214px] w-[400px] -translate-x-1/2">
      <svg viewBox="0 0 400 214" fill="none" className="size-full">
        <path d={streets} stroke="#fff" strokeOpacity=".09" />
        {blocks.map(({ key, office, faces }) => (
          <g key={key} stroke={office ? undefined : "#fff"} strokeOpacity=".14" strokeLinejoin="round">
            {faces.map(({ fill, d }) => (
              <path key={fill} d={d} fill={fill} />
            ))}
          </g>
        ))}
        <ellipse className={css.shadow} cx="200" cy="81" rx="13" ry="6.5" fill="#141318" fillOpacity=".28" />
        <g className={css.pin}>
          <path d="M200 82C192 73 168 64 168 42A32 32 0 1 1 232 42C232 64 208 73 200 82Z" fill="#fff" fillOpacity=".12" />
          <path d={pin} fill="#141318" stroke="#141318" strokeWidth="5" strokeLinejoin="round" />
          <path d={pin} fill="#fff" />
          <circle cx="200" cy="42" r="8" fill="#141318" />
        </g>
      </svg>
      <span className="absolute inset-x-0 bottom-0 h-[54px] bg-linear-to-b from-night/0 to-night transition-opacity duration-500 group-hover:opacity-60" />
    </div>
  );
}

const voice = [10, 18, 30, 22, 38, 26, 14, 28, 20, 12, 24, 16, 8];

/** A call in progress: the clock runs and the voice bars move. */
export function CallScene() {
  const { ref, step } = useCycle<HTMLDivElement>(36, 1000);
  return (
    <div ref={ref} className="absolute top-[42px] left-1/2 h-[102px] w-[328px] -translate-x-1/2">
      <span className="absolute inset-x-10 top-0 h-[61px] rounded-full border border-white/7" />
      <span className="absolute inset-x-5 top-3 h-[67px] rounded-full border border-white/10 bg-[#19181e]" />
      <div className="absolute inset-x-0 top-[26px] flex h-[76px] items-center rounded-full border border-white/14 bg-[#26252c] pr-6 pl-[11px]">
        <span className="flex size-[52px] items-center justify-center rounded-full bg-white">
          <span className="size-6 bg-night" style={{ mask: "url(/contact/phone.svg) center / contain no-repeat" }} />
        </span>
        <span className="ml-3.5 flex grow flex-col text-white">
          <span className="text-base/6 font-medium">Payriff</span>
          <span className="text-sm/5 text-white/64 tabular-nums">00:{24 + step}</span>
        </span>
        <span className="flex h-10 items-center gap-1">
          {voice.map((height, index) => (
            <span
              key={index}
              className={`${css.voice} w-[3px] rounded-full bg-white ${index < 8 ? "" : "opacity-30"}`}
              style={{ height, animationDelay: `${((index * 7) % 13) * -0.17}s` }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
