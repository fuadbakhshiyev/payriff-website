export function Logo({ tone = "white" }: { tone?: "white" | "color" }) {
  const color = tone === "color";
  return (
    <span role="img" aria-label="Payriff" className="relative block h-4 w-[71px] lg:h-6 lg:w-[106px]">
      <span
        className={`absolute inset-[.72%_73.73%_0_0] transition-colors duration-300 [mask:url(/shared/logo-mark.svg)_center/100%_100%] ${color ? "bg-brand" : "bg-white"}`}
      />
      <span
        className={`absolute inset-[0_0_18.03%_35.95%] transition-colors duration-300 [mask:url(/shared/logo-text.svg)_center/100%_100%] ${color ? "bg-brand-deep" : "bg-white"}`}
      />
    </span>
  );
}
