import type { MetadataRoute } from "next";
import { categories, site } from "@/lib/site";
import {
  categoryPath,
  getAllPosts,
  getIndexableTags,
  getPostsByCategory,
  getPostsByTag,
  postPath,
  tagPath,
} from "@/lib/posts";

export const dynamic = "force-static";

/** 글이 마지막으로 바뀐 날. 수정일이 있으면 발행일 대신 수정일을 쓴다. */
function changedDate(post: { date: string; updated?: string }): string {
  return post.updated ?? post.date;
}

/**
 * 목록에서 가장 최근에 바뀐 글의 날짜를 고른다.
 * 태그·카테고리 페이지의 lastmod 를 매일 새 날짜로 적으면 실제로 바뀌지 않은
 * 주소까지 매일 바뀐 것처럼 보여 크롤링 우선순위 신호가 흐려진다.
 */
function latestChange(
  posts: { date: string; updated?: string }[],
  fallback: string,
): string {
  const latest = posts.reduce(
    (newest, post) => (changedDate(post) > newest ? changedDate(post) : newest),
    "",
  );
  return latest || fallback;
}

/** 운영 정책 문서는 글 발행과 무관하게 고친 날만 lastmod 로 적는다. */
const policyUpdated = {
  about: "2026-12-13",
  editorial: "2026-12-13",
  contact: "2026-12-13",
  privacy: "2026-12-13",
  terms: "2026-12-13",
} as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latestDate = posts[0]?.date ?? new Date().toISOString().slice(0, 10);
  const latestPostChange = latestChange(posts, latestDate);

  const toDate = (isoDate: string) => new Date(`${isoDate}T00:00:00+09:00`);

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${site.url}/`,
      lastModified: toDate(latestPostChange),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${site.url}/posts/`,
      lastModified: toDate(latestPostChange),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${site.url}/about/`,
      lastModified: toDate(policyUpdated.about),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${site.url}/editorial/`,
      lastModified: toDate(policyUpdated.editorial),
      changeFrequency: "monthly",
      priority: 0.4,
    },
    {
      url: `${site.url}/contact/`,
      lastModified: toDate(policyUpdated.contact),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site.url}/privacy/`,
      lastModified: toDate(policyUpdated.privacy),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${site.url}/terms/`,
      lastModified: toDate(policyUpdated.terms),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${site.url}${categoryPath(category.slug)}`,
    lastModified: toDate(
      latestChange(getPostsByCategory(category.slug), latestPostChange),
    ),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${site.url}${postPath(post.slug)}`,
    lastModified: toDate(changedDate(post)),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  /** 글이 한 편뿐인 태그 페이지는 noindex 로 색인을 막고 sitemap 에서도 뺄다. */
  const tagPages: MetadataRoute.Sitemap = getIndexableTags().map((tag) => ({
    url: `${site.url}${tagPath(tag.name)}`,
    lastModified: toDate(latestChange(getPostsByTag(tag.name), latestPostChange)),
    changeFrequency: "weekly",
    priority: 0.4,
  }));

  return [...staticPages, ...postPages, ...categoryPages, ...tagPages];
}
