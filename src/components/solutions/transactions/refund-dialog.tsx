import { Layer } from "@/components/ui/asset";
import { ArtStage } from "@/components/solutions/shared/art-stage";
import { poppins } from "@/components/solutions/shared/poppins";
import styles from "./refund-dialog.module.css";

const button = "flex h-[60px] flex-1 items-center justify-center rounded-[10px] text-[17.5px] font-medium";
const outline = "border-[1.3px] border-[#dfe5ea] bg-white";

/** Refund dialog: Confirm is pressed and the success message takes over. */
export function RefundDialog() {
  return (
    <ArtStage width={500} height={340} scale={0.588} mid={0.85}>
      <div
        role="img"
        aria-label="Refund dialog for 1,314 AZN: after Confirm it says Successfully refunded"
        className={`${poppins.className} relative size-full rounded-[30.7px] bg-white text-ink-strong`}
      >
        <div className={`${styles.form} absolute inset-8`}>
          <p className="text-[25.6px]/[38px] font-medium">Refund</p>
          <p className="mt-2.5 text-[15.3px]/[23px] text-[#6a6d70]">You can refund the payment by confirming the amount.</p>
          <div className="absolute inset-x-0 top-[119px] flex h-[72px] items-center justify-between rounded-[15.3px] border-[1.3px] border-line bg-[#f7f8fa] px-5">
            <div>
              <p className="text-[15.3px]/[20px] text-muted">Full amount</p>
              <p className="text-[17.9px]/[27px] font-medium">1,314 AZN</p>
            </div>
            <span className="relative size-[25.6px]">
              <Layer src="/solutions/transactions/edit.svg" className="inset-0" sizes="26px" />
            </span>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex gap-[12.8px]">
            <span className={`${button} ${outline}`}>Close</span>
            <span className={`${button} ${styles.confirm} bg-brand text-white`}>Confirm</span>
          </div>
        </div>

        <div className={`${styles.success} absolute inset-x-[38px] top-[26px] bottom-7 flex flex-col items-center text-center`}>
          <span className={`${styles.icon} relative size-[79px] shrink-0 rounded-full bg-[#4dca7d]`}>
            <Layer src="/solutions/transactions/check.svg" className="inset-[24.7px]" sizes="30px" />
          </span>
          <p className={`${styles.text} mt-[26px] text-[24.7px]/[37px] font-medium`}>Successfully refunded!</p>
          <p className={`${styles.text} mt-2.5 w-[308px] text-[14.8px]/[22px] text-[#6a6d70]`}>
            The payment of $139.99 has successfully been refunded to your wallet.
          </p>
          <div className={`${styles.text} mt-auto flex w-full gap-3`}>
            <span className={`${button} ${outline}`}>Close</span>
            <span className={`${button} bg-brand text-white`}>Download receipt</span>
          </div>
        </div>
      </div>
    </ArtStage>
  );
}
