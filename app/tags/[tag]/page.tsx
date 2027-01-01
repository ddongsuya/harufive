import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { PageHead } from "@/components/page-head";
import { PostIndex } from "@/components/post-index";
import { SectionHead } from "@/components/section-head";
import { site } from "@/lib/site";
import { getAllTags, getPostsByTag, tagPath, toSummary } from "@/lib/posts";

type Params = { tag: string };

export function generateStaticParams(): Params[] {
  return getAllTags().map((tag) => ({ tag: tag.slug }));
}

function resolveTagParam(raw: string): string | undefined {
  let decoded = raw;
  try {
    decoded = decodeURIComponent(raw);
  } catch {
    // 이미 디코딩된 값이면 그대로 쓴다.
  }
  return getAllTags().find((tag) => tag.slug === decoded)?.name;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { tag: raw } = await params;
  const name = resolveTagParam(raw);
  if (!name) return { title: "태그를 찾을 수 없습니다" };

  return {
    title: `#${name} 글 모음`,
    description: `${name} 태그로 정리한 ${site.name}의 글 목록입니다.`,
    alternates: { canonical: tagPath(name) },
    // 태그 페이지는 글 사이를 이어 주는 탐색용으로만 둔다. 색인은 막고 링크는 따라가게 둔다.
    robots: { index: false, follow: true },
  };
}

export default async function TagPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { tag: raw } = await params;
  const name = resolveTagParam(raw);
  if (!name) notFound();

  const posts = getPostsByTag(name).map(toSummary);
  const allTags = getAllTags().filter((item) => item.name !== name);

  return (
    <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
      <Breadcrumb
        items={[
          { label: "홈", href: "/" },
          { label: "가이드", href: "/posts/" },
          { label: `#${name}` },
        ]}
      />
      <PageHead title={`#${name}`} meta={`${posts.length}편`} />
      <PostIndex heading="h2" posts={posts} />

      {allTags.length > 0 ? (
        <section className="mt-20">
          <SectionHead title="다른 태그" href="/posts/" linkLabel="전체 글 보기" />
          <ul className="flex flex-wrap gap-x-5">
            {allTags.map((item) => (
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
