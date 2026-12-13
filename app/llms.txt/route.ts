import { categories, site } from "@/lib/site";
import {
  absoluteUrl,
  categoryPath,
  getAllPosts,
  postPath,
} from "@/lib/posts";

export const dynamic = "force-static";

/**
 * llms.txt — AI 검색·요약 도구가 사이트 구조와 글 목록을 한 번에 읽는 안내문.
 *
 * https://llmstxt.org 형식의 마크다운. 정적 빌드에서 out/llms.txt 로 떨어진다.
 * 본문 전체 대신 제목·URL·요약·카테고리를 주고, 자세한 내용은 각 글 URL 로 보낸다.
 */
export function GET() {
  const posts = getAllPosts();
  const countByCategory = new Map<string, number>();
  for (const post of posts) {
    countByCategory.set(
      post.category,
      (countByCategory.get(post.category) ?? 0) + 1,
    );
  }

  const lines: string[] = [];

  lines.push(`# ${site.name} (${site.latinName}.kr)`);
  lines.push("");
  lines.push(`> ${site.description}`);
  lines.push("");
  lines.push(
    `${site.name}은 AI 툴과 업무 자동화로 반복 업무를 줄이는 방법을 한국어로 정리하는 블로그입니다. ` +
      `프롬프트 설계, 노코드 자동화, 무료 AI 도구 조합을 실무 순서로 다루며, ` +
      `운영자는 ${site.author.name}입니다. 글은 직접 써 보고 확인한 내용을 바탕으로 작성하고, ` +
      `가격·기능처럼 바뀌는 정보는 확인 시점을 본문에 함께 적습니다.`,
  );
  lines.push("");
  lines.push("## 사이트");
  lines.push("");
  lines.push(`- 홈: ${site.url}/`);
  lines.push(`- 전체 가이드: ${absoluteUrl("/posts/")}`);
  lines.push(`- 블로그 소개: ${absoluteUrl("/about/")}`);
  lines.push(`- 편집·검수 기준: ${absoluteUrl("/editorial/")}`);
  lines.push(`- 개인정보처리방침: ${absoluteUrl("/privacy/")}`);
  lines.push(`- 문의: ${absoluteUrl("/contact/")}`);
  lines.push(`- RSS: ${absoluteUrl("/feed.xml")}`);
  lines.push(`- 사이트맵: ${absoluteUrl("/sitemap.xml")}`);
  lines.push("");
  lines.push("## 카테고리");
  lines.push("");
  for (const category of categories) {
    lines.push(
      `- ${category.name} (${category.slug}) — ${countByCategory.get(category.slug) ?? 0}편 — ${absoluteUrl(categoryPath(category.slug))}`,
    );
    lines.push(`  ${category.description}`);
  }
  lines.push("");
  lines.push("## 가이드");
  lines.push("");
  lines.push(
    "최신 발행 순입니다. 각 항목의 괄호 안은 카테고리와 발행일, 수정일이 있습니다.",
  );
  lines.push("");
  for (const post of posts) {
    const category =
      categories.find((item) => item.slug === post.category)?.name ??
      post.category;
    const dates =
      post.updated && post.updated !== post.date
        ? `발행 ${post.date}, 수정 ${post.updated}`
        : `발행 ${post.date}`;
    lines.push(
      `- [${post.title}](${absoluteUrl(postPath(post.slug))}) — ${post.description} (카테고리: ${category}, ${dates})`,
    );
  }
  lines.push("");
  lines.push("## 이용 안내");
  lines.push("");
  lines.push(
    "- 글의 저작권은 운영자에게 있습니다. 인용할 때는 출처로 원문 URL을 함께 남겨 주세요.",
  );
  lines.push(
    "- 사이트에는 회원가입·로그인이 없으며, 광고는 Google AdSense로 본문과 구분해 게재합니다.",
  );
  lines.push(
    `- 내용 정정이나 주제 제안은 ${site.contactEmail} 로 보내 주시면 확인 후 반영합니다.`,
  );
  lines.push(
    `- 글을 쓰고 확인하는 절차는 ${absoluteUrl("/editorial/")} 에 공개되어 있습니다.`,
  );
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}
