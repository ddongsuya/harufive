import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { PostIndex } from "@/components/post-index";
import { SectionHead } from "@/components/section-head";
import { categories, getCategory, mergedIntoAi, site } from "@/lib/site";
import {
  absoluteUrl,
  categoryPath,
  getPostsByCategory,
  toSummary,
} from "@/lib/posts";

type Params = { category: string };

export function generateStaticParams(): Params[] {
  return [...categories.map((category) => category.slug), ...mergedIntoAi].map(
    (category) => ({ category }),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(mergedIntoAi.includes(slug) ? "ai" : slug);
  if (!category) return { title: "카테고리를 찾을 수 없습니다" };

  return {
    title: `${category.name} 글 모음`,
    description: category.description,
    alternates: { canonical: categoryPath(category.slug) },
    // 글이 없는 주제는 첫 글이 올라올 때까지 검색에 내보내지 않는다.
    ...(getPostsByCategory(category.slug).length === 0 && {
      robots: { index: false, follow: true },
    }),
    openGraph: {
      type: "website",
      title: `${category.name} | ${site.name}`,
      description: category.description,
      url: absoluteUrl(categoryPath(category.slug)),
      images: [site.ogImage],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { category: slug } = await params;
  // 정적 배포라 서버 이동이 없다. redirect() 는 스크립트로만 움직여 meta 로 넘긴다.
  if (mergedIntoAi.includes(slug)) {
    const target = categoryPath("ai");
    return (
      <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-8">
        <meta httpEquiv="refresh" content={`0;url=${target}`} />
        <h1 className="text-[1.5rem] font-semibold">주소가 바뀌었어요</h1>
        <Link href={target} className="text-link mt-3 inline-flex min-h-11 items-center">
          AI 글 모음으로 가기
        </Link>
      </div>
    );
  }
  const category = getCategory(slug);
  if (!category) notFound();

  const posts = getPostsByCategory(category.slug).map(toSummary);

  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
      <Breadcrumb
        items={[
          { label: "홈", href: "/" },
          { label: "카테고리", href: "/posts/" },
          { label: category.name },
        ]}
      />
      <PageHead
        title={category.name}
        lead={category.blurb}
        meta={`${posts.length}편`}
      />

      {posts.length > 0 ? (
        <PostIndex heading="h2" posts={posts} />
      ) : (
        <div className="py-16">
          <p className="text-[1.25rem] font-semibold">
            아직 글이 없어요
          </p>
          <p className="mt-2 text-[0.9375rem] text-ink-soft">
            다른 주제를 골라 보세요.
          </p>
          <Link
            href="/posts/"
            className="text-link mt-3 inline-flex min-h-11 items-center text-[0.9375rem] font-semibold"
          >
            전체 글 보기
          </Link>
        </div>
      )}

      <section className="section">
        <SectionHead title="다른 주제" />
        <ul className="flex flex-wrap gap-2">
          {categories
            .filter((item) => item.slug !== category.slug)
            .map((item) => (
              <li key={item.slug}>
                <Link
                  href={categoryPath(item.slug)}
                  className="pill bg-sunk hover:bg-sunk-2"
                >
                  {item.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "홈", item: site.url },
            {
              "@type": "ListItem",
              position: 2,
              name: category.name,
              item: absoluteUrl(categoryPath(category.slug)),
            },
          ],
        }}
      />
    </div>
  );
}
