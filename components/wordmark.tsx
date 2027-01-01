import { site } from "@/lib/site";

const bars = ["h-[5px]", "h-[8px]", "h-[11px]", "h-[14px]", "h-[17px]"];

/** 다섯 기둥과 명조 제호. 마지막 기둥만 강조색이다. */
export function Wordmark() {
  return (
    <span className="inline-flex min-h-11 items-center gap-2.5">
      <span aria-hidden="true" className="flex items-end gap-[2px]">
        {bars.map((height, index) => (
          <span
            key={height}
            className={`w-[2.5px] ${height} ${index === 4 ? "bg-signal" : "bg-ink"}`}
          />
        ))}
      </span>
      <span className="whitespace-nowrap font-display text-[1.375rem] font-semibold leading-none tracking-[-0.03em]">
        {site.name}
      </span>
    </span>
  );
}
