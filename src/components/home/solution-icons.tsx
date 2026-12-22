import type { CSSProperties, ReactNode } from "react";
import { Layer } from "@/components/ui/asset";

const dir = "/home/solutions";

type From = { x?: number; y?: number; s?: number; r?: number; delay?: number; dur?: number };

const from = ({ x = 0, y = 0, s = 1, r = 0, delay = 0, dur = 0.6 }: From) =>
  ({
    "--from-x": `${x}px`,
    "--from-y": `${y}px`,
    "--from-s": s,
    "--from-r": `${r}deg`,
    "--delay": `${delay}s`,
    "--dur": `${dur}s`,
  }) as CSSProperties;

/** 88×88 icon plate; children use the coordinates of the Figma frame. */
function Plate({ color, children }: { color?: string; children: ReactNode }) {
  return (
    <span aria-hidden className="smooth-14 relative block size-[88px] overflow-hidden" style={{ background: color }}>
      {children}
    </span>
  );
}

function Piece({
  src,
  box,
  motion,
  flip = "",
  className = "",
}: {
  src: string;
  box: [left: number, top: number, width: number, height: number];
  motion?: From;
  flip?: string;
  className?: string;
}) {
  const [left, top, width, height] = box;
  return (
    <span className={`absolute block ${motion ? "enter" : ""} ${className}`} style={{ left, top, width, height, ...(motion && from(motion)) }}>
      <Layer src={`${dir}/${src}.svg`} className={`inset-0 ${flip}`} sizes="88px" />
    </span>
  );
}

export function WalletIcon() {
  return (
    <Plate color="#66a5cd">
      {(
        [
          ["#00456c", 12.73, 26.7],
          ["#005687", 19.69, 23.3],
          ["#ffffff", 26.65, 20],
        ] as const
      ).map(([background, top, y], i) => (
        <span
          key={background}
          className="enter absolute left-[7.33px] h-[58.667px] w-[73.333px] rounded-[11px]"
          style={{ background, top, ...from({ y, delay: 0.2 + i * 0.1 }) }}
        />
      ))}
      <Piece src="wallet-front" box={[0, 34.74, 88, 53.22]} motion={{ y: 16.7, delay: 0.1 }} />
    </Plate>
  );
}

export function PayoutIcon() {
  return (
    <Plate>
      <Piece src="payout-back" box={[0, 0, 88, 88.56]} motion={{ s: 1.15, r: 12 }} />
      <span className="absolute inset-x-0 top-[15.02px] bottom-0 overflow-hidden">
        <Piece src="payout-money3" box={[16.46, 5.68, 55.08, 51.87]} motion={{ y: -37, s: 0.9, delay: 0.3 }} />
        <Piece src="payout-money2" box={[13.22, -2.42, 61.56, 51.74]} motion={{ y: -43, s: 0.9, delay: 0.5 }} />
        <Piece src="payout-money1" box={[9, -19.94, 70, 57.49]} motion={{ y: -50, s: 0.9, delay: 0.7 }} />
      </span>
    </Plate>
  );
}

export function DeliveryIcon() {
  return (
    <Plate color="#7cd4fd">
      <Piece src="delivery-front" box={[-0.16, 49.37, 88.164, 40.215]} motion={{ y: 20 }} />
      <Piece src="delivery-back" box={[-25.7, 63.44, 115.177, 88]} motion={{ y: 20, delay: 0.1 }} />
      <span className="enter absolute top-[10.67px] left-[10.67px] size-[66.667px]" style={from({ x: -40, delay: 0.3, dur: 1.4 })}>
        <Piece src="delivery-wheel" box={[9.72, 36.11, 16.667, 16.667]} motion={{ r: -720, delay: 0.3, dur: 2 }} />
        <Piece src="delivery-handle" box={[45.44, 20.83, 8.73, 9.72]} />
        <Piece src="delivery-body" box={[3.47, 11.81, 57.64, 40.97]} />
      </span>
    </Plate>
  );
}

export function QrIcon() {
  return (
    <Plate color="#66a5cd">
      <span className="smooth-14 absolute inset-0 border-[10.667px] border-brand-deep" />
      <Piece src="qr-tl" box={[7.28, 7.15, 25.73, 21.77]} motion={{ y: -26.7, r: -8, delay: 0.1 }} />
      <Piece src="qr-tr" box={[56.34, 7.15, 25.73, 21.77]} motion={{ y: -26.7, r: 8, delay: 0.2 }} />
      <Piece src="qr-bl" box={[7.28, 59.08, 25.73, 21.77]} flip="-scale-y-100" motion={{ y: 26.7, r: 8, delay: 0.3 }} />
      <Piece src="qr-br" box={[56.34, 59.08, 25.73, 21.77]} flip="-scale-y-100" motion={{ y: 26.7, r: -8, delay: 0.4 }} />
      <Piece src="qr-scan" box={[5.14, 38.4, 77.72, 38.83]} className="scan" />
    </Plate>
  );
}

