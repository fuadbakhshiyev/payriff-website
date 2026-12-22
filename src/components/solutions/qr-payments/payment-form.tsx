"use client";

import Image from "next/image";
import { useCycle } from "@/components/ui/use-cycle";

const fields = [
  { value: "Payriff User", top: 91.3 },
  { value: "+994 01 234 56 78", top: 146.3 },
  { value: "32.05 AZN", top: 201.4 },
];

/** Figma prototype "payment info": empty, then one field after another, then Proceed lights up. */
export function PaymentForm() {
  const { ref, step } = useCycle<HTMLDivElement>(6, 1100);

  return (
    <div ref={ref} role="img" aria-label="Payment form filling in name, phone number and amount" className="relative h-full w-full">
      <Image src="/solutions/qr-payments/form.webp" alt="" fill sizes="350px" />
      {fields.map(({ value, top }, i) => {
        const filled = step > i;
        return (
          <span
            key={value}
            className="absolute left-[31px] text-[9.9px]/3 text-[#4d4f54]"
            style={{
              top,
              opacity: filled ? 1 : 0,
              transform: filled ? "none" : "translateY(5px)",
              transition: "opacity 0.6s ease-out, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {value}
          </span>
        );
      })}
      <span
        className="absolute top-[244.4px] left-[22.6px] grid h-[31px] w-[304.8px] place-items-center rounded-[8.5px] bg-brand text-[9.9px]/[15px] font-semibold text-white"
        style={{ opacity: step >= 3 ? 1 : 0, transition: "opacity 0.6s ease-out 0.15s" }}
      >
        Proceed
      </span>
    </div>
  );
}
