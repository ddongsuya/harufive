import type { Metadata } from "next";
import { PageHead } from "@/components/page-head";
import { PostIndex } from "@/components/post-index";
import { SectionHead } from "@/components/section-head";
import Link from "next/link";
import { categories } from "@/lib/site";
import { getAllPosts, getAllTags, tagPath, toSummary } from "@/lib/posts";

export const metadata: Metadata = {
  title: "글 전체",
  description:
    "AI 툴과 프롬프트, 업무 자동화, 생산성 도구를 정리한 글 전체 목록입니다.",
  alternates: { canonical: "/posts/" },
};

const INITIAL_COUNT = 12;

export default function PostsPage() {
  const summaries = getAllPosts().map(toSummary);
  const tags = getAllTags();

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
      <PageHead
        title="전체 글"
        lead={`글이 ${summaries.length}편 있어요. 주제를 골라서 보세요.`}
      />

      <PostIndex
        heading="h2"
        posts={summaries}
        categories={categories}
        filters
        initialCount={INITIAL_COUNT}
      />

      {tags.length > 0 ? (
        <section className="section" aria-labelledby="tags-heading">
          <SectionHead id="tags-heading" title="태그" />
          <ul className="flex flex-wrap gap-x-5">
            {tags.map((item) => (
              <li key={item.slug}>
                <Link
                  href={tagPath(item.name)}
                  className="text-link inline-flex min-h-11 items-center gap-1 text-[0.9375rem] text-ink-soft"
                >
                  #{item.name}
                  <span className="meta">{item.count}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
