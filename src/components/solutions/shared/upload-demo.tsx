import { Layer } from "@/components/ui/asset";
import { ArtStage } from "./art-stage";
import { poppins } from "./poppins";
import styles from "./upload-demo.module.css";

const dir = "/solutions/shared/upload";

function Button({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`flex h-[26.4px] w-[61.3px] items-center justify-center rounded-[5.3px] text-[7.9px] font-medium ${className}`}>
      {children}
    </span>
  );
}

const outline = "border-[0.66px] border-line bg-white";

/** "Upload file" dialog: a spreadsheet is dragged in, uploads and becomes ready to import. */
export function UploadDemo() {
  return (
    <ArtStage width={380} height={437} scale={0.687} mid={0.85}>
      <div
        role="img"
        aria-label="Upload file dialog: invoice_file.xls is dropped in, uploaded to 100% and ready to import"
        className={`${poppins.className} relative size-full text-[7.9px]/[12px] text-ink-strong`}
      >
        <span className="absolute inset-x-0 top-0 h-[361px] rounded-[15.8px] bg-white" />
        <span className={`${styles.after} absolute inset-0 rounded-[15.8px] bg-white`} />

        <span className="absolute top-[16px] left-[15.8px] text-[13.2px]/5 font-medium">Upload file</span>
        <span className={`absolute top-[15.8px] right-[15.8px] size-[21.1px] rounded-[5.3px] ${outline}`}>
          <Layer src={`${dir}/x.svg`} className="inset-[4.6px]" sizes="11px" />
        </span>

        <div className="absolute inset-x-[15.8px] top-[52.8px] flex h-[61px] items-center justify-between rounded-[7.9px] bg-surface px-[13.2px]">
          <div>
            <span className="relative block pl-[19.8px] font-medium">
              <Layer src={`${dir}/excel.svg`} className="top-0 left-0 size-[13.2px]" sizes="14px" />
              Table Example
            </span>
            <span className="mt-[5px] block text-[#929fab]">
              You can download the attached example and use
              <br />
              them as a starting point for your own file
            </span>
          </div>
          <Button className={outline}>Download</Button>
        </div>

        <div className="absolute inset-x-[15.8px] top-[130px] flex h-[150px] flex-col items-center justify-center rounded-[5.3px] border border-dashed border-line">
          <span className={`${styles.over} absolute -inset-px rounded-[5.3px] border border-dashed border-[#2b7bf6] bg-[#2983f2]/8`} />
          <span className="relative size-[31.6px]">
            <Layer src={`${dir}/file.svg`} className="inset-[2.29%_20.83%_6.04%_8.33%]" sizes="24px" />
            <Layer src={`${dir}/file-corner.svg`} className="inset-[2.08%_20.83%_81.25%_62.5%]" sizes="6px" />
            <span className="absolute inset-[60.71%_10.72%_1.79%_51.78%] rounded-full bg-[#3c474f]" />
            <Layer src={`${dir}/plus.svg`} className="inset-[66.96%_16.97%_8.04%_58.03%]" sizes="8px" />
          </span>
          <span className="relative mt-[8.6px] text-[10.5px]/4 font-medium">Select a file to upload</span>
          <span className="relative mt-[2.6px] text-[#929fab]">or drag and drop it here</span>
        </div>

        <div className="absolute inset-x-[15.8px] top-[290.5px] flex justify-between text-[#929fab]">
          <span>Supported formats: XLS, XLXS</span>
          <span>Maximum size: 25MB</span>
        </div>

        <div className={`${styles.before} absolute top-[318.6px] right-[15.8px] flex gap-[6.6px]`}>
          <Button className={outline}>Cancel</Button>
          <Button className="bg-[#eff2f4] text-[#929fab]">Import</Button>
        </div>

        <div className={`${styles.row} absolute top-[316.3px] left-[15.9px] h-[62.7px] w-[348.2px] rounded-[7.9px] bg-[#f7f8fa] px-[13.1px] py-[9.2px]`}>
          <div className="flex gap-[10.5px]">
            <span className={`relative size-[25px] rounded-[5.3px] ${outline}`}>
              <Layer src={`${dir}/excel.svg`} className="inset-[5.2px]" sizes="14px" />
            </span>
            <span>
              <span className="block font-medium">invoice_file.xls</span>
              <span className="mt-[1.3px] block text-[#929fab]">5 MB</span>
            </span>
            <Layer src={`${dir}/x.svg`} className="top-[9.2px] right-[13.1px] size-[10.5px] opacity-60" sizes="11px" />
          </div>
          <div className="mt-[9.2px] flex items-center justify-between text-[6.6px]/[10px] text-[#929fab]">
            <span className="h-[4.6px] w-[297.6px] overflow-hidden rounded-full bg-white">
              <span className={`${styles.progress} block h-full rounded-full bg-brand`} />
            </span>
            <span className={styles.percent} />
          </div>
        </div>

        <div className={`${styles.after} absolute top-[394.7px] right-[15.8px] flex gap-[6.6px]`}>
          <Button className={outline}>Cancel</Button>
          <span className="relative">
            <Button className="bg-[#eff2f4] text-[#929fab]">Import</Button>
            <span className={`${styles.ready} absolute inset-0`}>
              <Button className="bg-brand text-white">Import</Button>
            </span>
          </span>
        </div>

        <div className={`${styles.chip} absolute top-[141.4px] left-[277.3px]`}>
          <span className="block rounded-full bg-[#2983f2] px-[13.3px] py-[4.8px] text-[11.4px]/[17px] font-medium whitespace-nowrap text-white">
            invoice_file.xls
          </span>
          <Layer src={`${dir}/grab.svg`} className="top-[20.9px] left-[11.4px] size-[18px]" sizes="18px" />
        </div>
      </div>
    </ArtStage>
  );
}
