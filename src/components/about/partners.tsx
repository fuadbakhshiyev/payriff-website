import { InView } from "@/components/ui/in-view";
import { SectionLabel } from "@/components/ui/section-heading";
import { PartnerWall } from "./partner-wall";

export function Partners() {
  return (
    <section className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 lg:gap-16">
      <div className="flex flex-col gap-3 lg:gap-8">
        <SectionLabel>Partners</SectionLabel>
        <h2
          data-reveal=""
          className="max-w-[820px] bg-linear-to-r from-ink to-brand-icon bg-clip-text text-lg/6 text-transparent lg:text-[32px]/10"
        >
          Nearly 300 forward-thinking companies and leading brands{" "}
          <span className="text-muted">
            rely on Payriff’s secure ecosystem to power their daily digital transactions
          </span>
        </h2>
      </div>
      <InView>
        <PartnerWall />
      </InView>
    </section>
  );
}
