import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

/**
 * 검색엔진과 AI 검색 크롤러를 모두 허용한다.
 * 콘텐츠 색인을 막는 사이트 단위 지시(Disallow)는 넣지 않는다.
 * 예외는 글의 양이 적은 태그 목록이고, 그 판단은 robots.txt 가 아니라
 * 해당 페이지의 robots 메타(noindex, follow)로 내린다. robots.txt 로
 * 막으면 색인 제외 요청을 읽을 수 없어 “발견됨·색인 생성 안 됨”만 쌓인다.
 * AI 크롤러에는 사이트 전체와 함께 llms.txt·sitemap.xml 경로를 명시해,
 * 요약·인용에 필요한 안내문까지 그대로 읽을 수 있게 한다.
 */
const aiCrawlers = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-Web",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
  "Bingbot",
  "Yeti",
  "Daumoa",
  "Googlebot",
  "Googlebot-Image",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: aiCrawlers,
        allow: ["/", "/llms.txt", "/sitemap.xml", "/feed.xml"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
