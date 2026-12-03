import type { ReactNode } from "react";

type DocProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  meta?: ReactNode;
  children: ReactNode;
};

/** 소개나 문의, 약관처럼 읽는 문서 페이지의 공통 틀. */
export function DocPage({ eyebrow, title, lead, meta, children }: DocProps) {
  return (
    <div className="mx-auto w-full max-w-[1180px] px-5 pb-16 sm:px-8">
      <div className="max-w-[46rem] pt-12 sm:pt-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft shadow-sm">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
          {eyebrow}
        </p>
        <h1 className="mt-5 font-display text-[clamp(1.85rem,3.6vw,2.7rem)] font-bold leading-[1.24] tracking-[-0.035em] text-ink">
          {title}
        </h1>
        {lead ? (
          <p className="mt-4 max-w-[38rem] text-[14px] leading-[1.9] text-ink-soft">
            {lead}
          </p>
        ) : null}
        {meta ? (
          <div className="mt-4 font-mono text-[10.5px] tracking-[0.03em] text-ink-mute">
            {meta}
          </div>
        ) : null}

        <div className="mt-10 border-t border-rule pt-8">{children}</div>
      </div>
    </div>
  );
}
