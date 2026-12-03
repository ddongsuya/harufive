"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import type { PostSummary } from "@/lib/posts";
import { categoryName, categoryTone } from "@/lib/site";
import { postPath } from "@/lib/urls";
import { toneStyles } from "./tone";

const pad = (value: number) => String(value).padStart(2, "0");
const dotDate = (iso: string) => (iso ? iso.replace(/-/g, ".") : "");

const workflow = [
  { step: "01", title: "찾기", body: "하루를 잡아먹는 반복을 찾습니다" },
  { step: "02", title: "맡기기", body: "AI와 자동화에 알맞게 나눠 맡깁니다" },
  { step: "03", title: "남기기", body: "다시 쓸 수 있는 문서로 남깁니다" },
];

type Props = {
  latest: PostSummary | null;
  postCount: number;
  categoryCount: number;
};

/**
 * 히어로 오른쪽의 벤토 프리뷰.
 * 최신 글, 워크플로 카드, 통계 카드가 살짝 기울어 겹쳐 있고,
 * 데스크톱에서는 포인터를 따라 몇 px씩만 어긋나며 깊이를 만든다.
 */
export function HeroBento({ latest, postCount, categoryCount }: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 120, damping: 22, mass: 0.6 });
  const y = useSpring(my, { stiffness: 120, damping: 22, mass: 0.6 });
  const backX = useTransform(x, (value) => value * -0.45);
  const backY = useTransform(y, (value) => value * -0.35);

  const onMove = (event: React.PointerEvent) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(((event.clientX - rect.left) / rect.width - 0.5) * 18);
    my.set(((event.clientY - rect.top) / rect.height - 0.5) * 12);
  };

  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  const latestTone = latest
    ? toneStyles[categoryTone(latest.category)]
    : toneStyles.indigo;

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className="relative mx-auto w-full max-w-[540px] lg:mx-0"
    >
      <div className="grid grid-cols-5 gap-3 sm:gap-4">
        {latest ? (
          <motion.div
            style={{ x: backX, y: backY }}
            className="relative z-10 col-span-5 rotate-[-1.2deg] transition-transform duration-500 hover:rotate-0"
          >
            <Link
              href={postPath(latest.slug)}
              className="group block rounded-2xl border border-rule bg-surface p-5 shadow-[0_24px_60px_-30px_rgba(15,23,42,0.4)] transition-shadow duration-300 hover:shadow-[0_32px_70px_-32px_rgba(15,23,42,0.45)] sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full ${latestTone.soft} px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.04em] ${latestTone.text}`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${latestTone.solid}`}
                  />
                  {categoryName(latest.category)}
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] tabular-nums tracking-[0.04em] text-ink-mute">
                  새 글
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-emerald-500" />
                  {dotDate(latest.date)}
                </span>
              </div>

              <p className="mt-4 line-clamp-2 font-display text-[17px] font-bold leading-[1.45] tracking-[-0.02em] text-ink transition-colors group-hover:text-signal sm:text-[18px]">
                {latest.title}
              </p>
              <p className="mt-2 line-clamp-2 text-[12.5px] leading-[1.7] text-ink-soft">
                {latest.description}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-rule-soft pt-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.04em] text-ink-mute">
                  <Clock className="h-3 w-3" strokeWidth={1.8} />
                  <span className="tabular-nums">{latest.readingMinutes}분 읽기</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-signal">
                  읽기
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2.2}
                  />
                </span>
              </div>
            </Link>
          </motion.div>
        ) : null}

        <motion.div
          style={{ x, y }}
          className="col-span-3 -mt-1 rotate-[1.4deg] transition-transform duration-500 hover:rotate-0 sm:-mt-4"
        >
          <div className="h-full rounded-2xl border border-rule bg-surface p-4 shadow-[0_20px_44px_-30px_rgba(15,23,42,0.35)] sm:p-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-mute">
              워크플로
            </p>
            <p className="mt-1.5 text-[12.5px] font-semibold text-ink">
              반복을 줄이는 세 단계
            </p>
            <ol className="mt-3 space-y-2.5">
              {workflow.map((item) => (
                <li key={item.step} className="flex gap-2.5">
                  <span className="mt-[1px] font-mono text-[9.5px] tabular-nums tracking-[0.04em] text-signal">
                    {item.step}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11.5px] font-semibold text-ink">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-[10.5px] leading-[1.5] text-ink-mute">
                      {item.body}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </motion.div>

        <motion.div
          style={{ x: backX, y: backY }}
          className="col-span-2 -mt-1 rotate-[-2deg] transition-transform duration-500 hover:rotate-0 sm:-mt-4"
        >
          <div className="flex h-full flex-col justify-between rounded-2xl border border-rule bg-ink p-4 text-white shadow-[0_20px_44px_-26px_rgba(15,23,42,0.55)] sm:p-5">
            <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-white/55">
              발행 현황
            </p>
            <div>
              <p className="font-display text-[34px] font-bold leading-none tabular-nums tracking-[-0.04em]">
                {pad(postCount)}
              </p>
              <p className="mt-1.5 text-[10.5px] leading-[1.5] text-white/65">
                발행한 가이드
                <br />
                {categoryCount}개 주제
              </p>
            </div>
            <Link
              href="/posts/"
              className="mt-3 inline-flex items-center gap-1 text-[10.5px] font-semibold text-[#93c5fd] transition-colors hover:text-white"
            >
              전체 보기
              <ArrowRight className="h-3 w-3" strokeWidth={2.2} />
            </Link>
          </div>
        </motion.div>
      </div>

    </div>
  );
}
