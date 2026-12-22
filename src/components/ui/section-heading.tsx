export function SectionLabel({ children }: { children: string }) {
  return (
    <p data-reveal="" className="flex items-center gap-2 text-xs/4 font-medium lg:gap-[9px] lg:text-base/6">
      <span aria-hidden className="relative size-4 shrink-0 rounded-full bg-brand-icon lg:size-[18px]">
        <span className="absolute top-1/2 left-1/2 h-2 w-0.5 -translate-1/2 bg-white" />
        <span className="absolute top-1/2 left-1/2 h-0.5 w-2 -translate-1/2 bg-white" />
      </span>
      {children}
    </p>
  );
}

export function SectionTitle({
  lead,
  rest,
  dark = false,
  className = "",
}: {
  lead: string;
  rest: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <h2
      data-reveal=""
      className={`max-w-[972px] text-lg/6 lg:text-[32px]/10 ${dark ? "text-white lg:tracking-[-0.03em]" : ""} ${className}`}
    >
      {lead} <span className={dark ? "text-night-muted" : "text-muted"}>{rest}</span>
    </h2>
  );
}
