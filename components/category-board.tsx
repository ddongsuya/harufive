import Link from "next/link";
import type { PostSummary } from "@/lib/posts";
import { categories } from "@/lib/site";
import { categoryPath, postPath } from "@/lib/urls";

/** 주제별 차례. 한 줄에 주제 이름, 설명, 가장 새 글을 놓는다. */
export function CategoryBoard({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="divide-y divide-rule border-y border-rule">
      {categories.map((category) => {
        const inCategory = posts.filter((post) => post.category === category.slug);
        const latest = inCategory[0];

        return (
          <li
            key={category.slug}
            className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] md:py-7"
          >
            <h3 className="font-display text-[1.25rem] font-semibold leading-[1.4]">
              <Link
                href={categoryPath(category.slug)}
                className="decoration-1 underline-offset-4 hover:underline"
              >
                {category.name}
              </Link>
              <span className="meta ml-2 font-sans font-normal tracking-normal">
                {inCategory.length}편
              </span>
            </h3>
            <p className="text-[0.9375rem] leading-[1.75] text-ink-soft">
              {category.description}
            </p>
            {latest ? (
              <p className="text-[0.9375rem] leading-[1.75]">
                <span className="meta block md:hidden">최신 가이드</span>
                <Link href={postPath(latest.slug)} className="text-link">
                  {latest.title}
                </Link>
              </p>
            ) : (
              <p className="meta">아직 발행한 글이 없습니다</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
