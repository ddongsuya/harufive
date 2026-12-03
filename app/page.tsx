import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { CategoryBoard } from "@/components/category-board";
import { HeroBento } from "@/components/hero-bento";
import { PostIndex } from "@/components/post-index";
import { categories, site } from "@/lib/site";
import { getAllPosts, toSummary } from "@/lib/posts";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const pad = (value: number) => String(value).padStart(2, "0");
const dotDate = (iso: string) => (iso ? iso.replace(/-/g, ".") : "");

export default function HomePage() {
  const posts = getAllPosts();
  const summaries = posts.map(toSummary);
  const latest = summaries[0] ?? null;
  const latestDate = latest?.date ?? "";

  return (
    <>
      {/* ── 히어로 ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-rule bg-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_70%_at_78%_-10%,#e8f0ff_0%,rgba(255,255,255,0)_62%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/30 to-transparent"
        />

        <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-12 px-5 pb-14 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-[1.02fr_1fr] lg:gap-14 lg:pb-20">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-3 py-1.5 font-mono text-[10.5px] tracking-[0.05em] text-ink-soft shadow-sm">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-signal"
              />
              AI 툴 · 업무 자동화 · 생산성
            </p>

            <h1 className="mt-6 font-display text-[clamp(2.3rem,5vw,3.9rem)] font-bold leading-[1.14] tracking-[-0.045em] text-ink">
              반복은 AI에게,
              <br />
              판단은 나에게.
            </h1>

            <p className="mt-6 max-w-[31rem] text-[14.5px] leading-[1.85] text-ink-soft sm:text-[15px]">
              ChatGPT·Claude부터 노코드 자동화까지, 실무에서 바로 쓰는 순서로
              정리한 가이드입니다. 거창한 시스템 대신 오늘 줄일 수 있는 10분부터
              바꿉니다.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#guides"
                className="group inline-flex items-center gap-2 rounded-full bg-signal px-5 py-3 text-[13px] font-semibold text-white shadow-[0_10px_30px_-12px_rgba(37,99,235,0.65)] transition-all duration-300 hover:bg-blue-700 hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.7)]"
              >
                가이드 둘러보기
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                />
              </Link>
              <Link
                href="/about/"
                className="group inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-5 py-3 text-[13px] font-semibold text-ink transition-colors hover:border-ink/25 hover:bg-sunk"
              >
                블로그 소개
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-ink-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                  strokeWidth={2}
                />
              </Link>
            </div>

            <dl className="mt-10 flex flex-wrap items-stretch gap-x-8 gap-y-4 border-t border-rule pt-5">
              <div>
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-mute">
                  가이드
                </dt>
                <dd className="mt-1 font-display text-[1.35rem] font-bold leading-none tabular-nums tracking-[-0.03em] text-ink">
                  {pad(summaries.length)}
                  <span className="ml-0.5 font-sans text-[11px] font-medium text-ink-mute">
                    편
                  </span>
                </dd>
              </div>
              <div className="border-l border-rule pl-8">
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-mute">
                  주제
                </dt>
                <dd className="mt-1 font-display text-[1.35rem] font-bold leading-none tabular-nums tracking-[-0.03em] text-ink">
                  {pad(categories.length)}
                  <span className="ml-0.5 font-sans text-[11px] font-medium text-ink-mute">
                    개
                  </span>
                </dd>
              </div>
              <div className="border-l border-rule pl-8">
                <dt className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-mute">
                  최근 업데이트
                </dt>
                <dd className="mt-1 font-mono text-[12px] leading-none tabular-nums tracking-[0.03em] text-ink-soft">
                  {dotDate(latestDate) || "—"}
                </dd>
              </div>
            </dl>
          </div>

          <HeroBento
            latest={latest}
            postCount={summaries.length}
            categoryCount={categories.length}
          />
        </div>
      </section>

      {/* ── 카테고리 보드 ─────────────────────────────────────── */}
      <section
        className="mx-auto w-full max-w-[1180px] px-5 pt-16 sm:px-8 sm:pt-20"
        aria-labelledby="topics-heading"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 pb-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
              주제
            </p>
            <h2
              id="topics-heading"
              className="mt-2 font-display text-[clamp(1.5rem,2.8vw,2.05rem)] font-bold tracking-[-0.03em] text-ink"
            >
              네 개의 주제, 한 줄기 흐름
            </h2>
            <p className="mt-2 max-w-[34rem] text-[13px] leading-[1.75] text-ink-soft">
              기초를 잡고, 지시문을 다듬고, 반복을 자동화하고, 도구를 고릅니다.
              필요한 칸부터 읽어도 됩니다.
            </p>
          </div>
          <Link
            href="/posts/"
            className="group inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-4 py-2 text-[12px] font-semibold text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
          >
            전체 가이드
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </Link>
        </div>

        <CategoryBoard posts={summaries} />
      </section>

      {/* ── 글 인덱스 ────────────────────────────────────────── */}
      <section
        className="mx-auto w-full max-w-[1180px] px-5 pt-16 sm:px-8 sm:pt-20"
        aria-labelledby="guides-heading"
        id="guides"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 pb-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
              가이드
            </p>
            <h2
              id="guides-heading"
              className="mt-2 font-display text-[clamp(1.5rem,2.8vw,2.05rem)] font-bold tracking-[-0.03em] text-ink"
            >
              지금 읽을 수 있는 글
            </h2>
            <p className="mt-2 max-w-[34rem] text-[13px] leading-[1.75] text-ink-soft">
              검색하거나 주제를 고르면 바로 좁혀집니다. 최신 글이 위에 있습니다.
            </p>
          </div>
          <Link
            href="/posts/"
            className="group inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-4 py-2 text-[12px] font-semibold text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
          >
            목록 페이지
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
            />
          </Link>
        </div>

        <PostIndex
          posts={summaries}
          categories={categories}
          filters
          hint="행에 마우스를 올리면 요지와 태그가 먼저 보입니다."
        />
      </section>

      {/* ── 문의 ────────────────────────────────────────────── */}
      <section className="mx-auto w-full max-w-[1180px] px-5 pt-16 sm:px-8 sm:pt-20">
        <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-ink px-6 py-10 text-white shadow-[0_30px_80px_-50px_rgba(15,23,42,0.8)] sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_120%_at_85%_0%,rgba(37,99,235,0.45)_0%,rgba(15,23,42,0)_65%)]"
          />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#93c5fd]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]"
                />
                문의
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.4rem,2.8vw,1.95rem)] font-bold leading-[1.35] tracking-[-0.03em]">
                다뤄 주길 바라는 주제가 있나요
              </h2>
              <p className="mt-3 max-w-[35rem] text-[13.5px] leading-[1.85] text-white/70">
                지금 막혀 있는 업무 자동화 상황을 한두 문장으로 알려 주시면 실제
                사례로 정리해 글을 씁니다. 도구 가격이나 기능이 바뀐 부분을
                발견하셔도 알려 주세요.
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <a
                href={`mailto:${site.contactEmail}`}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[13px] font-semibold text-ink transition-colors hover:bg-[#e8f0ff]"
              >
                <Mail className="h-4 w-4 text-signal" strokeWidth={2} />
                메일 보내기
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2}
                />
              </a>
              <p className="font-mono text-[10.5px] tracking-[0.03em] text-white/55">
                {site.contactEmail}
              </p>
              <Link
                href="/contact/"
                className="text-[11.5px] font-medium text-white/70 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
              >
                문의 안내 보기
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
