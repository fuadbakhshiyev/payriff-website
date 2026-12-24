"use client";

import Link from "next/link";
import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { InView } from "@/components/ui/in-view";
import { LiveWaves } from "@/components/ui/live-waves";
import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import {
  BulkPayoutIcon,
  DeliveryIcon,
  InvoiceIcon,
  PayoutIcon,
  QrIcon,
  TerminalIcon,
  WalletIcon,
} from "./solution-icons";

const cards: { key: string; href: string; wave: string; icon: ReactNode; text: ReactNode }[] = [
  {
    key: "wallet",
    href: "/solutions/wallet",
    wave: "#eaecf0",
    icon: <WalletIcon />,
    text: (
      <>
        <b>Fast</b>, no-redirect payments with <b>Apple Pay</b> and <b>Google Pay</b>
      </>
    ),
  },
  {
    key: "payout",
    href: "/solutions/create-an-invoice",
    wave: "#ffeeda",
    icon: <PayoutIcon />,
    text: (
      <>
        <b>Create</b> and <b>Share</b> branded payment links
      </>
    ),
  },
  {
    key: "delivery",
    href: "/solutions/payout",
    wave: "#e8f0fd",
    icon: <DeliveryIcon />,
    text: (
      <>
        <b>Transfer</b> funds directly to <b>bank cards</b>
      </>
    ),
  },
  {
    key: "qr",
    href: "/solutions/qr-payments",
    wave: "#ebf4f9",
    icon: <QrIcon />,
    text: (
      <>
        Accept <b>payments</b> with <b>secure</b> checkout
      </>
    ),
  },
  {
    key: "terminal",
    href: "/solutions/terminal-payments",
    wave: "#fbeec9",
    icon: <TerminalIcon />,
    text: (
      <>
        Accept <b>payments</b> with <b>secure</b> checkout
      </>
    ),
  },
  {
    key: "bulk-invoice",
    href: "/solutions/bulk-invoice",
    wave: "#e6e3ff",
    icon: <InvoiceIcon />,
    text: (
      <>
        <b>Send</b> thousands of <b>payment links</b>
      </>
    ),
  },
  {
    key: "bulk-payout",
    href: "/solutions/payout",
    wave: "#e3ecfb",
    icon: <BulkPayoutIcon />,
    text: (
      <>
        Process <b>thousands</b> of <b>payouts</b> with ease
      </>
    ),
  },
];

const PAGES = 4;

export function Solutions() {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);

  const onScroll = () => {
    const node = track.current;
    if (!node) return;
    const range = node.scrollWidth - node.clientWidth;
    setPage(range > 0 ? Math.round((node.scrollLeft / range) * (PAGES - 1)) : 0);
  };

  const goTo = (index: number) => {
    const node = track.current;
    if (!node) return;
    node.scrollTo({ left: ((node.scrollWidth - node.clientWidth) * index) / (PAGES - 1), behavior: "smooth" });
  };

  // Touch and trackpads scroll natively; this adds dragging with the mouse.
  const drag = useRef<{ x: number; left: number; lastX: number; lastTime: number; speed: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    suppressClick.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const { clientX: x, timeStamp } = event;
    drag.current = { x, left: event.currentTarget.scrollLeft, lastX: x, lastTime: timeStamp, speed: 0, moved: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    const node = event.currentTarget;
    if (!state) return;
    const { clientX: x, timeStamp } = event;
    if (!state.moved) {
      if (Math.abs(x - state.x) < 5) return;
      state.moved = true;
      node.setPointerCapture(event.pointerId);
      node.dataset.dragging = "";
    }
    node.scrollLeft = state.left - (x - state.x);
    const elapsed = timeStamp - state.lastTime;
    if (elapsed > 0) state.speed = 0.7 * ((x - state.lastX) / elapsed) + 0.3 * state.speed;
    state.lastX = x;
    state.lastTime = timeStamp;
  };

  const endDrag = (event: PointerEvent<HTMLUListElement>) => {
    const state = drag.current;
    const node = event.currentTarget;
    drag.current = null;
    if (!state?.moved) return;
    suppressClick.current = true;
    const speed = event.timeStamp - state.lastTime < 80 ? state.speed : 0;
    const step = (node.children[1] as HTMLElement).offsetLeft - (node.children[0] as HTMLElement).offsetLeft;
    // Throw the row and settle on the nearest card.
    const left = Math.round((node.scrollLeft - speed * 260) / step) * step;
    node.scrollTo({ left, behavior: "smooth" });
    setTimeout(() => {
      if (!drag.current) delete node.dataset.dragging;
    }, 700);
  };

  return (
    <section className="flex w-full flex-col gap-8 lg:gap-16">
      <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-3 px-5 lg:gap-8">
        <SectionLabel>Solutions</SectionLabel>
        <SectionTitle
          lead="Payment features built for your business, from"
          rest="wallets and paylinks to payouts, QR payments, and more."
        />
      </div>
      <ul
        ref={track}
        data-reveal=""
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (!suppressClick.current) return;
          suppressClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        className="no-scrollbar relative flex cursor-grab snap-x snap-proximity scroll-px-[max(20px,calc(50%-640px))] gap-4 overflow-x-auto overflow-y-hidden px-[max(20px,calc(50%-640px))] select-none data-dragging:cursor-grabbing data-dragging:snap-none data-dragging:[&_a]:cursor-grabbing lg:gap-6"
      >
        {cards.map((card) => (
          <li key={card.key} className="shrink-0 snap-start">
            <InView className="smooth-28 relative isolate h-[220px] w-[280px] overflow-hidden border border-line bg-surface lg:smooth-48 lg:h-[316px] lg:w-[388px]">
              <LiveWaves cover src="/home/solutions/waves.svg" color={card.wave} className="inset-0 -z-10" />
              <div className="absolute top-6 left-6 origin-top-left scale-[.68] lg:top-[39px] lg:left-[39px] lg:scale-100">
                {card.icon}
              </div>
              <h3 className="absolute bottom-5 left-5 w-60 text-base/6 lg:bottom-[39px] lg:left-[39px] lg:w-[308px] lg:text-[28px]/9 [&_b]:font-semibold">
                <Link href={card.href} prefetch={false} className="after:absolute after:-inset-96">
                  {card.text}
                </Link>
              </h3>
            </InView>
          </li>
        ))}
      </ul>
      <div className="flex justify-center gap-[3px]">
        {Array.from({ length: PAGES }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show solutions, part ${i + 1} of ${PAGES}`}
            aria-current={page === i || undefined}
            onClick={() => goTo(i)}
            className={`relative h-3 rounded-full transition-[width] duration-300 after:absolute after:-inset-x-px after:-inset-y-4 ${page === i ? "w-6 bg-linear-to-b from-[#57c4bd] to-[#57aec4]" : "w-3 bg-line"}`}
          />
        ))}
      </div>
    </section>
  );
}
