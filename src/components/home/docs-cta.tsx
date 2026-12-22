import Image from "next/image";
import { Layer } from "@/components/ui/asset";
import { external } from "@/lib/site";

const dir = "/home/docs";

/** Offsets are measured from the shared centre of the four rings. */
const badges: { key: string; x: number; y: number; size: number; tint?: string; art: { src: string; w: number; h: number }[] }[] = [
  { key: "visa", x: -261.3, y: -104, size: 44.93, tint: "#ffffff1f", art: [{ src: "visa", w: 28.08, h: 9.09 }] },
  { key: "amex", x: -512.5, y: -74.2, size: 56.16, tint: "#7fb2e84d", art: [{ src: "amex-a", w: 37.9, h: 37.9 }, { src: "amex-b", w: 37.9, h: 37.9 }] },
  { key: "mastercard", x: -373.9, y: 30.7, size: 56.16, tint: "linear-gradient(90deg,#d0021b73,#f79e1b66)", art: [{ src: "mastercard", w: 24.93, h: 15.44 }] },
  { key: "oneclick", x: -240.9, y: 139.1, size: 56.16, art: [{ src: "oneclick", w: 22.46, h: 22.92 }] },
  { key: "apple", x: 224.3, y: -166.3, size: 58.97, art: [{ src: "apple", w: 58.97, h: 58.97 }] },
  { key: "bircard", x: 366.1, y: -48.9, size: 56.16, art: [{ src: "bircard", w: 56.16, h: 56.16 }] },
  { key: "google", x: 510.3, y: 43.3, size: 50.54, tint: "linear-gradient(160deg,#ea433533,#34a85333 60%,#4285f440)", art: [{ src: "google", w: 21.88, h: 22.46 }] },
  { key: "abb", x: 252.1, y: 120.1, size: 56.16, art: [{ src: "abb", w: 29.95, h: 29.51 }] },
];

const rings = [374.4, 561.6, 748.8, 1029.6];

export function DocsCta() {
  return (
    <div data-reveal="" className="smooth-28 relative isolate h-[600px] overflow-hidden bg-linear-to-b from-[#1413183d] to-[#2027273d] lg:smooth-48 lg:-mx-3 lg:h-[444px]">
      <Layer src={`${dir}/sun.webp`} className="top-0 left-0 -z-10 h-[650px] w-[92.5%] opacity-30 max-lg:hidden" />
      <Layer src={`${dir}/sun.webp`} className="top-0 right-0 -z-10 size-[650px] -scale-x-100 opacity-30" />

      <div className="absolute top-[302px] left-1/2 -z-10 scale-[.7208] [--orbit-delay:-30s] lg:top-1/2 lg:scale-100 lg:[--orbit-delay:0s]">
        {rings.map((size, i) => (
          <Layer
            key={size}
            src={`${dir}/circle-${i + 1}.svg`}
            className="top-0 left-0 -translate-1/2"
            style={{ width: size, height: size }}
          />
        ))}
        <div className="orbit size-0">
          {badges.map(({ key, x, y, size, tint, art }) => (
            <span
              key={key}
              aria-hidden
              className="absolute"
              style={{ left: x - size / 2, top: y - size / 2, width: size, height: size }}
            >
              <span className="orbit-item glass block size-full rounded-full" style={tint ? { background: tint } : undefined}>
                {art.map(({ src, w, h }) => (
                  <Layer
                    key={src}
                    src={`${dir}/${src}.svg`}
                    className="top-1/2 left-1/2 -translate-1/2 opacity-80"
                    style={{ width: w, height: h }}
                    sizes="60px"
                  />
                ))}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-4 top-[182px] flex flex-col items-center gap-3 text-center lg:inset-x-0 lg:top-[82px] lg:gap-4">
        <h3 className="max-w-[303px] text-[32px]/10 font-medium text-white lg:max-w-[488px] lg:text-5xl/[56px] lg:font-normal lg:tracking-[-0.02em]">
          Start accepting payments with Payriff
        </h3>
        <p className="max-w-[303px] text-base/6 text-night-muted lg:max-w-[487px] lg:text-2xl/7 lg:tracking-[-0.01em]">
          Everything you need to accept and manage online payments in one place.
        </p>
      </div>

      <a
        href={external.signup}
        className="group absolute top-[378px] left-1/2 flex h-10 -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#1f5563] bg-linear-to-r from-[#016fd01a] to-[#4dbdc61a] bg-black/20 pr-1 pl-4 text-sm/5 font-medium whitespace-nowrap text-white lg:top-[336px] lg:h-[52px] lg:pl-5 lg:text-base/[19.2px] lg:tracking-[-0.32px]"
      >
        Get Started
        <span className="flex size-8 items-center justify-center rounded-full bg-white lg:size-11">
          <Image
            src={`${dir}/arrow-right.svg`}
            alt=""
            width={25}
            height={25}
            className="transition-transform duration-300 group-hover:-rotate-45 group-focus-visible:-rotate-45 max-lg:size-5"
          />
        </span>
      </a>
    </div>
  );
}