const dots: [number, number, number, number][] = [
  [35.34, 48.22, 17.33, 15.5],
  [15.69, 48.21, 18.05, 15.51],
  [54.23, 48.22, 18.09, 15.48],
  [36.17, 33.46, 15.64, 12.82],
  [53.28, 33.44, 16.27, 12.84],
  [18.41, 33.47, 16.27, 12.8],
  [52.47, 21.05, 14.78, 10.79],
  [20.68, 21.06, 14.86, 10.77],
  [36.84, 21.06, 14.24, 10.81],
];

export function TerminalIcon() {
  return (
    <Plate color="#edaf00">
      <Piece src="terminal-plate-1" box={[6.53, 62.93, 74.95, 57.52]} flip="-scale-y-100" motion={{ y: -13.3, delay: 0.1 }} />
      <Piece src="terminal-plate-2" box={[6.53, 15.24, 74.95, 57.52]} motion={{ y: -13.3, delay: 0.25 }} />
      <Piece src="terminal-plate-3" box={[12.56, 18.56, 62.89, 47.66]} motion={{ y: -13.3, delay: 0.4 }} />
      {dots.map((box, i) => (
        <Piece key={i} src={`terminal-dot-${i + 1}`} box={box} motion={{ y: -8, delay: 0.55 + i * 0.05 }} />
      ))}
      <span className="absolute top-[21.06px] left-[15.17px] h-[42.636px] w-[57.541px]">
        <Layer src={`${dir}/terminal-plate-4.svg`} className="inset-0" sizes="88px" />
      </span>
      <Piece src="terminal-check" box={[30.66, 29.05, 26.667, 26.667]} motion={{ s: 0.3, r: 30, delay: 1.2 }} />
    </Plate>
  );
}

export function InvoiceIcon() {
  return (
    <Plate color="#c9c2fa">
      <Piece src="invoice-front" box={[-0.11, 51.72, 88.262, 36.277]} motion={{ y: 8 }} />
      <Piece src="invoice-front1" box={[-0.11, -3.39, 88.262, 36.277]} flip="-scale-y-100" motion={{ y: -8 }} />
      <Piece src="invoice-d3" box={[14.89, 46.12, 58.22, 24.89]} motion={{ y: -20, delay: 0.2 }} />
      <Piece src="invoice-d2" box={[14.89, 35.01, 58.22, 24.89]} motion={{ y: -16.7, delay: 0.4 }} />
      <Piece src="invoice-d1" box={[14.89, 21.12, 58.22, 24.89]} motion={{ y: -13.3, delay: 0.6 }} />
    </Plate>
  );
}

function Note({ src, box, height, motion }: { src: string; box: [number, number, number, number]; height: number; motion: From }) {
  const [left, top, width, boxHeight] = box;
  const noteWidth = src === "bulk-money1" ? 32 : 28.667;
  const noteHeight = src === "bulk-money1" ? 53.581 : 48;
  return (
    <span className="enter absolute block" style={{ left, top, width, height: boxHeight, ...from(motion) }}>
      <span
        className="absolute top-1/2 left-1/2 block"
        style={{
          width: noteWidth,
          height: noteHeight,
          transform: "translate(-50%, -50%) matrix(.866, -.5, .866, .5, 0, 0)",
        }}
      >
        <Layer src={`${dir}/${src}.svg`} className="inset-x-0 top-0" style={{ height }} sizes="88px" />
      </span>
    </span>
  );
}

export function BulkPayoutIcon() {
  return (
    <Plate color="#e8f0fd">
      <Piece src="bulk-front" box={[-0.11, -5.54, 88.262, 36.277]} flip="-scale-y-100" motion={{ y: -8 }} />
      <Piece src="bulk-front1" box={[-0.11, 51.72, 88.262, 36.277]} flip="-scale-x-100" motion={{ y: 8 }} />
      <Note src="bulk-money2" box={[10.8, 30.73, 66.4, 38.33]} height={50.55} motion={{ x: 16.7, y: 33.3, s: 0.8, delay: 0.3 }} />
      <Note src="bulk-money1" box={[6.94, 18.93, 74.12, 42.79]} height={56.43} motion={{ x: -20, y: -46.7, s: 0.85, delay: 0.5 }} />
    </Plate>
  );
}
