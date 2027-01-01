import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ad-slot";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { MdxContent } from "@/components/mdx-content";
import { DataRecoverySeries } from "@/components/data-recovery-series";
import { PostIndex } from "@/components/post-index";
import { PricingSeries } from "@/components/pricing-series";
import { TableOfContents } from "@/components/table-of-contents";
import { ReadingProgress } from "@/components/reading-progress";
import { CopyButton } from "@/components/copy-button";
import { SectionHead } from "@/components/section-head";
import { isDataRecoveryPost } from "@/lib/data-recovery-series";
import { isPricingSeriesPost } from "@/lib/pricing-series";
import { categoryName, site } from "@/lib/site";
import {
  absoluteUrl,
  categoryPath,
  getAdjacentPosts,
  getAllPosts,
  getPost,
  getRelatedPosts,
  postPath,
  tagPath,
  toSummary,
} from "@/lib/posts";
import { dotDate } from "@/lib/urls";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "글을 찾을 수 없습니다" };

  const url = postPath(post.slug);

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    keywords: [...post.tags, categoryName(post.category)],
    authors: [{ name: post.author, url: absoluteUrl("/about/") }],
    openGraph: {
      type: "article",
      url: absoluteUrl(url),
      title: post.title,
      description: post.description,
      siteName: site.name,
      locale: site.locale,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
      images: [
        {
          url: site.ogImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [site.ogImage],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug);

  if (!post) notFound();

  const related = getRelatedPosts(post, 3).map(toSummary);
  const { newer, older } = getAdjacentPosts(post);
  const url = absoluteUrl(postPath(post.slug));

  return (
    <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
      <ReadingProgress />

      <Breadcrumb
        items={[
          { label: "홈", href: "/" },
          { label: categoryName(post.category), href: categoryPath(post.category) },
          { label: post.title },
        ]}
      />

      <header className="max-w-[52rem] pt-10 sm:pt-16">
        <h1 className="font-display text-[clamp(1.875rem,4.4vw,3.25rem)] font-semibold leading-[1.34] tracking-[-0.035em]">
          {post.title}
        </h1>

        {/* GEO: 본문 앞 핵심 요약. 검색과 AI 요약 도구가 먼저 읽는 한 문단. */}
        <aside aria-label="핵심 요약" className="mt-6 max-w-[42rem]">
          <p className="text-[1.0625rem] leading-[1.8] text-ink-soft sm:text-[1.1875rem]">
            {post.description}
          </p>
        </aside>

        <div className="mt-6 flex max-w-[42rem] flex-wrap items-center justify-between gap-x-6">
          <p className="meta flex flex-wrap gap-x-4">
            <span className="font-semibold text-ink">{post.author}</span>
            <time dateTime={post.date}>{dotDate(post.date)}</time>
            {post.updated && post.updated !== post.date ? (
              <span>
                수정 <time dateTime={post.updated}>{dotDate(post.updated)}</time>
              </span>
            ) : null}
            <span>{post.readingMinutes}분 읽기</span>
          </p>
          <CopyButton value={url} label="이 글 링크 복사" copiedLabel="링크 복사됨" />
        </div>
      </header>

      <div className="mt-4 grid gap-12 border-t-2 border-ink pt-8 lg:mt-6 lg:grid-cols-[minmax(0,42rem)_15rem] lg:justify-between lg:pt-12">
        <div className="min-w-0">
          <div className="-mt-8 mb-8 lg:hidden">
            <TableOfContents items={post.toc} variant="inline" />
          </div>

          <div>
            <AdSlot
              slot={site.adsense.slotArticle}
              format="fluid"
              layout="in-article"
              label="광고"
            />
          </div>

          <article className="article-prose prose max-w-none">
            <MdxContent source={post.content} />
          </article>

          {post.tags.length > 0 ? (
            <ul className="mt-14 flex flex-wrap gap-x-5">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link
                    href={tagPath(tag)}
                    className="text-link inline-flex min-h-11 items-center text-[0.9375rem] text-ink-soft"
                  >
                    #{tag}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-6 border-t border-rule pt-6 text-[0.9375rem] leading-[1.8]">
            <p className="font-semibold">
              {post.author}
              <span className="meta ml-2 font-normal">{site.author.role}</span>
            </p>
            <p className="mt-1 text-ink-soft">
              {site.author.bio} 이 글에서 다룬 도구는 직접 써 보고 정리했으며,
              광고나 협찬 없이 작성했습니다.{" "}
              <Link href="/editorial/" className="text-link text-ink">
                편집·검수 기준 보기
              </Link>
            </p>
          </div>

          <nav
            className="mt-10 grid border-y border-rule sm:grid-cols-2 sm:divide-x sm:divide-rule"
            aria-label="이전/다음 글"
          >
            {[
              { label: "다음 글", item: newer },
              { label: "이전 글", item: older },
            ].map(({ label, item }) =>
              item ? (
                <Link
                  key={label}
                  href={postPath(item.slug)}
                  className="group block border-rule py-5 not-first:border-t sm:not-first:border-t-0 sm:not-first:pl-6 sm:first:pr-6"
                >
                  <span className="meta block">{label}</span>
                  <span className="mt-1.5 block font-display text-[1.0625rem] font-semibold leading-[1.55] decoration-1 underline-offset-4 group-hover:underline">
                    {item.title}
                  </span>
                </Link>
              ) : null,
            )}
          </nav>

          <AdSlot
            slot={site.adsense.slotArticle}
            format="auto"
            label="광고"
            className="mt-10"
          />
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-8">
            <div className="no-scrollbar max-h-[calc(100vh-10rem)] overflow-y-auto">
              <TableOfContents items={post.toc} />
            </div>

            <AdSlot slot={site.adsense.slotSidebar} format="rectangle" label="광고" />
          </div>
        </aside>
      </div>

      {isPricingSeriesPost(post.slug) ? (
        <PricingSeries currentSlug={post.slug} />
      ) : null}

      {isDataRecoveryPost(post.slug) ? (
        <DataRecoverySeries currentSlug={post.slug} />
      ) : null}

      {related.length > 0 ? (
        <section className="mt-20">
          <SectionHead
            title="함께 읽으면 좋은 글"
            href="/posts/"
            linkLabel="전체 목록"
          />
          <PostIndex posts={related} />
        </section>
      ) : null}

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            url,
            headline: post.title,
            description: post.description,
            image: absoluteUrl(site.ogImage),
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            inLanguage: "ko-KR",
            wordCount: post.characterCount,
            articleSection: categoryName(post.category),
            keywords: post.tags.join(", "),
            about: post.tags.map((tag) => ({ "@type": "Thing", name: tag })),
            isAccessibleForFree: true,
            author: {
              "@type": "Person",
              name: post.author,
              url: absoluteUrl("/about/"),
            },
            publisher: {
              "@type": "Organization",
              name: site.name,
              url: site.url,
              logo: {
                "@type": "ImageObject",
                url: absoluteUrl(site.ogImage),
              },
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "홈",
                item: site.url,
              },
              {
                "@type": "ListItem",
                position: 2,
                name: categoryName(post.category),
                item: absoluteUrl(categoryPath(post.category)),
              },
              {
                "@type": "ListItem",
                position: 3,
                name: post.title,
                item: url,
              },
            ],
          },
        ]}
      />
    </div>
  );
}
