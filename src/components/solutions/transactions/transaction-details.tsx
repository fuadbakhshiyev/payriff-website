import { ArtStage } from "@/components/solutions/shared/art-stage";
import { poppins } from "@/components/solutions/shared/poppins";
import styles from "./transaction-details.module.css";

const details = [
  ["Order ID:", "25461819"],
  ["Session ID:", "DFDD074ED11378321ECE60ADECE122AA"],
  ["RRN:", "5425761078"],
  ["Order language:", "AZE"],
  ["Create date:", "2023-07-12 14:50:39.779"],
  ["Response description:", "Sent in case of successful financial transaction"],
];

export function TransactionDetails() {
  return (
    <ArtStage width={568} height={323} scale={0.519}>
      <div className={`${poppins.className} size-full overflow-hidden rounded-3xl bg-white p-6 text-ink-strong`}>
        <p className={`${styles.title} text-xl/8 font-medium`}>Transaction details</p>
        <dl className={`${styles.panel} mt-6 flex flex-col gap-2 overflow-hidden rounded-xl bg-[#f7f8fa] p-4 text-sm/[21px]`}>
          {details.map(([name, value], i) => (
            <div key={name} className="flex">
              <dt className={`${styles.name} w-[115px] shrink-0`} style={{ animationDelay: `${0.2 + i * 0.05}s` }}>
                {name}
              </dt>
              <dd className={`${styles.value} ml-[60px] font-medium`} style={{ animationDelay: `${0.28 + i * 0.05}s` }}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </ArtStage>
  );
}
