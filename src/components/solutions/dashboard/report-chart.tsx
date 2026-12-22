import { ArtStage } from "@/components/solutions/shared/art-stage";
import { poppins } from "@/components/solutions/shared/poppins";
import styles from "./report-chart.module.css";

const scaleLabels = ["1 M", "0.8 M", "0.6 M", "0.4 M", "0.2 M", "0 M"];

/** Bar heights in px, as drawn in Figma. */
const days = [
  { day: "Mon", paid: 40.5, refunded: 44.1 },
  { day: "Tue", paid: 40.5, refunded: 44.1 },
  { day: "Wed", paid: 36.9, refunded: 108.4 },
  { day: "Thu", paid: 69.1, refunded: 98.9 },
  { day: "Fri", paid: 70.3, refunded: 44.1 },
  { day: "Sat", paid: 35.7, refunded: 58.4 },
  { day: "Sun", paid: 35.7, refunded: 58.4 },
];

function Dot({ className }: { className: string }) {
  return <span className={`shrink-0 rounded-full ${className}`} />;
}

export function ReportChart() {
  return (
    <ArtStage width={500} height={363} scale={0.606}>
      <div
        role="img"
        aria-label="Weekly report chart of paid and refunded amounts, with the most on Thursday: $3,664 paid and $480 refunded"
        className={`${poppins.className} relative size-full rounded-[14.5px] border border-line bg-white text-xs/[18px] text-[#acacac]`}
      >
        <div className="absolute inset-x-[14px] top-[13px] flex h-[34px] items-center text-[#15192c]">
          <span className="w-[185px] text-[14.5px] text-[#595a60]">Report</span>
          <span className="flex items-center gap-[7px]">
            <Dot className="size-[7px] bg-[#baedbd]" /> Paid
          </span>
          <span className="ml-[19px] flex items-center gap-[7px]">
            <Dot className="size-[7px] bg-[#c6c7f8]" /> Refunded
          </span>
          <span className="ml-auto flex h-[34px] items-center gap-[7px] rounded-[7.2px] border border-line px-3">
            This week
            <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-3.5">
              <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>

        {scaleLabels.map((label, i) => (
          <div key={label} className="absolute inset-x-[7px] flex h-[18px] items-center" style={{ top: 80.5 + i * 42.2 }}>
            <span className="w-[38px] text-right">{label}</span>
            <span className="ml-3 grow border-t border-dashed border-line" />
          </div>
        ))}

        <div className="absolute top-[82px] right-[11px] flex h-[218px] w-[430px] items-end gap-[10.5px]">
          {days.map(({ day, paid, refunded }, i) => (
            <span key={day} className={`${styles.bar} flex-1 overflow-hidden rounded-t-[7px]`} style={{ animationDelay: `${i * 0.09}s` }}>
              <span className="block bg-[#baedbd]" style={{ height: paid }} />
              <span className="block bg-[#95a4fc]" style={{ height: refunded }} />
            </span>
          ))}
        </div>
        <div className="absolute top-[315px] right-[11px] flex w-[430px] gap-[10.5px] text-center">
          {days.map(({ day }) => (
            <span key={day} className="flex-1">
              {day}
            </span>
          ))}
        </div>

        <div
          className={`${styles.tooltip} absolute top-[99px] left-[200px] flex h-[65px] w-[150px] flex-col justify-between rounded-[9.6px] bg-white p-[14px] text-[9.6px]/3 text-[#15192c] shadow-[0_5px_14px_rgb(0_0_0/0.1)]`}
        >
          <span className="flex items-center gap-[7px]">
            <Dot className="size-[5px] bg-[#42ba30]" /> Paid <b className="ml-auto font-medium">$3,664</b>
          </span>
          <span className="flex items-center gap-[7px]">
            <Dot className="size-[5px] bg-[#c6c7f8]" /> Refunded <b className="ml-auto font-medium">$480</b>
          </span>
        </div>
      </div>
    </ArtStage>
  );
}
