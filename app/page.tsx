import type { Metadata } from "next";
import Link from "next/link";
import { CategoryBoard } from "@/components/category-board";
import { LeadStories } from "@/components/lead-stories";
import { PostIndex } from "@/components/post-index";
import { SectionHead } from "@/components/section-head";
import { categories, site } from "@/lib/site";
import { getAllPosts, toSummary } from "@/lib/posts";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const LEAD_COUNT = 5;
const INDEX_COUNT = 12;

export default function HomePage() {
  const summaries = getAllPosts().map(toSummary);

  return (
    <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
      <section className="grid items-end gap-x-16 gap-y-6 pb-12 pt-12 sm:pb-16 sm:pt-20 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <h1 className="font-display text-[clamp(2.25rem,5.6vw,4.25rem)] font-semibold leading-[1.24] tracking-[-0.04em]">
          손으로 하던 일을
          <br />
          하나씩 없앱니다.
        </h1>
        <p className="max-w-[34rem] text-[1rem] leading-[1.8] text-ink-soft">
          ChatGPT와 Claude부터 노코드 자동화까지, 실무에서 바로 쓰는 순서로
          정리한 가이드입니다. 거창한 시스템 대신 오늘 줄일 수 있는 10분부터
          바꿉니다.
        </p>
      </section>

      <section aria-label="새로 나온 글">
        <LeadStories posts={summaries.slice(0, LEAD_COUNT)} />
      </section>

      <section className="pt-20 sm:pt-28" aria-labelledby="topics-heading">
        <SectionHead id="topics-heading" title="주제별로 모아 두었습니다" />
        <CategoryBoard posts={summaries} />
      </section>

      <section
        className="pt-20 sm:pt-28"
        aria-labelledby="guides-heading"
        id="guides"
      >
        <SectionHead
          id="guides-heading"
          title="지금 읽을 수 있는 글"
          href="/posts/"
          linkLabel="목록 페이지"
        />
        <PostIndex
          posts={summaries}
          categories={categories}
          filters
          initialCount={INDEX_COUNT}
        />
      </section>

      <section className="pt-20 sm:pt-28" aria-labelledby="contact-heading">
        <SectionHead
          id="contact-heading"
          title="다뤄 주길 바라는 주제가 있나요"
        />
        <p className="max-w-[38rem] text-[1rem] leading-[1.8] text-ink-soft">
          지금 막혀 있는 업무 자동화 상황을 한두 문장으로 알려 주시면 실제
          사례로 정리해 글을 씁니다. 도구 가격이나 기능이 바뀐 부분을
          발견하셔도 알려 주세요.
        </p>
        <p className="mt-4 flex flex-wrap gap-x-8 text-[1rem]">
          <a
            href={`mailto:${site.contactEmail}`}
            className="inline-flex min-h-11 items-center font-semibold text-signal underline decoration-1 underline-offset-[5px]"
          >
            메일 보내기
          </a>
          <Link
            href="/contact/"
            className="text-link inline-flex min-h-11 items-center"
          >
            문의 안내 보기
          </Link>
        </p>
      </section>
    </div>
  );
}
