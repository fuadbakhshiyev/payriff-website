import Link from "next/link";
import { auth, external } from "@/lib/site";

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 20 20" fill="none" className={className}>
      <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HeroButtons() {
  return (
    <div className="flex gap-2 text-xs/4 lg:gap-3 lg:text-sm/5">
      <Link
        href="/contact"
        prefetch={false}
        className="flex h-10 items-center rounded-full border border-line bg-white px-[15px] transition-colors duration-200 hover:bg-surface lg:h-11"
      >
        Contact
      </Link>
      <a
        href={auth.signup}
        className="group flex h-10 items-center gap-2 rounded-full bg-brand px-4 font-medium text-white transition-colors duration-200 hover:bg-[#43b0b9] lg:h-11 lg:gap-1.5"
      >
        Get started
        <Arrow className="size-4 transition-transform duration-300 ease-out group-hover:-rotate-45 lg:size-5" />
      </a>
    </div>
  );
}

export function LearnMore({ href = external.docs }: { href?: string }) {
  return (
    <a
      data-reveal=""
      href={href}
      className="group flex h-9 items-center gap-2 self-center rounded-full bg-brand p-1 pl-4 text-xs/4 font-medium text-white transition-colors duration-200 hover:bg-[#43b0b9] lg:h-[52px] lg:gap-3 lg:pl-5 lg:text-base/6"
    >
      Learn more
      <span className="grid size-7 place-items-center rounded-full bg-white text-brand lg:size-11">
        <Arrow className="size-4 transition-transform duration-300 ease-out group-hover:-rotate-45 lg:size-6" />
      </span>
    </a>
  );
}
