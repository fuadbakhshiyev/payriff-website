import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { InView } from "@/components/ui/in-view";
import { Layer } from "@/components/ui/asset";
import { LiveWaves } from "@/components/ui/live-waves";
import { SectionTitle } from "@/components/ui/section-heading";
import { SupportChat } from "./support-chat";

const dir = "/home/functionality";

function Card({
  title,
  text,
  className = "",
  compact = false,
  children,
}: {
  title: string;
  text: string;
  compact?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <InView data-reveal="" className={`smooth-24 relative isolate overflow-hidden border border-line bg-surface ${className}`}>
      <div className={`relative z-10 flex flex-col gap-1 p-5 pr-4 pb-4 lg:gap-0 lg:px-[23px] ${compact ? "lg:pt-[19px]" : "lg:pt-[27px]"}`}>
        <h3 className="text-lg/6 font-medium lg:text-[28px]/9">{title}</h3>
        <p className="text-base/6 text-subtle lg:max-w-[662px] lg:pt-1 lg:text-2xl/8">{text}</p>
      </div>
      {children}
    </InView>
  );
}

export function Functionality() {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-12">
      <SectionTitle
        lead="Use the Payriff API and Software Services to"
        rest="seamlessly accept payments, send payouts, and manage your business online."
      />
      <div className="grid gap-4 min-[700px]:grid-cols-2 xl:grid-cols-[791fr_473fr]">
        <Card
          title="Borderless commerce"
          text="Accept online payments worldwide and grow your revenue globally."
          className="h-[400px] lg:h-[710px]"
        >
          <LiveWaves
            src={`${dir}/commerce-waves.svg`}
            className="top-[11px] left-[-130px] h-[706px] w-[1301px] -rotate-[8.27deg] -skew-x-[1.28deg] max-lg:hidden"
          />
          <LiveWaves src={`${dir}/commerce-waves-m.svg`} className="inset-x-0 top-[112px] aspect-[670/576] lg:hidden" />
          <div className="smooth-14 absolute top-[146px] left-8 h-[495px] w-[710px] overflow-hidden max-lg:origin-top-left max-lg:scale-[.735] lg:top-[214px] lg:left-20">
            <Image
              src={`${dir}/checkout.webp`}
              alt="Payriff checkout page with order details and card payment form"
              width={1420}
              height={990}
              className="h-[495px] w-[710px] max-w-none"
            />
          </div>
          <div className="absolute inset-y-0 top-[146px] right-0 w-40 bg-linear-to-r from-surface/0 to-surface lg:top-[215px] lg:w-[217px]" />
        </Card>

        <Card title="Card save" text="Pay with one click next time." className="h-[400px] lg:h-[710px]">
          {/* Not in Figma, added at the owner's request: the 1click mark, in the manner of the support card. */}
          <span
            aria-hidden
            className="enter absolute top-[88px] left-[34px] size-[304px] lg:top-[142px] lg:left-[52px] lg:size-[536px]"
            style={{ "--from-y": "60px", "--from-s": 0.85, "--dur": "1.4s" } as CSSProperties}
          >
            <span className="drift absolute inset-0 rounded-[50%_50%_50%_6%] bg-[#eaecf0]" />
          </span>
          <div className="absolute top-[120px] left-[17px] h-[248px] w-[300px] lg:top-[227px] lg:left-[27px] lg:h-[326.4px] lg:w-[392.9px]">
            <Image src={`${dir}/choose-card.webp`} alt="Saved cards: Visa and Mastercard" fill sizes="393px" />
          </div>
          <div
            className="visit-cards absolute top-[314px] left-[142px] h-16 w-[158px] lg:top-[510.8px] lg:left-[166.3px] lg:h-[99px] lg:w-[244.7px]"
          >
            <Image src={`${dir}/pay-1click.webp`} alt="Pay with 1click" fill sizes="245px" />
          </div>
        </Card>
      </div>

      <div className="-mt-4 grid gap-4 min-[700px]:grid-cols-2 lg:-mt-8">
        <Card
          title="24/7 Technical Support"
          text="Always-on assistance for your business."
          className="pb-5 lg:h-[612px] lg:pb-0"
        >
          <span
            className="enter absolute top-[205px] left-[-173px] h-[369px] w-[430.6px] lg:top-[295px] lg:left-[-96px] lg:h-[440px] lg:w-[514px]"
            style={{ "--from-y": "60px", "--from-s": 0.85, "--dur": "1.4s" } as CSSProperties}
          >
            <Layer src={`${dir}/support-bg.svg`} className="drift inset-0" />
          </span>
          <SupportChat className="relative z-10 flex flex-col gap-2 px-5 lg:absolute lg:top-[147px] lg:right-[23px] lg:left-[27px] lg:gap-3 lg:px-0" />
        </Card>

        <Card compact title="Payout" text="Hundreds of transfers in a single click." className="h-[400px] min-[700px]:max-lg:h-auto lg:h-[612px]">
          <LiveWaves
            src={`${dir}/payout-waves.svg`}
            className="top-[156px] left-[-262px] h-[740.6px] w-[915.8px] -scale-y-100 max-lg:hidden"
          />
          <LiveWaves src={`${dir}/payout-waves-m.svg`} cover className="inset-0 lg:hidden" />
          <div className="absolute inset-x-0 top-[88px] bottom-0 overflow-hidden lg:top-[108px] lg:max-xl:right-auto lg:max-xl:bottom-auto lg:max-xl:h-[630px] lg:max-xl:w-[125%] lg:max-xl:origin-top-left lg:max-xl:scale-80">
            <div className="absolute hidden lg:top-0 lg:left-[63px] lg:block lg:h-[427.7px] lg:w-[503.2px]">
              <Image
                src={`${dir}/payout-form.webp`}
                alt="Payout form with recipient, amount, bank and card details"
                fill
                sizes="503px"
                className="object-contain object-bottom"
              />
            </div>
            <div className="smooth-20 absolute top-[-109.5px] left-1/2 h-[388.4px] w-[300px] -translate-x-1/2 bg-white lg:hidden">
              <Image src={`${dir}/payout-m-details.webp`} alt="Payout form with recipient, amount, bank and card details" width={840} height={427} className="absolute top-[109.5px] left-[25.2px] h-[142.5px] w-[280px] max-w-none" />
              <Image src={`${dir}/payout-m-bank.webp`} alt="" width={749} height={127} className="absolute top-[272.2px] left-[25.2px] h-[42.2px] w-[249.5px]" />
              <Image src={`${dir}/payout-m-card.webp`} alt="" width={749} height={124} className="absolute top-[321.9px] left-[25.2px] h-[41.3px] w-[249.5px]" />
            </div>
            <div className="absolute inset-x-0 top-0 h-[220px] bg-linear-to-b from-surface to-surface/0 lg:h-24" />
            <div
              className="visit-bank absolute top-[172.7px] left-[calc(50%-145px)] h-[49.4px] w-[120.3px] lg:top-[277px] lg:left-[66px] lg:h-[72.4px] lg:w-[150.2px]"
            >
              <Image src={`${dir}/choose-bank.webp`} alt="Choose bank" fill sizes="150px" className="max-lg:hidden" />
              <Image src={`${dir}/choose-bank-m.webp`} alt="Choose bank" fill sizes="120px" className="lg:hidden" />
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
