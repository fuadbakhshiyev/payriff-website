import Image from "next/image";
import { Layer } from "@/components/ui/asset";
import { external } from "@/lib/site";

const dir = "/home/banner";

const qr = [
  "inset-0",
  "left-0 top-0 size-[13.84px]",
  "left-[3.95px] top-[3.95px] size-[5.93px]",
  "right-0 top-0 size-[13.84px]",
  "right-[3.95px] top-[3.95px] size-[5.93px]",
  "left-0 bottom-0 size-[13.84px]",
  "left-[3.95px] bottom-[3.95px] size-[5.93px]",
];

export function AppBanner() {
  return (
    <section className="mx-auto w-full max-w-[1320px] px-5">
      <div data-reveal="" className="smooth-28 relative h-[455px] border border-line p-1 lg:smooth-48 lg:h-[428px]">
        <div className="smooth-24 relative h-full overflow-hidden bg-surface lg:smooth-44">
          <span className="absolute right-[-228px] bottom-[281px] flex h-[432px] w-[510px] items-center justify-center max-lg:top-[-227px] max-lg:right-[-283px] max-lg:bottom-auto max-lg:scale-[.675]">
            <Layer src={`${dir}/metal-1.webp`} sizes="353px" className="h-[434.9px] w-[353.3px] -rotate-[76.21deg] skew-x-[2.01deg]" />
          </span>
          <span className="absolute bottom-[-273.5px] left-[-335px] flex h-[577.8px] w-[615.9px] items-center justify-center max-lg:top-[129px] max-lg:bottom-auto max-lg:left-[-393px]">
            <Layer src={`${dir}/metal-2.webp`} sizes="407px" className="h-[446.56px] w-[407.48px] -rotate-[34.2deg] skew-x-[4.45deg]" />
          </span>

          <div className="absolute top-7 left-3 flex flex-col gap-2 pr-3 lg:top-12 lg:left-14 lg:w-[628px] lg:max-w-[50%] lg:gap-3 lg:pr-0 xl:max-w-none">
            <h2 className="text-2xl/8 font-semibold tracking-[-0.035em] text-[#232323] lg:tracking-normal lg:text-5xl/[60px]">Control your business anytime</h2>
            <p className="text-base/6 text-muted lg:text-2xl/8">
              Track all transactions and reports in real-time, directly from your smartphone.
            </p>
          </div>

          <div className="absolute bottom-[31.6px] left-[63px] hidden items-center gap-4 lg:flex">
            <div role="img" aria-label="QR code to download the Payriff app" className="size-[92px] rounded-[9.4px] bg-white p-[9.44px]">
              <span className="relative block size-full">
                {qr.map((place, i) => (
                  <Layer key={place} src={`${dir}/qr-${i + 1}.svg`} className={place} sizes="92px" />
                ))}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <a href={external.appStore}>
                <Image src={`${dir}/app-store.svg`} alt="Download on the App Store" width={142} height={42} />
              </a>
              <a href={external.googlePlay}>
                <Image src={`${dir}/google-play.svg`} alt="Get it on Google Play" width={142} height={42} />
              </a>
            </div>
          </div>
        </div>

        <div className="smooth-24 absolute inset-1 overflow-hidden pointer-events-none lg:inset-0 lg:overflow-visible">
          <Image
            src={`${dir}/app-phone.webp`}
            alt="Payriff mobile app showing sales income"
            width={844}
            height={944}
            sizes="422px"
            className="absolute top-[207.7px] left-1/2 h-auto w-[244px] -translate-x-1/2 lg:top-auto lg:right-[110px] lg:bottom-1 lg:left-auto lg:w-[422px] lg:translate-x-0"
          />
          <div className="absolute inset-x-0 bottom-0 h-[211px] bg-linear-to-t from-surface from-20% to-surface/0 lg:hidden" />
        </div>
        <a
          href={external.googlePlay}
          className="absolute bottom-9 left-1/2 flex h-10 -translate-x-1/2 items-center rounded-full bg-[#232323] px-5 text-sm/4 font-semibold whitespace-nowrap text-white lg:hidden"
        >
          Get the app
        </a>
      </div>
    </section>
  );
}
