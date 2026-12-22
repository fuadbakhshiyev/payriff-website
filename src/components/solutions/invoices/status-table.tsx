import { ArtStage } from "@/components/solutions/shared/art-stage";
import { poppins } from "@/components/solutions/shared/poppins";
import styles from "./status-table.module.css";

const columns = "grid grid-cols-[117px_78px_136px_117px_97px] items-center px-[9.7px]";

const statuses = [
  { status: "Preauth", tone: "bg-[#f0f6f5] text-[#429488]" },
  { status: "Paid", tone: "bg-[#42ba30]/8 text-[#42ba30]" },
  { status: "Expired", tone: "bg-[#fceff3] text-[#d63864]" },
];

export function StatusTable() {
  return (
    <ArtStage width={600} height={248} scale={0.485} mid={0.76}>
      <div
        role="img"
        aria-label="Invoice list with the statuses Preauth, Paid and Expired"
        className={`${poppins.className} size-full rounded-[17.7px] bg-white p-[17.7px] text-[9.7px]/[15px] text-[#6a6d70]`}
      >
        <div className={`${styles.row} ${columns} h-[34px] font-semibold text-[#59646e]`}>
          <span>Card number</span>
          <span>Amount</span>
          <span>Description</span>
          <span>Date</span>
          <span>Status</span>
        </div>
        {statuses.map(({ status, tone }, i) => (
          <div key={status}>
            <span className={`${styles.line} block h-px bg-[#eff2f4]`} style={{ animationDelay: `${0.2 + i * 0.26}s` }} />
            <div className={`${styles.row} ${columns} h-[58.4px]`} style={{ animationDelay: `${0.24 + i * 0.26}s` }}>
              <span>1022546</span>
              <span>1950 AZN</span>
              <span>Deluxe king room</span>
              <span>
                Sep 26, 2022,
                <br />
                9:17:31 AM
              </span>
              <span className={`flex h-[31px] items-center justify-center rounded-[7.8px] ${tone}`}>{status}</span>
            </div>
          </div>
        ))}
      </div>
    </ArtStage>
  );
}
