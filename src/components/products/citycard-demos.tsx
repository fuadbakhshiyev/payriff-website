"use client";

import Image from "next/image";
import { useCycle } from "@/components/ui/use-cycle";
import css from "./products.module.css";

const dir = "/citycard";

const Chevron = () => <Image src="/shared/chevron.svg" alt="" width={12} height={12} className="rotate-180 opacity-40 invert" />;

export function BuyTicketDemo() {
  return (
    <div role="img" aria-label="CityCard app: no tickets yet, with a Buy ticket button" className="smooth-20 flex h-[226px] w-[300px] flex-col max-md:scale-[1.27] items-center bg-white p-4 text-center">
      <div className="flex w-full items-center justify-between">
        <span className="text-base/5 tracking-[-.02em]">Your tickets</span>
        <span className="rounded-full bg-surface px-1.5 py-[3px] text-[9.6px]/[13px]">Show all</span>
      </div>
      <span className="mt-[19px] flex size-[51px] items-center justify-center rounded-full bg-[#4596e6]/10">
        <Image src={`${dir}/ticket-icon.svg`} alt="" width={25} height={25} className={css.tilt} />
      </span>
      <p className="mt-2.5 text-[12.8px]/5 font-semibold tracking-[-.01em]">You don’t have any tickets.</p>
      <p className="mt-1.5 text-[9.6px]/[13px] text-muted">You can buy a ticket by tapping the button below.</p>
      <span className={`mt-2.5 flex h-8 items-center gap-1.5 rounded-lg bg-[#0067cd] px-3.5 text-[10.2px] font-medium text-white ${css.press}`}>
        <Image src={`${dir}/ticket-line.svg`} alt="" width={15} height={15} />
        Buy ticket
      </span>
    </div>
  );
}

export function PaymentDemo() {
  return (
    <div role="img" aria-label="CityCard app: paying ₼0.50 for a new ticket from the balance" className="smooth-20 flex h-[420px] w-[300px] flex-col items-center bg-white px-[17px] pt-[42px]">
      <span className={`relative flex h-[70px] w-[90px] items-center justify-center ${css.tilt}`}>
        <span className="relative block h-[47px] w-[77px] -rotate-[18deg]">
          <Image src={`${dir}/ticket.svg`} alt="" fill sizes="77px" />
          <Image src={`${dir}/logo.svg`} alt="" width={36} height={9} className="absolute top-[19px] right-1.5" />
        </span>
      </span>
      <p className="mt-7 text-[26.7px]/[34px] font-semibold tracking-[-.03em] text-ink-strong">New ticket</p>
      <p className="mt-[17px] flex items-center gap-[7px] text-[11.7px] font-medium text-[#7c7c7c]">
        Fare
        <span className="flex h-[27px] items-center gap-1 rounded-[6.7px] bg-surface px-2.5 text-[13.4px] font-semibold text-ink-strong/50">
          ₼0.50 <Chevron />
        </span>
      </p>
      <span className="mt-[33px] h-px w-full bg-[#f3f3f3]" />
      <div className="mt-5 flex h-[53.5px] w-full items-center gap-3.5 rounded-[6.7px] bg-surface px-2.5">
        <span className="flex h-[33px] w-[47px] items-center justify-center rounded-[6.7px] bg-linear-to-b from-[#006df0] to-[#0f48b8]">
          <Image src={`${dir}/wallet-line.svg`} alt="" width={20} height={20} />
        </span>
        <span className="flex-1">
          <span className="block text-[13.4px]/[17px] font-semibold text-[#0d0e0c]">Balance</span>
          <span className="block text-[11.7px]/[16px] font-medium text-[#7c7c7c]">₼0.50</span>
        </span>
        <Chevron />
      </div>
      <span className={`mt-5 flex h-[41px] w-full items-center justify-center rounded-[10px] bg-[#0067cd] text-[11.7px] font-medium text-white ${css.press}`}>
        Buy · ₼0.50
      </span>
    </div>
  );
}

export function ScanDemo() {
  const { ref, step } = useCycle<HTMLDivElement>(2, 3200);
  const active = step === 1;
  return (
    <div ref={ref} role="img" aria-label="CityCard QR ticket, scanned at the validator to pay the ₼0.50 fare" className="relative h-[384px] w-[256px] text-white">
      <Image src={`${dir}/ticket-body.svg`} alt="" fill sizes="256px" />
      <div className="absolute inset-x-4 top-[13px] flex h-5 items-center justify-between">
        <span className="text-[12.8px] font-semibold">Ticket #1</span>
        <span className={`flex h-5 w-14 items-center justify-center rounded-[6.4px] text-[9px] transition-colors duration-700 ${active ? "bg-[#0ab510]" : "bg-white/10"}`}>
          {active ? "Active" : "Deactive"}
        </span>
      </div>
      <div className="absolute top-[42px] left-4 size-56 overflow-hidden rounded-[9.4px] bg-white">
        <Image src={`${dir}/ticket-qr.svg`} alt="" width={197} height={197} className="absolute top-[13px] left-[13px]" />
        <span className={`absolute inset-0 transition-opacity duration-700 ${active ? "" : "opacity-0"}`}>
          <span className={`absolute inset-0 ${css.scan}`}>
            <span className="absolute inset-x-0 top-1/2 h-16 -translate-y-1/2 bg-linear-to-b from-[#2983f2]/0 via-[#2983f2]/40 to-[#2983f2]/0" />
          </span>
        </span>
      </div>
      <div className="absolute inset-x-[13px] top-[294px] text-[9.6px]/[13px]">
        <p className="text-[8px]/[13px] font-medium uppercase opacity-70">Ticket information</p>
        <p className="mt-2.5 flex justify-between">
          Price <span className="font-medium">₼0.50</span>
        </p>
        <p className="mt-2.5 max-w-[200px]">Scan your QR code at the validator to pay your fare.</p>
      </div>
    </div>
  );
}
