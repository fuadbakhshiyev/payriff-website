import Image from "next/image";
import { LiveWaves } from "@/components/ui/live-waves";
import { auth, external } from "@/lib/site";

const dir = "/contact";

const cards = [
  { icon: "chat", title: "Chat to sales", text: "Speak to our friendly team.", action: "Chat to sales", href: "mailto:info@payriff.com?subject=Sales", wide: true },
  { icon: "headphones", title: "Chat to support", text: "We’re here to help, 24/7.", action: "Chat to support", href: "mailto:info@payriff.com?subject=Support" },
  { icon: "map-point", title: "Visit us", text: "Visit our office HQ.", action: "Get directions", href: "https://www.google.com/maps/search/?api=1&query=Payriff" },
  { icon: "phone", title: "Call us", text: "Mon–Fri from 9am to 6pm.", action: "Call our team", href: "tel:+994557525566" },
];

export function ContactHero() {
  return (
    <div className="p-1 pb-0 lg:p-3 lg:pb-0">
      <section
        data-dark-section=""
        className="smooth-28 relative isolate flex min-h-[720px] flex-col items-center gap-[61px] overflow-hidden bg-night px-5 pt-22 pb-10 text-white lg:smooth-48 lg:min-h-[700px] lg:gap-10 lg:px-10 lg:pt-[190px]"
      >
        <LiveWaves src={`${dir}/waves-m.svg`} cover className="inset-0 -z-10 lg:hidden" />
        <LiveWaves src={`${dir}/waves.svg`} cover className="inset-0 -z-10 max-lg:hidden" />

        <div className="flex flex-col items-center gap-3 text-center lg:gap-6">
          <h1 className="max-w-[230px] text-2xl/7 font-medium md:max-w-none lg:text-5xl/[60px] lg:font-semibold lg:text-[#e1e4e8]">
            Write to us or drop by the office
          </h1>
          <p className="max-w-[327px] text-base/6 md:max-w-none lg:text-lg/6 lg:text-night-muted">
            Ready to help your business grow faster? Let&apos;s talk about how we can help.
          </p>
          <div className="flex gap-2 text-xs/4 lg:gap-3 lg:text-sm/5 lg:font-medium">
            <a href={external.docs} className="glass flex h-8 items-center rounded-full px-3 transition-colors hover:bg-white/15 lg:h-12 lg:px-6">
              Documentation
            </a>
            <a href={auth.signup} className="flex h-8 w-[88px] items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-line lg:h-12 lg:w-[120px]">
              Get started
            </a>
          </div>
        </div>

        <ul className="grid w-full max-w-[1152px] grid-cols-2 gap-3 md:max-w-[600px] lg:max-w-[1152px] lg:grid-cols-4 lg:gap-4">
          {cards.map(({ icon, title, text, action, href, wide }) => (
            <li
              key={icon}
              data-reveal=""
              className="smooth-20 group/card flex flex-col justify-between gap-4 border border-night-line bg-night p-3 transition-[translate,border-color] duration-300 ease-out hover:-translate-y-[3px] hover:border-[#3f4145] lg:smooth-24 lg:gap-12 lg:p-6 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span className="relative flex size-8 items-center justify-center rounded-[8.7px] border border-night-line lg:size-11 lg:rounded-xl">
                <Image src={`${dir}/${icon}.svg`} alt="" width={20} height={20} className="size-[14.5px] transition-opacity duration-300 group-hover/card:opacity-0 lg:size-5" />
                <Image src={`${dir}/${icon}-fill.svg`} alt="" width={20} height={20} className="absolute size-[14.5px] opacity-0 transition-opacity duration-300 group-hover/card:opacity-100 lg:size-5" />
              </span>
              <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="text-sm/5 font-medium text-[#e1e4e8] lg:text-base/6">{title}</h2>
                  <p className="text-xs/4 text-night-muted max-lg:min-h-8 lg:text-sm/5">{text}</p>
                </div>
                <a
                  href={href}
                  className={`flex h-8 w-[116px] max-w-full items-center justify-center self-start rounded-full border border-night-line bg-night text-xs/4 font-medium whitespace-nowrap text-[#e1e4e8] transition-colors hover:border-[#3f4145] hover:bg-night-surface lg:h-11 lg:px-4 lg:text-sm/5 ${wide ? "lg:w-[140px]" : "lg:w-auto"}`}
                >
                  {action}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
