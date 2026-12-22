import Image from "next/image";
import { Layer } from "@/components/ui/asset";

export const cityCardLinks = {
  site: "https://citycard.az",
  docs: "https://docs.payriff.com/docs/citycard",
  appStore: "https://apps.apple.com/az/app/citycard-azerbaijan/id6748914698",
  googlePlay: "https://play.google.com/store/apps/details?id=com.payriff.citycard",
};

export function CityCardCta() {
  return (
    <section id="citycard-app" className="mx-auto w-full max-w-[1320px] scroll-mt-32 px-5">
      <div
        data-reveal=""
        data-dark-section=""
        className="smooth-28 relative isolate h-[420px] bg-linear-to-b from-[#0067cd] to-[#4392f3] text-white lg:smooth-48"
      >
        <div className="smooth-28 absolute inset-0 -z-10 overflow-hidden lg:smooth-48">
          <Layer src="/citycard/cta-pattern.svg" className="top-0 left-0 h-[420px] w-[1280px]" />
        </div>
        <div className="absolute top-5 left-5 flex flex-col gap-2 pr-5 lg:top-12 lg:left-[62px] lg:gap-3 lg:pr-0">
          <h2 className="max-w-[240px] text-2xl/8 font-semibold lg:max-w-[440px] lg:text-[40px]/[48px] xl:max-w-[539px] xl:text-5xl/[60px]">
            Pay for your rides quick and easy
          </h2>
          <p className="text-base/6 lg:max-w-[420px] lg:text-xl/7 xl:max-w-[487px] xl:text-2xl/8">
            Scan the QR code, download the app, and start your journey with CityCard.
          </p>
        </div>
        <div className="absolute bottom-8 left-[62px] hidden items-center gap-4 lg:flex">
          <Image src="/citycard/app-qr.svg" alt="QR code to download the CityCard app" width={92} height={92} />
          <div className="flex flex-col gap-2">
            <a href={cityCardLinks.appStore}>
              <Image src="/home/banner/app-store.svg" alt="Download on the App Store" width={142} height={42} />
            </a>
            <a href={cityCardLinks.googlePlay}>
              <Image src="/home/banner/google-play.svg" alt="Get it on Google Play" width={142} height={42} />
            </a>
          </div>
        </div>
        <Image
          src="/citycard/cta.webp"
          alt="CityCard transport card and mobile app"
          width={1242}
          height={926}
          sizes="(min-width: 1280px) 621px, (min-width: 1024px) 480px, 326px"
          className="pointer-events-none absolute right-[-6px] bottom-[14px] h-auto w-[326px] md:max-lg:right-10 lg:right-[-9px] lg:bottom-0 lg:w-[480px] xl:w-[621px]"
        />
        <div className="smooth-28 pointer-events-none absolute inset-x-0 bottom-0 h-[230px] rounded-t-none! bg-linear-to-t from-surface from-20% to-surface/0 lg:hidden" />
        <a
          href={cityCardLinks.googlePlay}
          className="absolute bottom-6 left-1/2 flex h-10 -translate-x-1/2 items-center rounded-full bg-[#0067cd] px-5 text-sm/4 font-semibold whitespace-nowrap lg:hidden"
        >
          Get the app
        </a>
      </div>
    </section>
  );
}
