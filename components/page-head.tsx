import type { ReactNode } from "react";

type Props = {
  title: string;
  /** 제목 위의 짧은 분류 이름 */
  kicker?: string;
  lead?: ReactNode;
  /** 편수나 시행일 같은 곁정보 */
  meta?: ReactNode;
};

/** 목록과 문서 페이지가 함께 쓰는 머리. */
export function PageHead({ title, kicker, lead, meta }: Props) {
  return (
    <header className="pb-10 pt-12 sm:pb-12 sm:pt-20">
      {kicker ? <p className="meta mb-3">{kicker}</p> : null}
      <h1 className="font-display text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.28] tracking-[-0.03em]">
        {title}
      </h1>
      {lead ? (
        <p className="mt-5 max-w-[38rem] text-[1rem] leading-[1.8] text-ink-soft sm:text-[1.0625rem]">
          {lead}
        </p>
      ) : null}
      {meta ? <div className="meta mt-5">{meta}</div> : null}
    </header>
  );
}
