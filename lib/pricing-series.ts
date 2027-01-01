export type PricingSeriesItem = {
  slug: string;
  /** 카드에 쓰는 짧은 이름. 글 제목은 길어서 목록에서 잘린다. */
  label: string;
  /** 그 글에서 확인한 무료 범위 한 줄. 새 값을 지어내지 말고 글 안의 값만 옮긴다. */
  freeLimit: string;
};

/**
 * AI 도구 요금 비교 시리즈. 이 목록에 들어간 글은 본문 아래에 같은 목록을
 * 서로 걸어 둔다. 글을 발행할 때 여기 한 줄을 더한다.
 */
export const PRICING_SERIES: PricingSeriesItem[] = [
  {
    slug: "paid-ai-subscription-comparison-roi",
    label: "ChatGPT, Claude, Perplexity 구독",
    freeLimit: "무료는 메시지 한도, Perplexity 무료는 하루 3회",
  },
  {
    slug: "workspace-vs-microsoft-365-copilot-pricing",
    label: "Workspace vs 365 Copilot",
    freeLimit: "AI가 요금제에 포함, 좌석 수에 따라 총액이 달라짐",
  },
  {
    slug: "notion-ai-pricing-vs-free-alternatives",
    label: "Notion AI",
    freeLimit: "무료와 플러스는 체험판만, 비즈니스에 포함",
  },
  {
    slug: "copilot-vs-cursor-grok-build-pricing",
    label: "Copilot vs Cursor(Grok Build)",
    freeLimit: "Copilot은 월 크레딧, Cursor는 주간 사용량 풀",
  },
  {
    slug: "llm-api-pricing-and-spend-limit-guide",
    label: "OpenAI, Claude, Gemini API",
    freeLimit: "쓴 토큰만큼 청구, Gemini 무료 티어는 입력이 개선에 활용",
  },
  {
    slug: "ai-meeting-notes-pricing-clovanote-daglo-otter",
    label: "회의록: 클로바노트, 다글로, Otter",
    freeLimit: "클로바노트 무료 월 300분, 다글로는 시간과 크레딧",
  },
  {
    slug: "ai-translation-pricing-deepl-chatgpt-claude",
    label: "번역: DeepL, ChatGPT, Claude",
    freeLimit: "DeepL 무료는 월 5만 자와 파일 1개",
  },
  {
    slug: "ai-image-generator-pricing-midjourney-chatgpt-canva",
    label: "이미지: Midjourney, ChatGPT, Canva",
    freeLimit: "Midjourney는 무료 없음, ChatGPT와 Canva는 장수 미공개",
  },
  {
    slug: "ai-presentation-pricing-gamma-canva-copilot",
    label: "발표자료: Gamma, Canva Pro, Copilot",
    freeLimit: "Gamma 무료 400크레딧은 다시 채워지지 않음",
  },
];

export function isPricingSeriesPost(slug: string): boolean {
  return PRICING_SERIES.some((item) => item.slug === slug);
}
