import type { ReactNode } from "react";

type CalloutProps = {
  type?: "tip" | "note" | "warn";
  title?: string;
  children: ReactNode;
};

const styles = {
  tip: { label: "팁", color: "text-signal" },
  note: { label: "참고", color: "text-ink-mute" },
  warn: { label: "주의", color: "text-clay" },
} as const;

/** MDX 본문에서 쓰는 강조 상자: <Callout type="tip" title="...">내용</Callout> */
export function Callout({ type = "tip", title, children }: CalloutProps) {
  const style = styles[type];

  return (
    <div className="my-9 rounded-lg bg-sunk px-5 py-5 sm:px-7 sm:py-6">
      <p className="my-0 text-[0.9375rem] font-semibold leading-[1.6] text-ink">
        <span className={`mr-2.5 ${style.color}`}>{style.label}</span>
        {title}
      </p>
      <div className="mt-2 text-[0.9375rem] leading-[1.75] text-ink-soft [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
