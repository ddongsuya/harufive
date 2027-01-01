/**
 * 사이트 전역 설정. 환경변수는 빌드 시점에 인라인되므로
 * GitHub Actions 에서 값을 넣으면 그대로 결과물에 반영된다.
 */

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://harufive.kr";

export const site = {
  name: "하루다섯",
  latinName: "harufive",
  url: rawSiteUrl.replace(/\/+$/, ""),
  title: "하루다섯: AI, 연예인, 부동산, 정치, 생활꿀템",
  shortTitle: "하루다섯",
  description:
    "AI 사용법과 엑셀 오류 해결, 화제의 연예인 소식, 부동산 제도, 달라지는 법, 가격 대비 후기 좋은 생활용품까지 궁금한 것을 쉽게 알려드립니다.",
  /** 화면에 보이는 소개. description 은 메타 태그와 RSS 용으로 둔다. */
  tagline:
    "AI, 연예인, 부동산, 정치, 생활꿀템. 궁금한 것을 쉽게 알려드려요.",
  author: {
    name: "임정모",
    role: "운영자",
    /** 글 아래에 보이는 소개 */
    intro: "다섯 가지 주제를 쉽게 풀어 알려드려요.",
    bio: "AI, 연예인, 부동산, 정치, 생활꿀템 다섯 가지 주제를 쉽게 풀어 씁니다.",
  },
  contactEmail: process.env.CONTACT_TO ?? "limjm900202@gmail.com",
  locale: "ko_KR",
  language: "ko",
  ogImage: "/og/default.png",
  adsense: {
    client:
      process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() ||
      "ca-pub-2981574432581614",
    slotArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_ARTICLE ?? "",
    slotSidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR ?? "",
  },
  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
} as const;

export type Category = {
  slug: string;
  name: string;
  /** 화면에 보이는 소개 */
  blurb: string;
  /** 메타 태그와 llms.txt, 소개 페이지에 쓰는 설명 */
  description: string;
};

/** 카테고리는 이 목록만 쓴다. 글 frontmatter 의 category 값과 slug 가 일치해야 한다. */
export const categories: Category[] = [
  {
    slug: "ai",
    name: "AI",
    blurb: "AI 사용법과 요금, 업무 자동화, 엑셀·파일 오류 해결까지 모았어요.",
    description:
      "ChatGPT와 Claude 사용법, AI 도구 요금 비교, 업무 자동화, 엑셀과 파일 오류 해결 방법을 모은 글.",
  },
  {
    slug: "celebrity",
    name: "연예인",
    blurb: "그날 화제가 된 연예인 소식을 여러 기사로 확인해 정리해요.",
    description:
      "그날 화제가 된 연예인과 방송 소식을 여러 기사와 공식 발표로 확인해 정리한 글.",
  },
  {
    slug: "real-estate",
    name: "부동산",
    blurb: "청약, 전월세, 대출, 세금을 쉽게 풀어드려요.",
    description:
      "청약, 전월세, 대출, 세금처럼 집을 구할 때 필요한 제도를 쉽게 정리한 글.",
  },
  {
    slug: "politics",
    name: "정치",
    blurb: "새로 바뀌는 법과 정책이 내 생활에 어떤 영향을 주는지 알려드려요.",
    description:
      "법과 정책, 선거 제도가 어떻게 바뀌고 생활에 어떤 영향을 주는지 정리한 글.",
  },
  {
    slug: "life",
    name: "생활꿀템",
    blurb: "일상에서 쓰는 제품 중 가격 대비 후기가 좋은 것을 골라 소개해요.",
    description: "일상에서 쓰는 제품 중 가격 대비 후기가 좋은 것을 골라 소개하는 글.",
  },
];

/** 2027년 1월에 "ai" 하나로 합친 옛 카테고리. 검색에 남은 주소를 새 페이지로 넘긴다. */
export const mergedIntoAi = ["ai-basics", "prompting", "automation", "tools"];

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function categoryName(slug: string): string {
  return getCategory(slug)?.name ?? slug;
}
