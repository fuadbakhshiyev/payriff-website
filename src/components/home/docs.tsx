import Image from "next/image";
import type { ReactNode } from "react";
import { Layer } from "@/components/ui/asset";
import { InView } from "@/components/ui/in-view";
import { SectionTitle } from "@/components/ui/section-heading";
import { external } from "@/lib/site";
import { DocsCta } from "./docs-cta";
import { IntegrationLines } from "./integration-lines";

const dir = "/home/docs";

function DocCard({ title, text, href, children }: { title: string; text: string; href: string; children: ReactNode }) {
  return (
    <article data-reveal="" className="group relative flex flex-col gap-4">
      <InView className="smooth-24 relative isolate h-[250px] overflow-hidden border border-night-line bg-night-surface lg:h-[384px]">
        <div className="absolute top-[-34px] left-[6px] -z-10 size-[1152px] opacity-44 [mask:url(/home/docs/pattern-mask.svg)]">
          <Image src={`${dir}/pattern.svg`} alt="" width={1152} height={1152} className="max-w-none" />
        </div>
        {children}
        <span
          aria-hidden
          className="absolute bottom-4 left-4 flex size-8 items-center justify-center rounded-full border border-night-line bg-night transition-colors group-hover:bg-night-line lg:bottom-[19px] lg:left-[19px] lg:size-[50px]"
        >
          <Image src={`${dir}/arrow-up-right.svg`} alt="" width={24} height={24} className="max-lg:size-4" />
        </span>
      </InView>
      <div className="flex flex-col gap-1.5 lg:gap-2 lg:tracking-[-0.02em]">
        <h3 className="text-base/6 text-white lg:text-[28px]/9">
          <a href={href} className="after:absolute after:inset-0">
            {title}
          </a>
        </h3>
        <p className="text-sm/5 text-night-muted lg:text-2xl/7">{text}</p>
      </div>
    </article>
  );
}

/** Cursor that keeps wandering around its Figma position. */
function CursorLabel({ children, className }: { children: ReactNode; className: string }) {
  return <span className={`absolute block ${className}`}>{children}</span>;
}

export function Docs() {
  return (
    <section className="px-1 lg:px-3">
      <div data-dark-section="" className="smooth-28 relative isolate overflow-hidden bg-night px-4 pt-8 pb-4 lg:smooth-80 lg:p-20 lg:pb-[80px]">
        <Layer src={`${dir}/sun.webp`} className="top-0 right-0 -z-10 size-[360px] -scale-x-100 lg:right-[-24px] lg:size-[650px]" />
        <div className="mx-auto flex max-w-[1256px] flex-col gap-16 lg:gap-[128px]">
          <div className="flex flex-col gap-6 lg:gap-8">
            <SectionTitle
              dark
              lead="Optimize your payment workflows with"
              rest="versatile integration tools designed for your unique business model."
              className="lg:max-w-[960px]"
            />
            <div className="flex gap-4 text-xs/4 text-white lg:text-base/6">
              <a href={external.docs} className="flex items-center gap-2 rounded-full bg-brand px-3 py-2 transition-colors hover:bg-[#43adb6] lg:px-5 lg:py-[15px]">
                View Payriff doc
                <Image src={`${dir}/chevron.svg`} alt="" width={10} height={10} />
              </a>
              <a href={external.apiDocs} className="flex items-center rounded-full border border-night-line px-3 py-2 transition-colors hover:bg-night-surface lg:px-5 lg:py-3.5">
                View API docs
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-6 lg:gap-10">
            <SectionTitle
              dark
              lead="Integrate online payments seamlessly with"
              rest="comprehensive API documentation and sandbox testing."
              className="max-lg:text-base/6 lg:max-w-[960px]"
            />
            <div className="grid gap-6 min-[700px]:grid-cols-2">
              <DocCard
                href={external.apiDocs}
                title="Comprehensive API Documentation"
                text="A centralized library of integration methods and code snippets."
              >
                <div className="absolute top-[30px] left-[43px] h-[191px] w-[250px] lg:top-[17px] lg:left-[79px] lg:h-[348px] lg:w-[455px]">
                  <Image
                    src={`${dir}/integration.webp`}
                    alt="Payriff connects to OpenCart, REST API, dashboard, no-code and WooCommerce"
                    fill
                    sizes="455px"
                  />
                  <IntegrationLines />
                </div>
              </DocCard>
              <DocCard
                href={external.docs}
                title="The Payriff Knowledge Base"
                text="Access comprehensive technical documentation directly from the source."
              >
                <div className="absolute top-0 left-0 h-[384px] w-[616px] max-lg:origin-top-left max-lg:scale-[.595] max-lg:-translate-x-[33px] max-lg:translate-y-[25px]">
                  <Image
                    src={`${dir}/docs-mock.webp`}
                    alt="Payriff Guides and Documentation site"
                    width={401}
                    height={327}
                    className="absolute top-[56px] left-[214px] max-w-none"
                  />
                  <CursorLabel className="wander-a top-[40px] left-[471px] h-10 w-[121px]">
                    <span className="absolute top-0 left-0 rounded-full bg-white px-2 py-[5px] text-[10px]/3 font-medium whitespace-nowrap text-[#232323]">
                      Search API docs
                    </span>
                    <Image src={`${dir}/cursor-white.svg`} alt="" width={20.74} height={20.74} className="absolute top-[14px] left-[97px] rotate-[47.6deg]" />
                  </CursorLabel>
                  <CursorLabel className="wander-b top-[142px] left-[132px] h-[71px] w-[193px]">
                    <span className="absolute top-0 left-[31px] rounded-full bg-brand px-3.5 py-[5px] text-base/6 font-medium whitespace-nowrap text-white">
                      Search Payments
                    </span>
                    <Image src={`${dir}/cursor-teal.svg`} alt="" width={32} height={32} className="absolute top-[33px] left-[7px] rotate-[127.97deg] -scale-y-100" />
                  </CursorLabel>
                </div>
              </DocCard>
            </div>
          </div>

          <div data-reveal="" className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:gap-0 lg:items-center">
            <h2 className="text-lg/6 text-night-muted lg:text-[32px]/10 lg:tracking-[-0.03em]">
              <span className="block text-white">Ready-to-Use Plugins.</span>
              Download, activate, and enter your API key to get started.
            </h2>
            <Image
              src={`${dir}/plugins.webp`}
              alt="OpenCart and WooCommerce plugins"
              width={424}
              height={161}
              className="h-auto w-[295px] shrink-0 max-lg:mx-auto lg:w-[424px]"
            />
          </div>

          <DocsCta />
        </div>
      </div>
    </section>
  );
}
