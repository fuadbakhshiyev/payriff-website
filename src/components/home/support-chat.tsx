"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const dir = "/home/functionality";

/** Figma timeline: second at which each message is sent, and the spring it lands with. */
const messages = [
  {
    at: 0.4,
    time: "21:58",
    width: "max-w-[197px] lg:max-w-[297px]",
    text: "Hi, my settlement was supposed to arrive in my bank account today, but I haven't received it yet.",
  },
  { at: 1.4, time: "21:58", width: "max-w-[134px] lg:max-w-none", text: "Is there an issue with my account?" },
  { at: 3.2, staff: true, time: "21:59", width: "", text: "Hi! Thank you for contacting Payriff." },
  {
    at: 4.8,
    staff: true,
    time: "21:59",
    width: "max-w-[192px] lg:max-w-[343.7px]",
    text: "I understand that managing your cash flow is important, so let’s look into your settlement right away.",
  },
  {
    at: 6.4,
    staff: true,
    time: "22:00",
    width: "max-w-[190px] lg:max-w-[314.7px]",
    text: "We will get back to you regarding your inquiry.",
  },
];
const HOLD = 7000;
const SPRING =
  "linear(0, 0.061 4%, 0.198 8%, 0.36 12%, 0.518 16%, 0.656 20%, 0.769 24%, 0.855 28%, 0.917 32%, 0.96 36%, 0.987 40%, 1.003 44%, 1.015 54%, 1.011 64%, 1.004 78%, 1)";

export function SupportChat({ className }: { className: string }) {
  const list = useRef<HTMLUListElement>(null);
  /** Messages sent so far. Without scripting or motion the whole conversation shows. */
  const [sent, setSent] = useState(messages.length);
  const [shift, setShift] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [moving, setMoving] = useState(false);

  useEffect(() => {
    const node = list.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: ReturnType<typeof setTimeout>[] = [];

    const show = (count: number) => {
      const row = node.children[Math.max(count - 1, 0)] as HTMLElement;
      // The newest message sits on the bottom line and pushes the earlier ones up.
      setShift(node.offsetHeight - row.offsetTop - row.offsetHeight);
      setSent(count);
    };
    const play = () => {
      setLeaving(false);
      setMoving(false);
      show(0);
      timers = [
        ...messages.map(({ at }, i) =>
          setTimeout(() => {
            setMoving(i > 0);
            show(i + 1);
          }, at * 1000),
        ),
        setTimeout(() => setLeaving(true), 6400 + HOLD),
        setTimeout(play, 6400 + HOLD + 500),
      ];
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        timers.forEach(clearTimeout);
        if (entry.isIntersecting) play();
        else show(0);
      },
      { threshold: 0.35 },
    );
    observer.observe(node.parentElement ?? node);
    return () => {
      timers.forEach(clearTimeout);
      observer.disconnect();
    };
  }, []);

  return (
    <ul
      ref={list}
      className={className}
      style={{
        transform: `translateY(${shift}px)`,
        opacity: leaving ? 0 : 1,
        transition: `opacity 0.4s ease-out${moving ? `, transform 0.5s ${SPRING}` : ""}`,
      }}
    >
      {messages.map(({ staff, text, time, width }, i) => {
        const visible = i < sent;
        return (
          <li
            key={text}
            className={`relative flex w-fit items-end gap-2 rounded-[14px] p-3 text-xs/4 lg:text-lg/6 ${staff ? "self-end bg-white" : "bg-brand-deep text-white"} ${i === 2 ? "mt-6 lg:mt-7" : ""}`}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "none" : `translate(${staff ? 38 : -36}px, 8px) scale(0.8)`,
              transition: visible ? `opacity 0.2s ease-out, transform 0.4s ${SPRING}` : "none",
            }}
          >
            <span className={width}>{text}</span>
            <time className="shrink-0 text-[10px]/3 lg:text-xs/4">{time}</time>
            <Image
              src={`${dir}/${staff ? "tail-staff" : "tail-merchant"}.svg`}
              alt=""
              width={24}
              height={14}
              className={`absolute -bottom-2 -z-10 ${staff ? "right-0 -scale-x-100" : "left-0"}`}
            />
          </li>
        );
      })}
    </ul>
  );
}
