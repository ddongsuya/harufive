import Link from "next/link";
import type { PostSummary } from "@/lib/posts";
import { categoryName } from "@/lib/site";
import { dotDate, postPath } from "@/lib/urls";

/** 첫 화면의 머리기사. 가장 새 글 하나를 크게, 그다음 글을 옆에 제목만 세운다. */
export function LeadStories({ posts }: { posts: PostSummary[] }) {
  const [lead, ...rest] = posts;
  if (!lead) return null;

  return (
    <div className="grid gap-12 border-t-2 border-ink pt-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-16 lg:pt-8">
      <article className="group">
        <p className="meta">
          <span className="font-semibold text-signal">
            {categoryName(lead.category)}
          </span>
          <time dateTime={lead.date} className="ml-3">
            {dotDate(lead.date)}
          </time>
        </p>
        <h2 className="mt-4 font-display text-[clamp(1.75rem,3.6vw,2.75rem)] font-semibold leading-[1.34] tracking-[-0.03em]">
          <Link
            href={postPath(lead.slug)}
            className="decoration-1 underline-offset-[0.2em] group-hover:underline"
          >
            {lead.title}
          </Link>
        </h2>
        <p className="mt-5 max-w-[38rem] text-[1rem] leading-[1.8] text-ink-soft sm:text-[1.0625rem]">
          {lead.description}
        </p>
        <p className="meta mt-5">{lead.readingMinutes}분 읽기</p>
      </article>

      {rest.length > 0 ? (
        <ul className="divide-y divide-rule border-t border-rule lg:border-t-0">
          {rest.map((post) => (
            <li key={post.slug} className="lg:first:-mt-5">
              <Link
                href={postPath(post.slug)}
                className="group block py-5"
              >
                <span className="meta block">{categoryName(post.category)}</span>
                <span className="mt-1.5 block font-display text-[1.0625rem] font-semibold leading-[1.55] tracking-[-0.015em] decoration-1 underline-offset-4 group-hover:underline">
                  {post.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
