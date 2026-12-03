import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
      <div className="max-w-[44rem] pt-20 pb-16">
        <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-soft shadow-sm">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
          404 — Not Found
        </p>
        <h1 className="mt-4 font-display text-[clamp(1.7rem,3.4vw,2.5rem)] font-semibold leading-[1.3] tracking-[-0.03em] text-ink">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-3.5 max-w-md text-[13.5px] leading-[1.85] text-ink-soft">
          주소가 바뀌었거나 삭제된 글일 수 있습니다. 아래에서 다시 찾아보세요.
        </p>

        <div className="mt-9 flex flex-wrap gap-2">
          <Link
            href="/"
            className="rounded-full bg-ink px-5 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-ink/85"
          >
            홈으로
          </Link>
          <Link
            href="/posts/"
            className="inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-5 py-2.5 text-[12.5px] font-semibold text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
          >
            글 전체 보기
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    </div>
  );
}
