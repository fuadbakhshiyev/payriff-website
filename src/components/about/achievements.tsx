import { SectionLabel, SectionTitle } from "@/components/ui/section-heading";
import { MilestoneFan } from "./milestone-fan";

export function Achievements() {
  return (
    <section className="mx-auto w-full max-w-[1320px] px-5">
      <div className="flex flex-col gap-3 lg:gap-8">
        <SectionLabel>Our achievements</SectionLabel>
        <SectionTitle
          lead="Milestones that reflect our commitment to"
          rest="innovation, security, and shaping the future of digital payments."
        />
      </div>
      <MilestoneFan />
    </section>
  );
}
