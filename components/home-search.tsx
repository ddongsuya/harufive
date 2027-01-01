"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { PostSummary } from "@/lib/posts";
import { searchPosts } from "@/lib/search";
import { postPath } from "@/lib/urls";

const EXAMPLES = ["#REF!", "한글 깨짐", "USB 포맷", "인쇄", "회의록"];
const INITIAL_RESULTS = 6;

/** 메인 첫 화면의 검색창. 입력하는 동안 맞는 글을 바로 아래에 보여 준다. */
export function HomeSearch({ posts }: { posts: PostSummary[] }) {
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const results = useRef<HTMLUListElement>(null);
  const searching = query.trim() !== "";
  const hits = searching ? searchPosts(posts, query) : [];
  const shown = showAll ? hits : hits.slice(0, INITIAL_RESULTS);

  const search = (next: string) => {
    setQuery(next);
    setShowAll(false);
  };

  // 단추가 사라지므로 새로 나온 첫 글로 초점을 옮긴다.
  const expand = () => {
    flushSync(() => setShowAll(true));
    results.current?.children[INITIAL_RESULTS]?.querySelector("a")?.focus();
  };

  return (
    <div className="mt-8">
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          results.current?.querySelector("a")?.focus();
        }}
        className="flex items-center rounded-full border border-[#8b8e96] bg-surface p-1.5 pl-6 focus-within:border-signal focus-within:outline-2 focus-within:outline-signal"
      >
        <label htmlFor="home-search" className="sr-only">
          글 검색
        </label>
        <input
          id="home-search"
          type="text"
          value={query}
          onChange={(event) => search(event.target.value)}
          placeholder="#VALUE!, 한글 깨짐, 인쇄 안 됨"
          autoComplete="off"
          spellCheck={false}
          className="h-11 min-w-0 flex-1 bg-transparent text-[1rem] outline-none placeholder:text-ink-mute sm:text-[1.0625rem]"
        />
        <button type="submit" className="pill bg-ink text-surface hover:bg-ink-soft">
          찾기
        </button>
      </form>

      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {EXAMPLES.map((example) => (
          <button
            key={example}
            type="button"
            onClick={() => search(example)}
            className="pill bg-sunk hover:bg-sunk-2"
          >
            {example}
          </button>
        ))}
      </div>

      <p
        aria-live="polite"
        className={
          searching && hits.length === 0 ? "mt-6 text-ink-soft" : "sr-only"
        }
      >
        {!searching
          ? ""
          : hits.length > 0
            ? `글 ${hits.length}편을 찾았어요.`
            : "맞는 글이 없어요. 단어를 줄여서 다시 찾아보세요."}
      </p>
      {hits.length > 0 ? (
        <ul ref={results} className="mt-6 text-left divide-y divide-rule">
          {shown.map((post) => (
            <li key={post.slug}>
              <Link
                href={postPath(post.slug)}
                className="block py-3.5 font-medium leading-[1.5] transition-colors hover:text-signal"
              >
                {post.title}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      {shown.length < hits.length ? (
        <button
          type="button"
          onClick={expand}
          className="pill mt-4 bg-sunk hover:bg-sunk-2"
        >
          {hits.length - shown.length}편 더 보기
        </button>
      ) : null}
    </div>
  );
}
