import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock,
  PencilLine,
} from "lucide-react";
import { AdSlot } from "@/components/ad-slot";
import { JsonLd } from "@/components/json-ld";
import { MdxContent } from "@/components/mdx-content";
import { DataRecoverySeries } from "@/components/data-recovery-series";
import { PostIndex } from "@/components/post-index";
import { PricingSeries } from "@/components/pricing-series";
import { TableOfContents } from "@/components/table-of-contents";
import { ReadingProgress } from "@/components/reading-progress";
import { CopyButton } from "@/components/copy-button";
import { CategoryChip } from "@/components/category-chip";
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

type Params = { slug: string };

const pad = (value: number) => String(value).padStart(2, "0");
const dotDate = (iso: string) => (iso ? iso.replace(/-/g, ".") : "");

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

  const all = getAllPosts();
  const articleNumber = all.findIndex((item) => item.slug === post.slug) + 1;
  const related = getRelatedPosts(post, 3).map(toSummary);
  const { newer, older } = getAdjacentPosts(post);
  const url = absoluteUrl(postPath(post.slug));

  return (
    <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
      <ReadingProgress />

      <nav
        aria-label="위치"
        className="flex items-center justify-between gap-4 border-b border-rule py-3.5"
      >
        <ol className="label-mono flex min-w-0 items-center gap-2 text-ink-mute">
          <li>
            <Link href="/" className="transition-colors hover:text-ink">
              홈
            </Link>
          </li>
          <li aria-hidden="true" className="text-ink-mute/45">
            /
          </li>
          <li>
            <Link
              href={categoryPath(post.category)}
              className="transition-colors hover:text-ink"
            >
              {categoryName(post.category)}
            </Link>
          </li>
          <li aria-hidden="true" className="hidden text-ink-mute/45 sm:block">
            /
          </li>
          <li className="hidden max-w-[22rem] truncate text-ink-soft sm:block">
            {post.title}
          </li>
        </ol>
        <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[10px] tracking-[0.05em] text-ink-mute sm:flex">
          <span className="tabular-nums">{pad(articleNumber)}</span>
          <span aria-hidden="true">/</span>
          <span className="tabular-nums">{pad(all.length)}</span>
        </span>
      </nav>

      <header className="pt-10 sm:pt-14">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <CategoryChip category={post.category} asLink />
          <span
            aria-hidden="true"
            className="hidden h-3 w-px bg-rule sm:block"
          />
          <time
            dateTime={post.date}
            className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tabular-nums tracking-[0.04em] text-ink-mute"
          >
            <CalendarDays className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            {dotDate(post.date)}
          </time>
          <span
            aria-hidden="true"
            className="hidden h-3 w-px bg-rule sm:block"
          />
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.04em] text-ink-mute">
            <Clock className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
            <span className="tabular-nums">{post.readingMinutes}분 읽기</span>
          </span>
          {post.updated && post.updated !== post.date ? (
            <>
              <span
                aria-hidden="true"
                className="hidden h-3 w-px bg-rule sm:block"
              />
              <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tabular-nums tracking-[0.04em] text-ink-mute">
                <PencilLine className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                수정 {dotDate(post.updated)}
              </span>
            </>
          ) : null}
        </div>

        <h1 className="mt-5 max-w-[46rem] font-display text-[clamp(1.8rem,3.4vw,2.85rem)] font-bold leading-[1.28] tracking-[-0.038em] text-ink">
          {post.title}
        </h1>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4">
          <p className="flex items-center gap-2.5 text-[12px] text-ink-soft">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-signal-soft text-[11px] font-bold text-signal">
              {site.author.name.slice(0, 1)}
            </span>
            <span className="font-semibold text-ink">{post.author}</span>
            <span aria-hidden="true" className="h-2.5 w-px bg-rule" />
            <span className="text-ink-mute">{site.author.role}</span>
          </p>

          <CopyButton value={url} label="이 글 링크 복사" copiedLabel="링크 복사됨" />
        </div>

        {/* GEO: 본문 앞 핵심 요약. 검색과 AI 요약 도구가 먼저 읽는 한 문단. */}
        <aside
          aria-label="핵심 요약"
          className="mt-8 max-w-[43rem] rounded-2xl border border-rule border-l-[3px] border-l-signal bg-surface p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04),0_18px_44px_-40px_rgba(15,23,42,0.35)] sm:p-6"
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.02em] text-signal">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal" />
            핵심 요약
          </p>
          <p className="mt-3 text-[14px] leading-[1.85] text-ink-soft">
            {post.description}
          </p>
          {post.tags.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-rule-soft pt-3">
              {post.tags.slice(0, 4).map((tag) => (
                <li key={tag}>
                  <Link
                    href={tagPath(tag)}
                    className="inline-flex rounded-full bg-sunk px-2.5 py-1 font-mono text-[10px] tracking-[0.02em] text-ink-soft transition-colors hover:bg-sunk-2 hover:text-ink"
                  >
                    #{tag}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </aside>
      </header>

      <div className="mt-10 grid gap-12 lg:grid-cols-[minmax(0,43rem)_14.5rem] lg:justify-center lg:gap-14">
        <div className="min-w-0">
          <div className="lg:hidden">
            <TableOfContents items={post.toc} variant="inline" />
          </div>

          <div className="mt-6 lg:mt-0">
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
            <ul className="mt-12 flex flex-wrap gap-1.5 border-t border-rule pt-5">
              {post.tags.map((tag) => (
                <li key={tag}>
                  <Link
                    href={tagPath(tag)}
                    className="inline-flex rounded-full border border-rule bg-surface px-2.5 py-1 font-mono text-[10.5px] tracking-[0.02em] text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
                  >
                    #{tag}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-10 flex gap-4 rounded-2xl border border-rule bg-surface p-5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-[12px] font-bold text-white">
              {site.author.name.slice(0, 1)}
            </span>
            <div>
              <p className="text-[13px] font-semibold text-ink">
                {post.author}
                <span className="ml-2 font-normal text-ink-mute">
                  {site.author.role}
                </span>
              </p>
              <p className="mt-1.5 max-w-[34rem] text-[12.5px] leading-[1.85] text-ink-soft">
                {site.author.bio} 이 글에서 다룬 도구는 직접 써 보고 정리했으며,
                광고나 협찬 없이 작성했습니다.{" "}
                <Link
                  href="/editorial/"
                  className="font-medium text-signal underline decoration-signal/30 underline-offset-4 transition-colors hover:decoration-signal"
                >
                  편집·검수 기준 보기
                </Link>
              </p>
            </div>
          </div>

          <nav
            className="mt-10 grid gap-3 sm:grid-cols-2"
            aria-label="이전/다음 글"
          >
            {newer ? (
              <Link
                href={postPath(newer.slug)}
                className="group flex flex-col gap-2 rounded-2xl border border-rule bg-surface p-4 transition-all duration-300 hover:border-signal/40 hover:shadow-[0_18px_40px_-30px_rgba(37,99,235,0.45)]"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink-mute">
                  <ArrowLeft className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                  다음 글
                </span>
                <span className="line-clamp-2 font-display text-[13.5px] font-bold leading-[1.5] text-ink transition-colors group-hover:text-signal">
                  {newer.title}
                </span>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}
            {older ? (
              <Link
                href={postPath(older.slug)}
                className="group flex flex-col gap-2 rounded-2xl border border-rule bg-surface p-4 transition-all duration-300 hover:border-signal/40 hover:shadow-[0_18px_40px_-30px_rgba(37,99,235,0.45)] sm:items-end sm:text-right"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink-mute">
                  이전 글
                  <ArrowRight className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span className="line-clamp-2 font-display text-[13.5px] font-bold leading-[1.5] text-ink transition-colors group-hover:text-signal">
                  {older.title}
                </span>
              </Link>
            ) : null}
          </nav>

          <AdSlot
            slot={site.adsense.slotArticle}
            format="auto"
            label="광고"
            className="mt-10"
          />
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-2xl border border-rule bg-surface p-4">
              <div className="no-scrollbar max-h-[calc(100vh-24rem)] overflow-y-auto">
                <TableOfContents items={post.toc} />
              </div>

              <div className="mt-5 border-t border-rule-soft pt-4">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-mute">
                  이 글
                </p>
                <dl className="mt-2.5 space-y-1.5 font-mono text-[10px] tracking-[0.03em]">
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-mute">발행</dt>
                    <dd className="tabular-nums text-ink-soft">
                      {dotDate(post.date)}
                    </dd>
                  </div>
                  {post.updated && post.updated !== post.date ? (
                    <div className="flex justify-between gap-3">
                      <dt className="text-ink-mute">수정</dt>
                      <dd className="tabular-nums text-ink-soft">
                        {dotDate(post.updated)}
                      </dd>
                    </div>
                  ) : null}
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-mute">분량</dt>
                    <dd className="tabular-nums text-ink-soft">
                      {post.readingMinutes}분
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-ink-mute">글자</dt>
                    <dd className="tabular-nums text-ink-soft">
                      {post.characterCount.toLocaleString("ko-KR")}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 border-t border-rule-soft pt-4">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-mute">
                  주제
                </p>
                <div className="mt-2">
                  <CategoryChip category={post.category} asLink />
                </div>
              </div>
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
        <section className="mt-20 border-t border-rule pt-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-signal">
                다음 읽을거리
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.3rem,2.4vw,1.65rem)] font-bold tracking-[-0.025em] text-ink">
                함께 읽으면 좋은 글
              </h2>
            </div>
            <Link
              href="/posts/"
              className="group inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-4 py-2 text-[12px] font-semibold text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
            >
              전체 목록
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={2}
              />
            </Link>
          </div>

          <PostIndex posts={related} compact />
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
