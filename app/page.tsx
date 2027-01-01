import type { Metadata } from "next";
import Link from "next/link";
import { CategoryBoard } from "@/components/category-board";
import { HomeSearch } from "@/components/home-search";
import { LeadStories } from "@/components/lead-stories";
import { PostIndex } from "@/components/post-index";
import { SectionHead } from "@/components/section-head";
import { site } from "@/lib/site";
import { getAllPosts, toSummary } from "@/lib/posts";
import { PRICING_SERIES } from "@/lib/pricing-series";
import { postPath } from "@/lib/urls";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const LEAD_COUNT = 5;
const EXCEL_COUNT = 6;

export default function HomePage() {
  const summaries = getAllPosts().map(toSummary);
  const excel = summaries
    .slice(LEAD_COUNT)
    .filter((post) => post.tags.includes("엑셀"))
    .slice(0, EXCEL_COUNT);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
      <section className="mx-auto max-w-[768px] pb-14 pt-12 text-center sm:pb-[4.5rem] sm:pt-[5.5rem]">
        <h1 className="text-[2.25rem] font-semibold leading-[1.25] tracking-[-0.035em] sm:text-[3.25rem]">
          어디서 막혔나요?
        </h1>
        <p className="mt-3 text-balance text-ink-soft sm:text-[1.0625rem]">
          오류 문구를 그대로 붙여 넣어 보세요. 해결 방법을 찾아드려요.
        </p>
        <HomeSearch posts={summaries} />
      </section>

      <section aria-label="새로 올라온 글">
        <LeadStories posts={summaries.slice(0, LEAD_COUNT)} />
      </section>

      {excel.length > 0 ? (
        <section className="section" aria-labelledby="excel-heading">
          <SectionHead
            id="excel-heading"
            title="엑셀에서 이런 문제가 생겼다면"
            href="/posts/"
            linkLabel="전체 글"
          />
          <PostIndex posts={excel} />
        </section>
      ) : null}

      <section className="section" aria-labelledby="pricing-heading">
        <SectionHead id="pricing-heading" title="결제하기 전에 요금부터 비교하세요" />
        <ul className="divide-y divide-rule border-t border-rule">
          {PRICING_SERIES.map((item) => (
            <li key={item.slug}>
              <Link
                href={postPath(item.slug)}
                className="group grid gap-x-8 gap-y-1 py-5 md:grid-cols-2"
              >
                <span className="text-[1.125rem] font-semibold leading-[1.5] tracking-[-0.02em] transition-colors group-hover:text-signal">
                  {item.label}
                </span>
                <span className="leading-[1.65] text-ink-soft">
                  {item.freeLimit}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="topics-heading">
        <SectionHead id="topics-heading" title="주제별로 보기" />
        <CategoryBoard posts={summaries} />
      </section>

      <section className="section" aria-labelledby="contact-heading">
        <SectionHead id="contact-heading" title="궁금한 게 있으면 물어보세요" />
        <p className="max-w-[40rem] leading-[1.7] text-ink-soft">
          어떤 일에서 막혔는지 메일로 알려 주세요. 글로 써서 답해 드릴게요.
          가격이나 메뉴가 바뀐 곳도 알려 주시면 고칩니다.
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
