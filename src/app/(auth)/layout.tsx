import Link from "next/link";
import { AuthPanel } from "@/components/auth/auth-panel";
import { Logo } from "@/components/site/logo";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2 lg:gap-3 lg:p-3">
      <AuthPanel />
      <div className="flex flex-col px-5 py-6 lg:px-12 lg:py-7">
        <header className="flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2 rounded-md text-sm/5 text-muted transition-colors duration-200 hover:text-ink">
            <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform duration-300 group-hover:-translate-x-0.5">
              <path d="M13 8H3M7 4 3 8l4 4" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Back to website
          </Link>
          {/* From lg up the logo is on the dark panel */}
          <Link href="/" aria-label="Payriff, home page" className="rounded-md lg:hidden">
            <Logo tone="color" />
          </Link>
        </header>
        <main className="mx-auto flex w-full max-w-[420px] grow flex-col justify-center py-10">{children}</main>
        <p className="text-center text-xs/4 text-muted">
          Protected by 3D Secure and PCI DSS standards.{" "}
          <Link href="/privacy" className="text-ink underline underline-offset-2 transition-colors hover:text-brand">
            Privacy policy
          </Link>
        </p>
      </div>
    </div>
  );
}
