import type { ReactNode } from "react";
import { PageHead } from "./page-head";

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
    <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
      <div className="max-w-[42rem]">
        <PageHead kicker={eyebrow} title={title} lead={lead} meta={meta} />
        <div className="border-t-2 border-ink pt-8">{children}</div>
      </div>
    </div>
  );
}
