import type { ReactNode } from "react";
import { Layer } from "@/components/ui/asset";
import { CallScene, OfficeScene, SalesScene, SupportScene } from "./contact-scenes";

type Card = { icon: string; title: string; text: string; href: string; scene: ReactNode };

const cards: Card[] = [
  { icon: "chat", title: "Chat to sales", text: "Speak to our friendly team.", href: "mailto:info@payriff.com?subject=Sales", scene: <SalesScene /> },
  { icon: "headphones", title: "Chat to support", text: "We’re here to help, 24/7.", href: "mailto:info@payriff.com?subject=Support", scene: <SupportScene /> },
  { icon: "map-point", title: "Visit us", text: "Visit our office HQ.", href: "https://www.google.com/maps/search/?api=1&query=Payriff", scene: <OfficeScene /> },
  { icon: "phone", title: "+994 55 752 55 66", text: "Call us Mon–Fri, 9am to 6pm.", href: "tel:+994557525566", scene: <CallScene /> },
];

/** One dark panel: heading and email on the left, a 2×2 grid of contacts on the right. Plain rows on phones. */
export function ContactCards() {
  return (
    <section aria-labelledby="get-in-touch" className="mx-auto w-full max-w-[1360px] px-4 lg:px-5">
      <div
        data-reveal=""
        data-dark-section=""
        className="smooth-28 relative isolate flex flex-col overflow-hidden bg-night text-white lg:smooth-32 xl:h-[640px] xl:flex-row"
      >
        <Layer
          src="/home/docs/sun.webp"
          sizes="850px"
          className="bottom-0 left-0 -z-10 size-[420px] -scale-y-100 opacity-50 [mask-image:linear-gradient(90deg,#000_38%,transparent_61%)] max-xl:[mask-image:linear-gradient(90deg,#000,transparent)] xl:size-[850px]"
        />
        <div className="contents xl:flex xl:w-[39.4%] xl:shrink-0 xl:flex-col xl:justify-between xl:p-14">
          <div className="flex flex-col gap-3 px-6 py-9 md:px-9 md:py-12 xl:gap-5 xl:p-0">
            <h2 id="get-in-touch" className="text-[40px]/[48px] font-medium xl:text-[64px]/[72px]">
              Get in touch.
            </h2>
            <p className="max-w-[380px] text-base/6 text-night-muted xl:text-xl/[30px]">
              Choose the way that suits you best, and our team will take it from there.
            </p>
          </div>
          <div className="order-last flex flex-col gap-1 border-t border-white/12 px-6 py-8 md:px-9 xl:order-none xl:gap-2 xl:border-0 xl:p-0">
            <p className="text-sm/5 text-white/64 xl:text-base/6">We’ll reply within 24 hours</p>
            <a href="mailto:info@payriff.com" className="self-start text-[22px]/[30px] font-medium transition-opacity duration-300 hover:opacity-70 xl:text-[28px]/9">
              info@payriff.com
            </a>
          </div>
        </div>
        <ul className="grid grow md:grid-cols-2 xl:grid-rows-2">
          {cards.map(({ icon, title, text, href, scene }) => (
            <li key={icon} className="border-t border-white/12 md:even:border-l xl:nth-[-n+2]:border-t-0">
              <a href={href} className="group relative isolate flex h-full overflow-hidden -outline-offset-2 md:h-80">
                {/* Light that rises from the lower edge on hover */}
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-white/3 bg-[radial-gradient(70%_60%_at_50%_110%,rgb(214_212_235/0.34),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <div aria-hidden className="absolute inset-x-0 top-0 h-[214px] max-md:hidden">
                  {scene}
                </div>
                <span className="flex w-full items-center gap-4 py-5 pr-5 pl-6 md:mt-auto md:px-9 md:pt-0 md:pb-9">
                  <span aria-hidden className="size-7 shrink-0 bg-white md:hidden" style={{ mask: `url(/contact/${icon}.svg) center / contain no-repeat` }} />
                  <span className="flex min-w-0 grow flex-col gap-0.5 md:gap-1">
                    <span className="text-lg/[26px] font-medium md:text-2xl/8">{title}</span>
                    <span className="text-sm/5 text-night-muted md:text-base/6">{text}</span>
                  </span>
                  <span
                    aria-hidden
                    className="flex size-11 shrink-0 items-center justify-center rounded-full border border-night-line bg-night transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-night"
                  >
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-transform duration-300 ease-out group-hover:translate-x-px group-hover:-translate-y-px">
                      <path d="M6 14 14 6M7.5 6H14v6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
