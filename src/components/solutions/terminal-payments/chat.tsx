"use client";

import { Layer } from "@/components/ui/asset";
import { useCycle } from "@/components/ui/use-cycle";
import css from "./terminal.module.css";

const dir = "/solutions/terminal-payments";

/** 630×474: Payriff sends the code, the customer answers that it is paid. */
export function InvoiceChat() {
  // 0 and 1 hold both messages, 2 clears, 3 and 4 show only the first one.
  const { ref, step } = useCycle<HTMLDivElement>(5, 1300);

  return (
    <div ref={ref} className="relative h-full w-full">
      <Layer src={`${dir}/logo.svg`} className="top-[164px] left-[-73px] h-[440px] w-[514px]" />
      <div data-on={step !== 2} className={`${css.bubble} ${css.payriff} absolute top-[55px] left-8`}>
        <p className="pl-4 text-xs/4 text-muted">Payriff</p>
        <div className="mt-2 w-[466px] rounded-[20px] bg-brand-deep px-[13px] py-[9px] text-lg/6 text-white">
          <p>Dear Customer,</p>
          <p>You have an unpaid invoice 26.58 AZN</p>
          <p>from test.</p>
          <p className="mt-6">Your code: 1234567</p>
          <p className="w-[440px]">You can easily pay this at any MilliÖN or eManat terminal using the code above.</p>
        </div>
        <svg aria-hidden viewBox="0 0 24 14" className="absolute -bottom-[5px] left-0 h-3.5 w-6 fill-brand-deep">
          <path d="M23.1516 5.94366C17.9097 10.1542 14.248 11.6466 8.40167 13.3277C7.79598 13.5019 7.34855 12.7141 7.76663 12.2425C10.0935 9.61793 10.809 6.8757 8.26052 1.29483C8.03929 0.810356 8.49546 0.275628 9.0026 0.438333L22.9593 4.91612C23.4101 5.06075 23.5207 5.64718 23.1516 5.94366Z" />
        </svg>
      </div>
      <div data-on={step < 2} className={`${css.bubble} ${css.recipient} absolute top-[347px] right-8`}>
        <p className="pr-4 text-right text-xs/4 text-muted">Recipient</p>
        <p className="mt-2 rounded-[20px] bg-white px-[13px] py-[9px] text-lg/6 whitespace-nowrap">Paid! Thanks. 👍</p>
        <svg aria-hidden viewBox="0 0 24 14" className="absolute right-0 -bottom-[5px] h-3.5 w-6 -scale-x-100 fill-white">
          <path d="M23.1516 5.94366C17.9097 10.1542 14.248 11.6466 8.40167 13.3277C7.79598 13.5019 7.34855 12.7141 7.76663 12.2425C10.0935 9.61793 10.809 6.8757 8.26052 1.29483C8.03929 0.810356 8.49546 0.275628 9.0026 0.438333L22.9593 4.91612C23.4101 5.06075 23.5207 5.64718 23.1516 5.94366Z" />
        </svg>
      </div>
    </div>
  );
}
