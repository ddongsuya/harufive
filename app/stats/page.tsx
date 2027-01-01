import type { Metadata } from "next";
import { PageHead } from "@/components/page-head";
import { StatsBoard } from "@/components/stats-board";
import { getAllPosts, postPath } from "@/lib/posts";

export const metadata: Metadata = {
  title: "방문 통계",
  robots: { index: false, follow: false },
};

/** 운영자가 보는 화면. 메뉴와 사이트맵에는 넣지 않는다. */
export default function StatsPage() {
  const posts = getAllPosts().map(({ slug, title }) => ({ slug, title, href: postPath(slug) }));

  return (
    <div className="mx-auto w-full max-w-3xl px-4 sm:px-8">
      <PageHead
        title="방문 통계"
        lead="방문자는 같은 브라우저를 하루 한 번만 세고, 조회수는 글을 열 때마다 세요."
      />
      <StatsBoard posts={posts} />
    </div>
  );
}
