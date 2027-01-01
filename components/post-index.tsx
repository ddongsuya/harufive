"use client";

import Link from "next/link";
import { useMemo, useState, useRef } from "react";
import { flushSync } from "react-dom";
import { Search, X } from "lucide-react";
import type { PostSummary } from "@/lib/posts";
import { categoryName, type Category } from "@/lib/site";
import { dotDate, postPath } from "@/lib/urls";

type Props = {
  posts: PostSummary[];
  /** 필터 탭에 쓸 카테고리 목록. filters 가 false 면 쓰지 않는다. */
  categories?: Category[];
  /** 검색창과 카테고리 필터를 보일지 */
  filters?: boolean;
  /** 처음에 보일 글 수. 나머지는 링크를 남긴 채 접어 둔다. */
  initialCount?: number;
  /** 글 제목의 단계. 바로 위 제목이 h1이면 h2로 준다. */
  heading?: "h2" | "h3";
};

/** 글 목록: 날짜, 분류와 제목, 요지, 분량을 한 행에 놓고 얇은 선으로 나눈다. */
export function PostIndex({
  posts,
  categories = [],
  filters = false,
  initialCount,
  heading: Heading = "h3",
}: Props) {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const list = useRef<HTMLOListElement>(null);

  const needle = query.trim().toLowerCase();

  const visible = useMemo(
    () =>
      posts.filter((post) => {
        if (category !== "all" && post.category !== category) return false;
        if (!needle) return true;
        return [
          post.title,
          post.description,
          post.tags.join(" "),
          categoryName(post.category),
        ]
          .join(" ")
          .toLowerCase()
          .includes(needle);
      }),
    [posts, category, needle],
  );

  const filtering = category !== "all" || needle !== "";
  const limit =
    initialCount && !expanded && !filtering ? initialCount : visible.length;
  const foldedCount = visible.length - limit;

  // 단추가 사라지므로 새로 나온 첫 글로 초점을 옮긴다.
  const expand = () => {
    flushSync(() => setExpanded(true));
    list.current?.children[limit]?.querySelector("a")?.focus();
  };

  const reset = () => {
    setCategory("all");
    setQuery("");
  };

  const tabs = [
    { slug: "all", name: "전체" },
    ...categories.filter((item) =>
      posts.some((post) => post.category === item.slug),
    ),
  ];

  return (
    <div>
      {filters ? (
        <div className="flex flex-col-reverse gap-x-10 gap-y-3 md:flex-row md:items-end md:justify-between">
          <div
            role="group"
            aria-label="카테고리로 거르기"
            className="no-scrollbar -mx-5 flex gap-5 overflow-x-auto px-5 sm:mx-0 sm:gap-6 sm:px-0"
          >
            {tabs.map((item) => (
              <button
                key={item.slug}
                type="button"
                className="tab shrink-0 focus-visible:outline-offset-[-2px]"
                aria-pressed={category === item.slug}
                onClick={() => setCategory(item.slug)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <label className="relative block w-full md:w-64">
              <span className="sr-only">글 검색 (제목, 요지, 태그)</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute"
                strokeWidth={1.8}
              />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="제목, 요지, 태그로 검색"
                className="h-11 w-full rounded-none border-b border-ink-mute bg-transparent pl-6 pr-11 text-[1rem] text-ink placeholder:text-ink-mute focus:border-signal md:text-[0.9375rem]"
                autoComplete="off"
                spellCheck={false}
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="검색어 지우기"
                  className="absolute right-0 top-0 inline-flex h-11 w-11 items-center justify-center text-ink-mute hover:text-ink"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              ) : null}
            </label>
            <p aria-live="polite" className="meta shrink-0">
              <span className="sr-only">검색 결과 </span>
              {visible.length}편
            </p>
          </div>
        </div>
      ) : null}

      {visible.length > 0 ? (
        <ol
          ref={list}
          className={`divide-y divide-rule border-t border-rule ${foldedCount > 0 ? "" : "border-b"}`}
        >
          {visible.map((post, index) => (
            <li key={post.slug} hidden={index >= limit}>
              <Link
                href={postPath(post.slug)}
                className="group grid gap-x-8 py-6 focus-visible:outline-offset-[-2px] md:grid-cols-[6.5rem_minmax(0,1fr)_3rem] md:py-7"
              >
                <div className="meta md:pt-1">
                  <time dateTime={post.date}>{dotDate(post.date)}</time>
                  <span className="ml-2.5 md:ml-0 md:block">
                    {categoryName(post.category)}
                  </span>
                </div>
                <div className="mt-2 min-w-0 md:mt-0">
                  <Heading className="font-display text-[1.1875rem] font-semibold leading-[1.5] tracking-[-0.02em] decoration-1 underline-offset-4 group-hover:underline sm:text-[1.3125rem]">
                    {post.title}
                  </Heading>
                  <p className="mt-2 line-clamp-2 max-w-[44rem] text-[0.9375rem] leading-[1.7] text-ink-soft">
                    {post.description}
                  </p>
                </div>
                <span className="meta hidden text-right md:block md:pt-1">
                  {post.readingMinutes}분
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="border-y border-rule py-16">
          <p className="font-display text-[1.25rem] font-semibold">
            찾는 글이 없습니다
          </p>
          <p className="mt-2 text-[0.9375rem] text-ink-soft">
            다른 검색어를 넣거나 주제 필터를 풀어 보세요.
          </p>
          <button
            type="button"
            onClick={reset}
            className="text-link mt-3 min-h-11 text-[0.9375rem] font-semibold"
          >
            전체 글 보기
          </button>
        </div>
      )}

      {foldedCount > 0 ? (
        <button
          type="button"
          onClick={expand}
          className="min-h-14 w-full border-b border-rule text-[0.9375rem] font-semibold transition-colors hover:text-signal"
        >
          나머지 {foldedCount}편 펼치기
        </button>
      ) : null}
    </div>
  );
}
