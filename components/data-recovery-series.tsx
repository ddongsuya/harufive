import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DATA_RECOVERY_SERIES } from "@/lib/data-recovery-series";
import { postPath } from "@/lib/posts";

/**
 * 데이터 복구 시리즈 목록. 엑셀·CSV·PDF가 깨졌을 때 원인을 가르고
 * 원본과 대조하는 순서를 다룬 글을 한자리에 모아 서로 걸어 준다.
 * 지금 읽는 글은 링크 대신 표시만 한다.
 */
export function DataRecoverySeries({ currentSlug }: { currentSlug: string }) {
  return (
    <section
      className="mt-14 rounded-2xl border border-rule bg-surface p-5 sm:p-6"
      aria-labelledby="data-recovery-series-title"
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
        데이터 복구 시리즈
      </p>
      <h2
        id="data-recovery-series-title"
        className="mt-2 font-display text-[clamp(1.15rem,2.2vw,1.4rem)] font-bold tracking-[-0.02em] text-ink"
      >
        엑셀·CSV·PDF가 깨졌을 때 확인하는 {`${DATA_RECOVERY_SERIES.length}편`}
      </h2>
      <p className="mt-2 text-[13px] leading-[1.7] text-ink-soft">
        화면에 뜨는 증상은 달라도 순서는 같습니다. 원인을 코드와 형식으로
        가르고, 도구로 원본을 되살린 다음, AI에게는 좁혀진 상태로 묻고 결과를
        원본과 대조합니다. 지금 겪는 증상부터 골라 읽어도 됩니다.
      </p>

      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {DATA_RECOVERY_SERIES.map((item) => {
          const isCurrent = item.slug === currentSlug;
          const body = (
            <>
              <span className="font-display text-[12.5px] font-bold leading-[1.45] text-ink">
                {item.label}
              </span>
              <span className="text-[11.5px] leading-[1.55] text-ink-soft">
                {item.symptom}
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
