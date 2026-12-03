import Link from "next/link";
import {
  ArrowUpRight,
  PenLine,
  Sparkles,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { PostSummary } from "@/lib/posts";
import { categories, categoryTone } from "@/lib/site";
import { categoryPath, postPath } from "@/lib/urls";
import { toneStyles } from "./tone";

const icons: Record<string, LucideIcon> = {
  "ai-basics": Sparkles,
  prompting: PenLine,
  automation: Zap,
  tools: Wrench,
};

const pad = (value: number) => String(value).padStart(2, "0");

/**
 * Tines 스타일 카테고리 보드.
 * 큰 둥근 판 하나를 1px 구분선으로 네 칸으로 나눈다.
 * 칸마다 아이콘 · 이름 · 글 수 · 한 줄 설명 · 최신 글이 같은 자리에 놓인다.
 */
export function CategoryBoard({ posts }: { posts: PostSummary[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-rule bg-rule shadow-[0_1px_2px_rgba(15,23,42,0.04),0_24px_60px_-40px_rgba(15,23,42,0.25)]">
      <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => {
          const Icon = icons[category.slug] ?? Sparkles;
          const tone = toneStyles[categoryTone(category.slug)];
          const inCategory = posts.filter(
            (post) => post.category === category.slug,
          );
          const latest = inCategory[0];

          return (
            <div
              key={category.slug}
              className="group flex min-h-[15.5rem] flex-col bg-surface p-5 transition-colors duration-300 hover:bg-sunk/50 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${tone.soft} ${tone.text}`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                </span>
                <span className="font-mono text-[10px] tabular-nums tracking-[0.04em] text-ink-mute">
                  {pad(inCategory.length)}편
                </span>
              </div>

              <h3 className="mt-4 font-display text-[1.05rem] font-bold tracking-[-0.02em] text-ink">
                <Link
                  href={categoryPath(category.slug)}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-signal"
                >
                  {category.name}
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-ink-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal"
                    strokeWidth={2}
                  />
                </Link>
              </h3>
              <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.65] text-ink-soft">
                {category.description}
              </p>

              {latest ? (
                <Link
                  href={postPath(latest.slug)}
                  className="mt-auto block border-t border-rule-soft pt-3"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-ink-mute">
                    최신 가이드
                  </span>
                  <span className="mt-1.5 line-clamp-2 block text-[12px] font-medium leading-[1.55] text-ink-soft transition-colors group-hover:text-ink">
                    {latest.title}
                  </span>
                </Link>
              ) : (
                <span className="mt-auto border-t border-rule-soft pt-3 text-[12px] text-ink-mute">
                  아직 발행한 글이 없습니다
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
