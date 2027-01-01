import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { PageHead } from "@/components/page-head";
import { PostIndex } from "@/components/post-index";
import { SectionHead } from "@/components/section-head";
import { categories, getCategory, site } from "@/lib/site";
import {
  absoluteUrl,
  categoryPath,
  getPostsByCategory,
  toSummary,
} from "@/lib/posts";

type Params = { category: string };

export function generateStaticParams(): Params[] {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "카테고리를 찾을 수 없습니다" };

  return {
    title: `${category.name} 글 모음`,
    description: category.description,
    alternates: { canonical: categoryPath(category.slug) },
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
  const category = getCategory(slug);
  if (!category) notFound();

  const posts = getPostsByCategory(category.slug).map(toSummary);

  return (
    <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
      <Breadcrumb
        items={[
          { label: "홈", href: "/" },
          { label: "카테고리", href: "/posts/" },
          { label: category.name },
        ]}
      />
      <PageHead
        title={category.name}
        lead={category.description}
        meta={`${posts.length}편`}
      />

      {posts.length > 0 ? (
        <PostIndex heading="h2" posts={posts} />
      ) : (
        <div className="border-y border-rule py-16">
          <p className="font-display text-[1.25rem] font-semibold">
            이 칸에는 아직 글이 없습니다
          </p>
          <p className="mt-2 text-[0.9375rem] text-ink-soft">
            전체 목록에서 다른 주제를 골라 보세요.
          </p>
          <Link
            href="/posts/"
            className="text-link mt-3 inline-flex min-h-11 items-center text-[0.9375rem] font-semibold"
          >
            전체 글 보기
          </Link>
        </div>
      )}

      <section className="mt-20">
        <SectionHead title="다른 카테고리" />
        <ul className="flex flex-wrap gap-x-10 gap-y-2">
          {categories
            .filter((item) => item.slug !== category.slug)
            .map((item) => (
              <li key={item.slug}>
                <Link
                  href={categoryPath(item.slug)}
                  className="text-link inline-flex min-h-11 items-center font-display text-[1.25rem] font-semibold"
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
