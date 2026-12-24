import Image from "next/image";
import type { ComponentType } from "react";
import { Layer } from "@/components/ui/asset";
import { SectionTitle } from "@/components/ui/section-heading";
import { auth, external } from "@/lib/site";
import { IconCard } from "./icon-card";
import { AuthorizationIcon, CardSaveIcon, InvoicesIcon, PayoutIcon, PluginsIcon, RefundIcon, ResultCodeIcon } from "./icons";

const dir = "/resources";

const tools = [
  { name: "Claude code", icon: "claude-code" },
  { name: "Cursor", icon: "cursor" },
  { name: "Codex", icon: "codex" },
];

const apis: { title: string; path: string; Icon: ComponentType; text: string }[] = [
  { title: "Authorization", path: "authorization", Icon: AuthorizationIcon, text: "This API allows your system to process payments, verify transactions, and communicate securely with the gateway." },
  { title: "Invoices", path: "invoices", Icon: InvoicesIcon, text: "This API allows you to create an invoice and automatically send a payment link to the customer via SMS." },
  { title: "Payout", path: "payout", Icon: PayoutIcon, text: "This API allows you to transfer funds from your Payriff deposit balance directly to a customer’s card." },
  { title: "Card save", path: "card-save", Icon: CardSaveIcon, text: "This API allows you to securely store a customer’s card for future use without requiring an actual purchase." },
  { title: "Refund / Reverse", path: "refund-reverse", Icon: RefundIcon, text: "This API allows you to refund successful payments, including full, partial, and same-day reversals before settlement." },
  { title: "Result code / messages", path: "result-codes", Icon: ResultCodeIcon, text: "This API allows you to use ResultCodes to determine the technical result of an API operation." },
  { title: "Plugins", path: "docs/plugins", Icon: PluginsIcon, text: "This section lists all enum values that can be returned by the API or sent by the client." },
];

const dash = "absolute w-px bg-[repeating-linear-gradient(to_bottom,#3f4145_0_6px,transparent_6px_12px)]";

function Assistant() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3 lg:gap-8">
        <p data-reveal="" className="flex items-center gap-2 text-xs/4 font-medium text-[#e1e4e8] lg:gap-[9px] lg:text-base/6">
          <span aria-hidden className="relative size-4 shrink-0 rounded-full bg-white lg:size-[18px]">
            <span className="absolute top-1/2 left-1/2 h-2 w-0.5 -translate-1/2 bg-night" />
            <span className="absolute top-1/2 left-1/2 h-0.5 w-2 -translate-1/2 bg-night" />
          </span>
          AI Assistant for Developers
        </p>
        <SectionTitle dark lead="Get instant answers to" rest="API, integration, testing, and development questions." className="lg:max-w-[960px]" />
      </div>
      <div className="flex flex-col items-center gap-5 lg:gap-8">
        <div data-reveal="" className="smooth-20 flex w-full flex-col gap-1 bg-night-surface p-1.5 lg:smooth-24 lg:gap-2 lg:p-2">
          <p className="px-3 py-1 text-sm/5 text-[#e1e4e8] lg:px-4 lg:pb-0 lg:text-lg/6">AI Assistant</p>
          <div className="smooth-16 flex h-[124px] flex-col justify-between border border-night-line bg-night p-3 lg:smooth-24 lg:h-[196px] lg:p-4 lg:pt-6">
            <p className="text-xs/4 text-night-muted lg:px-2.5 lg:text-lg/6">
              What card details can I use to test successful payments and refund flows in development mode?
            </p>
            <div className="flex items-center justify-between">
              <ul className="flex gap-1.5 lg:gap-2">
                {tools.map(({ name, icon }) => (
                  <li key={name} className="flex items-center gap-1 rounded-lg bg-night-surface px-2 py-1.5 text-xs/4 text-[#e1e4e8] lg:text-base/6">
                    <Image src={`${dir}/${icon}.svg`} alt="" width={12} height={12} />
                    {name}
                  </li>
                ))}
              </ul>
              <span aria-hidden className="flex size-7 shrink-0 items-center justify-center rounded-full border border-night-line bg-night-surface lg:size-[46px]">
                <Image src={`${dir}/arrow-up.svg`} alt="" width={20} height={20} className="max-lg:size-3.5" />
              </span>
            </div>
          </div>
        </div>
        <a
          data-reveal=""
          href={auth.signup}
          className="group flex h-9 items-center gap-2 rounded-full border border-[#1f5563] bg-linear-to-r from-[#016fd01a] to-[#4dbdc61a] bg-black/20 pr-1 pl-3 text-xs/4 font-medium whitespace-nowrap text-white lg:h-[52px] lg:gap-2.5 lg:pl-5 lg:text-base/[19.2px]"
        >
          Get Started
          <span className="flex size-7 items-center justify-center rounded-full bg-white lg:size-11">
            <Image
              src="/home/docs/arrow-right.svg"
              alt=""
              width={25}
              height={25}
              className="transition-transform duration-300 group-hover:-rotate-45 group-focus-visible:-rotate-45 max-lg:size-4"
            />
          </span>
        </a>
      </div>
    </div>
  );
}

