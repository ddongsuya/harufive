import type { ReactNode } from "react";
import { Info, Lightbulb, TriangleAlert } from "lucide-react";

type CalloutProps = {
  type?: "tip" | "note" | "warn";
  title?: string;
  children: ReactNode;
};

const styles = {
  tip: {
    icon: "text-jade",
    box: "bg-jade/10",
    label: "요령",
    Icon: Lightbulb,
  },
  note: {
    icon: "text-indigo",
    box: "bg-indigo/10",
    label: "참고",
    Icon: Info,
  },
  warn: {
    icon: "text-clay",
    box: "bg-clay/10",
    label: "주의",
    Icon: TriangleAlert,
  },
} as const;

/** MDX 본문에서 쓰는 강조 상자: <Callout type="tip" title="...">내용</Callout> */
export function Callout({ type = "tip", title, children }: CalloutProps) {
  const style = styles[type];
  const Icon = style.Icon;

  return (
    <div className="my-7 flex gap-3.5 rounded-2xl border border-rule bg-surface p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-5">
      <span
        aria-hidden="true"
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${style.box} ${style.icon}`}
      >
        <Icon className="h-4 w-4" strokeWidth={2} />
      </span>
      <div className="min-w-0">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span
            className={`font-mono text-[9.5px] uppercase tracking-[0.1em] ${style.icon}`}
          >
            {style.label}
          </span>
          {title ? (
            <span className="text-[13px] font-semibold text-ink">{title}</span>
          ) : null}
        </p>
        <div className="mt-1.5 text-[0.925rem] leading-[1.85] text-ink-soft [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
          {children}
        </div>
      </div>
    </div>
  );
}
