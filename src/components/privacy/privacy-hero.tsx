import { LiveWaves } from "@/components/ui/live-waves";
import { auth, external } from "@/lib/site";

export function PrivacyHero() {
  return (
    <div className="p-1 pb-0 lg:p-3 lg:pb-0">
      <section
        data-dark-section=""
        className="smooth-28 relative isolate flex h-[350px] flex-col justify-end gap-6 overflow-hidden bg-night p-5 text-white lg:smooth-48 lg:h-[450px] lg:p-10"
      >
        <LiveWaves src="/privacy/waves-m.svg" cover className="inset-0 -z-10 lg:hidden" />
        <LiveWaves src="/privacy/waves.svg" cover className="inset-0 -z-10 max-lg:hidden" />
        <div className="flex flex-col gap-3">
          <h1 className="text-2xl/7 font-medium lg:text-5xl/[60px] lg:font-semibold">Privacy Policy</h1>
          <p className="text-base/6 text-night-muted lg:text-lg/6">Any question? Just write us a message</p>
        </div>
        <div className="flex gap-3 text-xs/4 lg:text-sm/5 lg:font-medium">
          <a href={external.docs} className="glass flex h-10 items-center rounded-full px-4 transition-colors hover:bg-white/15 lg:h-12 lg:px-6">
            Documentation
          </a>
          <a href={auth.signup} className="flex h-10 w-[120px] items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-line lg:h-12">
            Get started
          </a>
        </div>
      </section>
    </div>
  );
}
