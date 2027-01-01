"use client";

import Link from "next/link";
import { useMemo, useState, useRef } from "react";
import { flushSync } from "react-dom";
import { Search, X } from "lucide-react";
import type { PostSummary } from "@/lib/posts";
import { searchPosts } from "@/lib/search";
import { categoryName, type Category } from "@/lib/site";
import { dotDate, postPath } from "@/lib/urls";
import { Cover } from "./cover";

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

/** 글 목록: 정사각 표지 아래에 제목과 분류, 날짜를 놓는다. */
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

  const visible = useMemo(
    () =>
      searchPosts(
        category === "all"
          ? posts
          : posts.filter((post) => post.category === category),
        query,
      ),
    [posts, category, query],
  );

  const filtering = category !== "all" || query.trim() !== "";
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
        <div className="mb-8 flex flex-col-reverse gap-x-10 gap-y-3 md:flex-row md:items-center md:justify-between">
          <div
            role="group"
            aria-label="카테고리로 거르기"
            className="no-scrollbar -mx-4 flex gap-5 overflow-x-auto px-4 sm:mx-0 sm:gap-6 sm:px-0"
          >
            {/* 글이 있는 주제가 하나뿐이면 고를 게 없다. */}
            {(tabs.length > 2 ? tabs : []).map((item) => (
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
              <span className="sr-only">글 검색</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-mute"
                strokeWidth={1.8}
              />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="제목이나 태그로 찾기"
                className="h-11 w-full rounded-full bg-sunk pl-11 pr-11 text-[1rem] text-ink placeholder:text-ink-mute md:text-[0.9375rem]"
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
          className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3"
        >
          {visible.map((post, index) => (
            <li key={post.slug} hidden={index >= limit}>
              <Link href={postPath(post.slug)} className="group block">
                <Cover post={post} />
                <Heading className="mt-3 text-[1rem] font-semibold leading-[1.42] tracking-[-0.02em] transition-colors group-hover:text-signal sm:mt-4 sm:text-[1.25rem]">
                  {post.title}
                </Heading>
                <p className="meta mt-2">
                  {categoryName(post.category)} ·{" "}
                  <time dateTime={post.date}>{dotDate(post.date)}</time>
                </p>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className="py-16 text-center">
          <p className="text-[1.25rem] font-semibold">
            맞는 글이 없어요
          </p>
          <p className="mt-2 text-[0.9375rem] text-ink-soft">
            단어를 줄여서 다시 찾아보세요.
          </p>
          <button
            type="button"
            onClick={reset}
            className="pill mt-5 bg-sunk hover:bg-sunk-2"
          >
            전체 글 보기
          </button>
        </div>
      )}

      {foldedCount > 0 ? (
        <p className="mt-12 text-center">
          <button
            type="button"
            onClick={expand}
            className="pill bg-sunk hover:bg-sunk-2"
          >
            글 더 보기
          </button>
        </p>
      ) : null}
    </div>
  );
}
