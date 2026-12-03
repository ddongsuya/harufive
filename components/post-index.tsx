"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight, Clock, Search, X } from "lucide-react";
import type { PostSummary } from "@/lib/posts";
import { categoryName, categoryTone, type Category } from "@/lib/site";
import { postPath } from "@/lib/urls";
import { toneStyles } from "./tone";

type Props = {
  posts: PostSummary[];
  /** 필터 칩에 쓸 카테고리 목록. filters 가 false 면 쓰지 않는다. */
  categories?: Category[];
  /** 검색창과 카테고리 필터를 보일지 */
  filters?: boolean;
  /** 관련 글처럼 좁은 자리에 놓는 축소판 */
  compact?: boolean;
  /** 목록 아래 한 줄 안내 (데스크톱에서만) */
  hint?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");
const dotDate = (iso: string) => (iso ? iso.replace(/-/g, ".") : "");

const PREVIEW_WIDTH = 340;
const PREVIEW_HEIGHT = 252;

/**
 * 글 인덱스 — 검색창 + 카테고리 칩 + metic. 스타일의 행 목록.
 *
 * 행: 번호 · 날짜/카테고리 · 헤드라인 · 요지 · 원형 화살표.
 * 데스크톱에서 행에 마우스를 올리면 커서 옆에 요지와 태그를 담은
 * 미리보기 카드가 따라붙어, 클릭 전에 읽을지 판단할 수 있다.
 */
export function PostIndex({
  posts,
  categories = [],
  filters = false,
  compact = false,
  hint,
  className = "",
}: Props) {
  const reduce = useReducedMotion();
  const [category, setCategory] = useState<string>("all");
  const [query, setQuery] = useState("");
  const [hovered, setHovered] = useState<{
    post: PostSummary;
    number: number;
  } | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const numbered = useMemo(
    () => posts.map((post, index) => ({ post, number: index + 1 })),
    [posts],
  );

  const needle = query.trim().toLowerCase();

  /** 번호는 필터·검색과 상관없이 전체 목록에서의 자리를 가리킨다. */
  const visible = useMemo(() => {
    return numbered.filter((entry) => {
      const { post } = entry;
      if (category !== "all" && post.category !== category) return false;
      if (!needle) return true;
      const haystack = [
        post.title,
        post.description,
        post.tags.join(" "),
        categoryName(post.category),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [numbered, category, needle]);

  const reset = () => {
    setCategory("all");
    setQuery("");
  };

  const placePreview = (clientX: number, clientY: number) => {
    if (typeof window === "undefined") return;
    const edge = 16;
    let left = clientX + 34;
    if (left + PREVIEW_WIDTH > window.innerWidth - edge) {
      left = clientX - PREVIEW_WIDTH - 34;
    }
    left = Math.max(edge, left);

    let top = clientY + 22;
    top = Math.min(Math.max(top, 92), window.innerHeight - PREVIEW_HEIGHT - edge);

    x.set(left);
    y.set(top);
  };

  const onEnter = (
    entry: { post: PostSummary; number: number },
    event: React.PointerEvent,
  ) => {
    if (compact) return;
    if (event.pointerType !== "mouse") return;
    placePreview(event.clientX, event.clientY);
    setHovered(entry);
  };

  const onMove = (event: React.PointerEvent) => {
    if (compact) return;
    if (event.pointerType !== "mouse") return;
    if (!hovered) return;
    placePreview(event.clientX, event.clientY);
  };

  const rowPadding = compact
    ? "px-3 py-4 sm:px-4 sm:py-4"
    : "px-3 py-4 sm:px-5 sm:py-5 lg:px-6";

  return (
    <div className={className}>
      <div className="overflow-hidden rounded-2xl border border-rule bg-surface shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_44px_-36px_rgba(15,23,42,0.3)]">
        {filters ? (
          <div className="border-b border-rule bg-sunk/40 p-3 sm:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <label className="relative block w-full lg:max-w-[19rem]">
                <span className="sr-only">글 검색 (제목·요지·태그)</span>
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute"
                  strokeWidth={1.9}
                />
                <input
                  type="text"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="제목·요지·태그로 검색"
                  className="h-10 w-full rounded-full border border-rule bg-surface pl-10 pr-9 text-[13px] text-ink placeholder:text-ink-mute/80 focus:border-signal/50 focus:outline-none focus:ring-2 focus:ring-signal/15"
                  autoComplete="off"
                  spellCheck={false}
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="검색어 지우기"
                    className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-ink-mute transition-colors hover:bg-sunk hover:text-ink"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                ) : null}
              </label>

              {categories.length > 0 ? (
                <div
                  role="group"
                  aria-label="카테고리로 거르기"
                  className="flex flex-wrap gap-2 lg:justify-end"
                >
                  <button
                    type="button"
                    className="chip shrink-0"
                    data-active={category === "all"}
                    aria-pressed={category === "all"}
                    onClick={() => setCategory("all")}
                  >
                    <span
                      aria-hidden="true"
                      className="chip-dot h-1.5 w-1.5 rounded-full bg-ink"
                    />
                    전체
                  </button>
                  {categories.map((item) => {
                    const count = numbered.filter(
                      (entry) => entry.post.category === item.slug,
                    ).length;
                    if (count === 0) return null;
                    return (
                      <button
                        key={item.slug}
                        type="button"
                        className="chip shrink-0"
                        data-active={category === item.slug}
                        aria-pressed={category === item.slug}
                        onClick={() =>
                          setCategory(category === item.slug ? "all" : item.slug)
                        }
                      >
                        <span
                          aria-hidden="true"
                          className={`chip-dot h-1.5 w-1.5 rounded-full ${
                            toneStyles[categoryTone(item.slug)].solid
                          }`}
                        />
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-rule-soft pt-3">
              <p className="hidden font-mono text-[10px] tracking-[0.04em] text-ink-mute lg:block">
                {hint ?? "행에 마우스를 올리면 요지와 태그가 먼저 보입니다."}
              </p>
              <p
                aria-live="polite"
                className="ml-auto flex shrink-0 items-baseline gap-1 font-mono text-[10px] tracking-[0.04em] text-ink-mute"
              >
                <span className="text-[13px] font-medium tabular-nums text-ink">
                  {pad(visible.length)}
                </span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">{pad(numbered.length)}</span>
                <span className="ml-0.5">편</span>
                <span className="sr-only">검색 결과</span>
              </p>
            </div>
          </div>
        ) : null}

        {visible.length > 0 ? (
          <ol className="index-enter">
            {visible.map((entry) => {
              const { post, number } = entry;
              const tone = toneStyles[categoryTone(post.category)];

              return (
                <li
                  key={post.slug}
                  className="group/row relative border-b border-rule-soft transition-colors duration-200 last:border-b-0 hover:bg-sunk/50"
                  onPointerEnter={(event) => onEnter(entry, event)}
                  onPointerMove={onMove}
                  onPointerLeave={() => setHovered(null)}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[2px] origin-top scale-y-0 bg-signal transition-transform duration-300 group-hover/row:scale-y-100"
                  />

                  <Link
                    href={postPath(post.slug)}
                    aria-label={`${post.title} — ${categoryName(post.category)}, ${post.readingMinutes}분`}
                    className={`grid grid-cols-[2rem_minmax(0,1fr)_2.5rem] items-center gap-1 focus-visible:outline-offset-[-2px] sm:grid-cols-[3.25rem_minmax(0,1fr)_4.5rem] ${
                      compact ? "sm:grid-cols-[2.5rem_minmax(0,1fr)_2.75rem]" : ""
                    }`}
                  >
                    <span
                      className={`self-start pt-1 font-mono text-[10.5px] tabular-nums tracking-[0.04em] text-ink-mute transition-colors group-hover/row:text-signal ${
                        compact ? "pl-1" : "pl-1 sm:pl-2"
                      }`}
                    >
                      {pad(number)}
                    </span>

                    <div className={`min-w-0 ${rowPadding}`}>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] tracking-[0.04em] text-ink-mute">
                        <time dateTime={post.date} className="tabular-nums">
                          {dotDate(post.date)}
                        </time>
                        <span aria-hidden="true" className="text-ink-mute/50">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 rounded-full ${tone.solid}`}
                          />
                          {categoryName(post.category)}
                        </span>
                        <span className="ml-auto hidden items-center gap-1 sm:inline-flex">
                          <Clock
                            className="h-3 w-3"
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          <span className="tabular-nums">
                            {post.readingMinutes}분
                          </span>
                        </span>
                      </div>

                      <h3
                        className={`mt-2 font-display font-bold leading-[1.42] tracking-[-0.022em] text-ink transition-colors group-hover/row:text-signal ${
                          compact
                            ? "text-[0.95rem] sm:text-[1rem]"
                            : "text-[1.02rem] sm:text-[1.15rem] lg:text-[1.22rem]"
                        }`}
                      >
                        {post.title}
                      </h3>

                      <p
                        className={`mt-1.5 line-clamp-2 leading-[1.65] text-ink-soft ${
                          compact
                            ? "text-[12px]"
                            : "text-[12.5px] sm:line-clamp-1 sm:text-[13px]"
                        }`}
                      >
                        {post.description}
                      </p>
                    </div>

                    <span className="flex items-center justify-center">
                      <span
                        className={`inline-flex shrink-0 items-center justify-center rounded-full border border-rule bg-surface text-ink-soft transition-all duration-300 group-hover/row:border-signal group-hover/row:bg-signal group-hover/row:text-white ${
                          compact
                            ? "h-8 w-8"
                            : "h-8 w-8 sm:h-10 sm:w-10"
                        }`}
                      >
                        <ArrowUpRight
                          className={`transition-transform duration-300 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 ${
                            compact ? "h-3 w-3" : "h-3.5 w-3.5 sm:h-4 sm:w-4"
                          }`}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="px-6 py-16 text-center">
            <p className="font-display text-[1.05rem] font-bold text-ink">
              찾는 글이 없습니다
            </p>
            <p className="mt-2 text-[13px] text-ink-soft">
              다른 검색어를 넣거나 주제 필터를 풀어 보세요.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-ink/85"
            >
              전체 글 보기
            </button>
          </div>
        )}

        {hint && !filters ? (
          <p className="hidden border-t border-rule-soft px-4 py-2.5 font-mono text-[10px] tracking-[0.04em] text-ink-mute lg:block">
            {hint}
          </p>
        ) : null}
      </div>

      <AnimatePresence>
        {hovered ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-40 hidden w-[21.25rem] lg:block"
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{
              duration: reduce ? 0 : 0.18,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="rounded-xl border border-rule bg-surface p-4 shadow-[0_28px_70px_-28px_rgba(15,23,42,0.45)]">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-ink-mute">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      toneStyles[categoryTone(hovered.post.category)].solid
                    }`}
                  />
                  {categoryName(hovered.post.category)}
                </span>
                <span className="tabular-nums">
                  {pad(hovered.number)} / {pad(numbered.length)}
                </span>
              </div>

              <p className="mt-2.5 font-display text-[14.5px] font-bold leading-[1.45] tracking-[-0.02em] text-ink">
                {hovered.post.title}
              </p>
              <p className="mt-2 line-clamp-4 text-[12px] leading-[1.7] text-ink-soft">
                {hovered.post.description}
              </p>

              <div className="mt-3 flex flex-wrap gap-1">
                {hovered.post.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sunk px-2 py-0.5 font-mono text-[9.5px] tracking-[0.02em] text-ink-soft"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-rule-soft pt-2 font-mono text-[9.5px] tracking-[0.03em] text-ink-mute">
                <span className="tabular-nums">{dotDate(hovered.post.date)}</span>
                <span className="tabular-nums">
                  {hovered.post.readingMinutes}분 읽기
                </span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
