import { Layer } from "@/components/ui/asset";
import styles from "./invoice-chat.module.css";

/** Payriff sends an invoice link by message, the customer answers that it is paid. */
export function InvoiceChat() {
  return (
    <>
      <span
        aria-hidden
        className={`${styles.logo} absolute top-[157px] left-[-141px] h-[236px] w-[356px] lg:top-[164px] lg:left-[-81px] lg:h-[440px] lg:w-[514px]`}
      >
        <Layer src="/solutions/shared/chat/logo.svg" className="inset-0" sizes="514px" />
      </span>

      <div className={`${styles.payriff} absolute top-[30px] left-5 lg:top-[55px] lg:left-6`}>
        <p className="px-4 text-xs/4 text-muted">Payriff</p>
        <div className="relative mt-1 lg:mt-2">
          <Layer src="/solutions/shared/chat/tail-brand.svg" className="-bottom-[5px] left-0 h-3.5 w-6" sizes="24px" />
          <p className="relative rounded-[20px] bg-brand px-[13px] py-[9px] text-xs/[19px] whitespace-nowrap text-white lg:text-lg/6">
            Dear Customer,
            <br />
            You have an unpaid invoice 26.58 AZN
            <br />
            from test.
            <br />
            Invoice code: 1234567
            <br />
            <span className="underline">https://pay.payriff.com</span>
          </p>
        </div>
      </div>

      <div className={`${styles.recipient} absolute top-[198px] right-5 lg:top-[347px] lg:right-10`}>
        <p className="px-4 text-right text-xs/4 text-muted">Recipient</p>
        <div className="relative mt-1 lg:mt-2">
          <Layer src="/solutions/shared/chat/tail-white.svg" className="right-0 -bottom-[5px] h-3.5 w-6 -scale-x-100" sizes="24px" />
          <p className="relative rounded-[20px] bg-white px-[13px] py-[9px] text-sm/6 whitespace-nowrap lg:text-lg/6">Paid! Thanks. 👍</p>
        </div>
      </div>
    </>
  );
}