function ApiGrid() {
  return (
    <div className="relative w-[200px] self-end py-2.5 min-[700px]:w-full min-[700px]:max-w-[954px] min-[700px]:py-12">
      {/* Dashed rulers along the edges of every column */}
      <div aria-hidden className="absolute inset-0 grid gap-6 min-[700px]:grid-cols-2 lg:grid-cols-3">
        {["", "max-[699px]:hidden", "max-lg:hidden"].map((column, i) => (
          <div key={i} className={`relative ${column}`}>
            <span className={`${dash} top-0 left-0 h-full ${i < 2 ? "lg:h-[69%]" : ""}`} />
            <span className={`${dash} top-0 right-0 h-full ${i === 0 ? "lg:h-[69%]" : ""}`} />
          </div>
        ))}
      </div>
      <ul className="relative grid gap-2 min-[700px]:grid-cols-2 min-[700px]:gap-6 lg:grid-cols-3">
        {apis.map(({ title, path, Icon, text }) => (
          <li key={title} data-reveal="" className="last:lg:col-start-3">
            <IconCard className="smooth-16 group relative flex overflow-hidden h-[200px] flex-col gap-3 bg-night-surface p-3 min-[700px]:smooth-24 min-[700px]:h-[300px] min-[700px]:gap-[30px] min-[700px]:p-6">
              {/* The artwork sits 1/12 inside its box: pull it out so it lines up with the text */}
              <div className="-mt-[2.67px] -ml-[2.67px] size-8 shrink-0 min-[700px]:-mt-1 min-[700px]:-ml-1 min-[700px]:size-12">
                <Icon />
              </div>
              <p className="text-xs/4 text-night-muted min-[700px]:max-w-[254px] min-[700px]:text-base/6">{text}</p>
              <a
                href={`${external.docs}/${path}`}
                className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full border border-night-line bg-night py-1.5 pr-2 pl-3 text-xs/4 whitespace-nowrap text-white after:absolute after:-inset-72 min-[700px]:right-4 min-[700px]:bottom-4 min-[700px]:text-sm/5"
              >
                {title}
                <Image
                  src={`${dir}/arrow-light.svg`}
                  alt=""
                  width={16}
                  height={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-[699px]:size-3"
                />
              </a>
            </IconCard>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DeveloperDocs() {
  return (
    <section className="px-1 lg:px-3">
      <div data-dark-section="" className="smooth-28 relative isolate overflow-hidden bg-night px-4 py-8 lg:smooth-80 lg:px-[68px] lg:py-20">
        <Layer src="/home/docs/sun.webp" sizes="650px" className="top-0 right-0 -z-10 size-[367px] -scale-x-100 lg:size-[650px]" />
        <div className="mx-auto flex max-w-[1280px] flex-col gap-16 lg:gap-32">
          <Assistant />
          <div className="flex flex-col gap-5 lg:gap-8">
            <SectionTitle
              dark
              lead="Enjoy a complete ecosystem of"
              rest="flexible online payment solutions to operate your business securely."
              className="lg:max-w-[960px]"
            />
            <div data-reveal="" className="flex gap-4 text-xs/4 text-white lg:text-base/4">
              <a href={external.docs} className="flex items-center gap-2 rounded-full bg-brand px-3 py-2 transition-colors hover:bg-[#43adb6] lg:px-5 lg:py-[15px]">
                View Payriff doc
                <Image src="/home/docs/chevron.svg" alt="" width={10} height={10} />
              </a>
              <a href={external.apiDocs} className="flex items-center rounded-full border border-night-line px-3 py-2 transition-colors hover:bg-night-surface lg:px-5 lg:py-3.5">
                View API docs
              </a>
            </div>
          </div>
          <ApiGrid />
        </div>
      </div>
    </section>
  );
}
