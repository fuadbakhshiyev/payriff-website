import Image from "next/image";
import { SectionLabel } from "@/components/ui/section-heading";
import { MilestoneWheel } from "./milestone-wheel";

export function Achievements() {
  return (
    <div className="px-1 lg:px-3">
      <section
        data-dark-section=""
        className="smooth-28 relative isolate h-[640px] overflow-hidden bg-night text-white lg:smooth-80 lg:h-[1560px]"
      >
        <Image src="/about/building.webp" alt="" fill sizes="100vw" className="-z-10 scale-[1.02] object-cover blur-[3px]" />
        <div className="absolute inset-0 -z-10 bg-night/60" />
        <div className="mx-auto flex max-w-[1312px] flex-col gap-3 px-5 pt-10 lg:gap-8 lg:px-4 lg:pt-32 xl:px-[68px]">
          <SectionLabel>Our achievements</SectionLabel>
          <h2 data-reveal="" className="max-w-[972px] text-lg/6 lg:text-[32px]/10">
            Milestones that reflect our commitment to{" "}
            <span className="text-subtle">
              innovation, security, and shaping the future of digital payments.
            </span>
          </h2>
        </div>
        <MilestoneWheel />
      </section>
    </div>
  );
}
