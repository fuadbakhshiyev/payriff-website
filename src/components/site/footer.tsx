import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Layer } from "@/components/ui/asset";
import { external, footerColumns } from "@/lib/site";

const socials = [
  { label: "Instagram", href: external.instagram, icon: "instagram" },
  { label: "LinkedIn", href: external.linkedin, icon: "linkedin" },
  { label: "Facebook", href: external.facebook, icon: "facebook" },
];

export function Footer() {
  return (
    <footer data-dark-section="" className="px-1 pb-1 lg:px-1.5 lg:pb-1.5">
      <div data-reveal="" className="smooth-32 bg-night px-6 py-8 text-white lg:p-20">
        <div className="mx-auto flex max-w-[1268px] flex-col gap-8 lg:gap-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-16">
            <div className="reveal-step flex grow flex-col gap-6 lg:gap-8">
              <Link href="/" aria-label="Payriff home" className="flex items-center gap-[11px] lg:gap-[15px]">
                <Image src="/shared/footer-mark.svg" alt="" width={37.23} height={31.773} className="h-6 w-7 lg:h-[31.773px] lg:w-[37.23px]" />
                <Image src="/shared/footer-text.svg" alt="" width={90.78} height={26.232} className="h-5 w-[69px] lg:h-[26.232px] lg:w-[90.78px]" />
              </Link>
              <address className="flex flex-col gap-3 text-sm/4 not-italic lg:gap-2 lg:text-base/6">
                <a href="tel:+994557525566" className="flex items-center gap-2 hover:underline">
                  <Image src="/shared/phone.svg" alt="" width={20} height={20} />
                  +99455 752 55 66
                </a>
                <a href="mailto:info@payriff.com" className="flex items-center gap-2 hover:underline">
                  <Image src="/shared/mail.svg" alt="" width={20} height={20} />
                  info@payriff.com
                </a>
              </address>
              <ul className="flex gap-2">
                {socials.map(({ label, href, icon }) => (
                  <li key={icon}>
                    <a href={href} aria-label={label} className="relative block after:absolute after:-inset-1">
                      <Image src={`/shared/${icon}.svg`} alt="" width={20} height={20} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <nav aria-label="Footer" className="flex flex-col gap-6 lg:grid lg:w-[904px] lg:max-w-[72%] lg:grid-cols-4">
              {footerColumns.map(({ title, links }, i) => (
                <div key={title} className="reveal-step" style={{ "--step": i + 1 } as CSSProperties}>
                  <h2 className="text-base/6 text-night-muted lg:text-lg/6">{title}</h2>
                  <ul className="mt-2 flex flex-col gap-1 text-sm/5 lg:mt-3 lg:gap-2 lg:text-base/6">
                    {links.map(({ label, href }) => (
                      <li key={label}>
                        <Link href={href} prefetch={false} className="hover:underline">
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <hr className="border-night-line" />

          <div className="reveal-step flex flex-col gap-4 lg:gap-6" style={{ "--step": 5 } as CSSProperties}>
            <p className="text-sm/4 lg:text-lg/6">Use Payriff for fast, secure and profitable payments.</p>
            <ul className="flex flex-wrap gap-2 lg:gap-6">
              <li>
                <a href={external.appStore}>
                  <Image src="/shared/app-store-dark.svg" alt="Download on the App Store" width={176} height={52} className="h-10 w-[135px] lg:h-[52px] lg:w-[176px]" />
                </a>
              </li>
              <li>
                <a href={external.googlePlay}>
                  <Image src="/shared/google-play-dark.svg" alt="Get it on Google Play" width={176} height={52} className="h-10 w-[136px] lg:h-[52px] lg:w-[176px]" />
                </a>
              </li>
              <li>
                <a
                  href={external.productHunt}
                  aria-label="Payriff is featured on Product Hunt"
                  className="relative block h-10 w-[181px] rounded-lg bg-night-surface lg:h-[52px] lg:w-[236px] lg:rounded-xl"
                >
                  <Layer src="/shared/ph-logo.svg" className="inset-[21.3%_83.27%_21.3%_4.08%]" />
                  <span className="absolute inset-[18.52%_22.45%_18.52%_22.86%]">
                    <Layer src="/shared/ph-featured.svg" className="inset-[3.89%_52.39%_75.94%_.51%]" />
                    <Layer src="/shared/ph-text.svg" className="inset-[40.84%_2.32%_13.56%_0]" />
                  </span>
                  <Layer src="/shared/ph-count.svg" className="inset-[23.15%_4.08%_23.15%_83.67%]" />
                </a>
              </li>
            </ul>
          </div>

          <hr className="border-night-line" />

          <div
            className="reveal-step flex flex-col-reverse gap-6 text-xs/4 lg:flex-row lg:items-center lg:justify-between lg:text-sm/5"
            style={{ "--step": 6 } as CSSProperties}
          >
            <p>© 2026 Payriff · All Rights Reserved | VÖEN: 1505351641</p>
            <div className="flex items-center justify-between gap-3">
              <p className="max-lg:max-w-[184px]">Licensed by the Central Bank of the Republic of Azerbaijan</p>
              <span aria-hidden className="h-6 w-px shrink-0 bg-night-line" />
              <Image src="/shared/pci.svg" alt="PCI Security Standards Council" width={120} height={36} className="h-6 w-20 shrink-0 lg:h-9 lg:w-[120px]" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
