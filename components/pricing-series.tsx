import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PRICING_SERIES } from "@/lib/pricing-series";
import { postPath } from "@/lib/posts";

/**
 * 요금 비교 시리즈 목록. 같은 질문을 도구별로 확인한 글을 한자리에 모아
 * 서로 걸어 준다. 지금 읽는 글은 링크 대신 표시만 한다.
 */
export function PricingSeries({ currentSlug }: { currentSlug: string }) {
  return (
    <section
      className="mt-14 rounded-2xl border border-rule bg-surface p-5 sm:p-6"
      aria-labelledby="pricing-series-title"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
        요금 비교 시리즈
      </p>
      <h2
        id="pricing-series-title"
        className="mt-2 font-display text-[clamp(1.15rem,2.2vw,1.4rem)] font-bold tracking-[-0.02em] text-ink"
      >
        AI 도구 {`${PRICING_SERIES.length}개의 무료 범위와 유료 전환 기준`}
      </h2>
      <p className="mt-2 text-[13px] leading-[1.7] text-ink-soft">
        같은 방식으로 확인한 글을 도구별로 모았습니다. 결제할 도구만 골라
        읽어도 되고, 무료로 어디까지 되는지는 아래 한 줄에 적었습니다.
      </p>

      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {PRICING_SERIES.map((item) => {
          const isCurrent = item.slug === currentSlug;
          const body = (
            <>
              <span className="font-display text-[12.5px] font-bold leading-[1.45] text-ink">
                {item.label}
              </span>
              <span className="text-[11.5px] leading-[1.55] text-ink-soft">
                {item.freeLimit}
              </span>
              {isCurrent ? (
                <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-signal">
                  지금 읽는 글
                </span>
              ) : (
                <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-mute transition-colors group-hover:text-signal">
                  읽기
                  <ArrowRight
                    className="h-2.5 w-2.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={2.4}
                    aria-hidden="true"
                  />
                </span>
              )}
            </>
          );

          return (
            <li key={item.slug}>
              {isCurrent ? (
                <div className="flex h-full flex-col gap-1 rounded-xl border border-signal/30 bg-signal-soft px-3.5 py-3">
                  {body}
                </div>
              ) : (
                <Link
                  href={postPath(item.slug)}
                  className="group flex h-full flex-col gap-1 rounded-xl border border-rule bg-canvas px-3.5 py-3 transition-colors hover:border-signal/40"
                >
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
