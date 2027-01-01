import Link from "next/link";
import type { PostSummary } from "@/lib/posts";
import { categoryName } from "@/lib/site";
import { dotDate, postPath } from "@/lib/urls";
import { Cover } from "./cover";

function Meta({ post }: { post: PostSummary }) {
  return (
    <p className="meta mt-1.5">
      {categoryName(post.category)} ·{" "}
      <time dateTime={post.date}>{dotDate(post.date)}</time>
    </p>
  );
}

/** 첫 글을 크게, 나머지를 옆에 작게 놓는다. */
export function LeadStories({ posts }: { posts: PostSummary[] }) {
  const [lead, ...rest] = posts;
  if (!lead) return null;

  return (
    <div className="grid gap-x-8 gap-y-10 xl:grid-cols-[minmax(0,1015fr)_minmax(0,322fr)]">
      <Link href={postPath(lead.slug)} className="group block">
        <Cover post={lead} className="aspect-video" />
        <h2 className="mt-5 text-[1.625rem] font-semibold leading-[1.3] tracking-[-0.03em] transition-colors group-hover:text-signal sm:text-[2.25rem]">
          {lead.title}
        </h2>
        <p className="mt-3 max-w-[42rem] leading-[1.7] text-ink-soft">
          {lead.description}
        </p>
        <Meta post={lead} />
      </Link>

      <ul className="grid content-start gap-x-8 gap-y-5 md:grid-cols-2 xl:grid-cols-1">
        {rest.map((post) => (
          <li key={post.slug}>
            <Link
              href={postPath(post.slug)}
              className="group grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4"
            >
              <Cover post={post} />
              <div>
                <h3 className="text-[1rem] font-semibold leading-[1.45] transition-colors group-hover:text-signal">
                  {post.title}
                </h3>
                <Meta post={post} />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
