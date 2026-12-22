"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { external, mobileApp, pages, products, solutions } from "@/lib/site";
import { Logo } from "./logo";

/** Clear at the top of the page, then tinted to suit whatever passes underneath. */
type Glass = "clear" | "dark" | "light";
type Menu = "solutions" | "language" | null;

const languages = [
  { label: "Azerbaijani", code: "az" },
  { label: "English", code: "en" },
  { label: "Russian", code: "ru" },
];

function Chevron({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" className={`size-4 ${className}`}>
      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LanguageMenu({ id }: { id: string }) {
  return (
    <ul id={id} className="w-36 overflow-hidden rounded-2xl bg-white py-1 text-xs/4 text-ink shadow-[0_12px_32px_rgb(20_19_24/0.16)]">
      {languages.map(({ label, code }) => {
        const current = code === "en";
        return (
          <li
            key={code}
            lang="en"
            aria-current={current || undefined}
            aria-disabled={!current || undefined}
            className={`flex h-9 items-center justify-between border-b border-line px-3 last:border-0 ${current ? "" : "text-muted"}`}
          >
            {label}
            {current && (
              <svg aria-hidden viewBox="0 0 16 16" fill="none" className="size-4">
                <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Spelling used in the desktop menu design, where it differs from the rest of the site. */
const menuLabels: Record<string, string> = {
  "/citycard": "Citycard",
  "/solutions/bulk-invoice": "Bulk Invoice",
  "/solutions/payout": "Payout to Card",
};

function MenuLink({ item, arrow = false }: { item: (typeof solutions)[number]; arrow?: boolean }) {
  return (
    <li>
      <Link
        href={item.href}
        prefetch={false}
        className="group -mx-3 -my-1.5 flex flex-col gap-1 rounded-xl px-3 py-1.5 transition-colors duration-200 hover:bg-surface"
      >
        <span className="flex items-center gap-1 text-base/6 font-medium">
          {menuLabels[item.href] ?? item.label}
          {arrow && (
            <Image
              src="/shared/arrow-right.svg"
              alt=""
              width={20}
              height={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          )}
        </span>
        <span className="text-sm/5 text-muted">{item.description}</span>
      </Link>
    </li>
  );
}

function AppPromo() {
  return (
    <Link href={mobileApp.href} prefetch={false} className="flex items-center gap-2 rounded-xl bg-surface p-3">
      <Image src="/shared/app-promo.webp" alt="" width={56} height={56} />
      <span className="grow">
        <span className="block text-xs/4 font-semibold text-muted uppercase">Your business in your pocket</span>
        <span className="mt-1 block text-xs/4 font-medium">
          Mobile app keeps your cash flow moving wherever you are.
        </span>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const inSolutions = [...solutions, ...products, mobileApp].some(({ href }) => href === pathname);
  const [menu, setMenu] = useState<Menu>(null);
  const [sidebar, setSidebar] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [glass, setGlass] = useState<Glass>("clear");
  const root = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const update = () => {
      const bar = root.current?.getBoundingClientRect();
      if (!bar) return;
      const middle = bar.top + bar.height / 2;
      const overDark = [...document.querySelectorAll("[data-dark-section]")].some((section) => {
        const { top, bottom } = section.getBoundingClientRect();
        return top <= middle && bottom >= middle;
      });
      setGlass(!overDark ? "light" : window.scrollY > 24 ? "dark" : "clear");
    };
    // The page may open already scrolled, after a reload or through a link to a section.
    const frame = requestAnimationFrame(update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setMenu(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(null);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (sidebar && !node.open) node.showModal();
    if (!sidebar && node.open) node.close();
    document.documentElement.style.overflow = sidebar ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [sidebar]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => desktop.matches && setSidebar(false);
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  const toggle = (next: Exclude<Menu, null>) => setMenu((open) => (open === next ? null : next));
  const closeSidebar = () => setSidebar(false);

  return (
    <header
      ref={root}
      className="fixed inset-x-5 top-3 z-50 lg:inset-x-11 lg:top-6 lg:mx-auto lg:max-w-[1000px]"
    >
      <div
        data-glass={glass}
        className="header-glass flex h-12 items-center justify-between rounded-full py-2 pr-2 pl-4 lg:h-[66px] lg:py-3 lg:pr-3 lg:pl-6"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => setSidebar(true)}
            className="-m-2 p-2 lg:hidden"
          >
            <svg aria-hidden viewBox="0 0 20 20" fill="none" className="size-5">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
            </svg>
          </button>
          <Link href="/">
            <Logo tone={glass === "light" ? "color" : "white"} />
          </Link>
        </div>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-2 text-sm/5">
            <li>
              <button
                type="button"
                aria-expanded={menu === "solutions"}
                aria-controls="solutions-menu"
                onClick={() => toggle("solutions")}
                className={`px-3 underline-offset-[6px] hover:underline aria-expanded:underline ${inSolutions ? "underline" : ""}`}
              >
                Solutions
              </button>
            </li>
            {pages.map(({ label, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  prefetch={false}
                  aria-current={href === pathname ? "page" : undefined}
                  className="px-3 underline-offset-[6px] hover:underline aria-[current=page]:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5 lg:gap-3">
          <button
            type="button"
            aria-label="Language: English"
            aria-expanded={menu === "language"}
            aria-controls="language-menu"
            onClick={() => toggle("language")}
            className="flex items-center gap-1.5 p-1 text-xs/4 lg:gap-1 lg:text-sm/5"
          >
            EN
            <Image
              src="/shared/chevron.svg"
              alt=""
              width={8}
              height={7}
              className={`rotate-180 transition-[filter] duration-300 ${glass === "light" ? "invert-[.8]" : ""}`}
            />
          </button>
          <a
            href={external.login}
            className="flex h-8 items-center rounded-full bg-brand px-3 text-xs/4 text-white transition-colors hover:bg-[#43adb6] lg:h-[42px] lg:px-[18.66px] lg:text-sm/5"
          >
            Login
          </a>
        </div>
      </div>

      {menu === "language" && (
        <div className="absolute top-full right-2 mt-2">
          <LanguageMenu id="language-menu" />
        </div>
      )}

      {menu === "solutions" && (
        <div
          id="solutions-menu"
          className="smooth-20 absolute top-full left-1/2 mt-5 hidden max-h-[calc(100dvh-122px)] w-[min(1226px,100vw-88px)] -translate-x-1/2 flex-col gap-10 overflow-y-auto overscroll-contain bg-white px-6 py-5 text-ink shadow-[0_24px_64px_rgb(20_19_24/0.16)] transition-[opacity,translate] duration-300 ease-out lg:flex motion-safe:starting:-translate-y-2 motion-safe:starting:opacity-0"
        >
          <div className="grid grid-cols-[250fr_888fr] gap-10">
            <div className="flex flex-col gap-6">
              <p className="text-xs/4 font-semibold text-muted uppercase">Developed by Payriff</p>
              <ul className="flex flex-col gap-3">
                {products.map((item) => (
                  <MenuLink key={item.href} item={item} arrow />
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-xs/4 font-semibold text-muted uppercase">Solutions</p>
              <ul className="grid auto-cols-fr grid-flow-col grid-rows-4 gap-x-6 gap-y-3">
                {solutions.map((item) => (
                  <MenuLink key={item.href} item={item} />
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t border-line pt-4">
            <Link
              href={mobileApp.href}
              prefetch={false}
              className="group flex h-20 max-w-[589px] items-center gap-2 rounded-xl bg-surface p-3 transition-colors duration-200 hover:bg-line"
            >
              <Image src="/shared/app-promo.webp" alt="" width={56} height={56} />
              <span className="flex grow flex-col gap-1">
                <span className="flex items-center justify-between text-xs/4 font-semibold text-muted uppercase">
                  Your business in your pocket
                  <Image
                    src="/shared/arrow-right-up.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
                <span className="text-base/6 font-medium">Mobile app keeps your cash flow moving wherever you are.</span>
              </span>
            </Link>
          </div>
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label="Menu"
        onClose={closeSidebar}
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-white text-ink"
      >
        <div className="sticky top-0 z-10 flex h-14 items-center justify-between bg-white px-5 py-3">
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Close menu" onClick={closeSidebar} className="-m-2 p-2">
              <svg aria-hidden viewBox="0 0 20 20" fill="none" className="size-5">
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
              </svg>
            </button>
            <Logo tone="color" />
          </div>
          <a href={external.login} className="flex h-8 items-center rounded-full bg-brand px-3 text-xs/4 text-white">
            Login
          </a>
        </div>
        <nav aria-label="Mobile" className="px-5 pb-8 text-sm/5">
          <Link href="/" onClick={closeSidebar} className="flex h-9 items-center">
            Home
          </Link>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((open) => !open)}
            className="flex h-9 w-full items-center justify-between"
          >
            Solutions
            <Chevron className={`transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
          {expanded && (
            <div className="pb-4">
              {[
                { title: "Solutions", links: solutions },
                { title: "Developed by Payriff", links: products },
              ].map((group) => (
                <div key={group.title} className="pt-3">
                  <p className="text-xs/4 font-semibold text-muted uppercase">{group.title}</p>
                  <ul>
                    {group.links.map((item) => (
                      <li key={item.href} className="border-b border-line">
                        <Link href={item.href} prefetch={false} onClick={closeSidebar} className="block py-2">
                          <span className="block font-medium">{item.label}</span>
                          <span className="block text-xs/4 text-muted">{item.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="pt-4">
                <AppPromo />
              </div>
            </div>
          )}
          {pages.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              onClick={closeSidebar}
              aria-current={item.href === pathname ? "page" : undefined}
              className="flex h-9 items-center aria-[current=page]:text-brand"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
