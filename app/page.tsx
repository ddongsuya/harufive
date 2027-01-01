import type { Metadata } from "next";
import Link from "next/link";
import { CategoryBoard } from "@/components/category-board";
import { HomeSearch } from "@/components/home-search";
import { LeadStories } from "@/components/lead-stories";
import { PostIndex } from "@/components/post-index";
import { SectionHead } from "@/components/section-head";
import { categories, site } from "@/lib/site";
import { getAllPosts, toSummary } from "@/lib/posts";
import { categoryPath } from "@/lib/urls";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const TOPIC_COUNT = 6;
/** 맨 위에 놓은 한 편을 빼고도 한 줄(3편)이 차는 주제만 따로 보여 준다. */
const TOPIC_MIN = 4;

export default function HomePage() {
  const summaries = getAllPosts().map(toSummary);
  const byTopic = categories.map((category) => ({
    category,
    posts: summaries.filter((post) => post.category === category.slug),
  }));
  // 주제마다 가장 새 글 하나씩. 날짜가 같으면 featured 로 표시한 글을 크게 놓는다.
  const leads = byTopic
    .flatMap(({ posts }) => posts.slice(0, 1))
    .sort(
      (a, b) =>
        b.date.localeCompare(a.date) || Number(b.featured) - Number(a.featured),
    );

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
      <section className="mx-auto max-w-[768px] pb-14 pt-12 text-center sm:pb-[4.5rem] sm:pt-[5.5rem]">
        <h1 className="text-[2.25rem] font-semibold leading-[1.25] tracking-[-0.035em] sm:text-[3.25rem]">
          오늘은 뭐가 궁금하세요?
        </h1>
        <p className="mt-3 text-balance text-ink-soft sm:text-[1.0625rem]">
          궁금한 단어나 오류 문구를 그대로 넣어 보세요.
        </p>
        <HomeSearch posts={summaries} />
      </section>

      <section aria-label="주제별 새 글">
        <LeadStories posts={leads} />
      </section>

      {byTopic.map(({ category, posts }) =>
        posts.length >= TOPIC_MIN ? (
          <section
            key={category.slug}
            className="section"
            aria-labelledby={`${category.slug}-heading`}
          >
            <SectionHead
              id={`${category.slug}-heading`}
              title={category.name}
              href={categoryPath(category.slug)}
              linkLabel={`${posts.length}편 모두 보기`}
            />
            <PostIndex posts={posts.slice(1, TOPIC_COUNT + 1)} />
          </section>
        ) : null,
      )}

      <section className="section" aria-labelledby="topics-heading">
        <SectionHead id="topics-heading" title="주제별로 보기" />
        <CategoryBoard posts={summaries} />
      </section>

      <section className="section" aria-labelledby="contact-heading">
        <SectionHead id="contact-heading" title="궁금한 게 있으면 물어보세요" />
        <p className="max-w-[40rem] leading-[1.7] text-ink-soft">
          알고 싶은 주제를 메일로 알려 주세요. 글로 써서 답해 드릴게요.
          틀리거나 바뀐 내용도 알려 주시면 고칩니다.
        </p>
        <p className="mt-5 flex flex-wrap gap-2">
          <a
            href={`mailto:${site.contactEmail}`}
            className="pill bg-ink text-surface hover:bg-ink-soft"
          >
            메일 보내기
          </a>
          <Link href="/contact/" className="pill bg-sunk hover:bg-sunk-2">
            문의 방법
          </Link>
        </p>
      </section>
    </div>
  );
}
