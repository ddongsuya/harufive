import { PRICING_SERIES } from "@/lib/pricing-series";
import { SeriesList } from "./series-list";

/** 요금 비교 시리즈. 같은 질문을 도구별로 확인한 글을 서로 걸어 준다. */
export function PricingSeries({ currentSlug }: { currentSlug: string }) {
  return (
    <SeriesList
      id="pricing-series-title"
      title={`AI 도구 ${PRICING_SERIES.length}개의 무료 범위와 유료 전환 기준`}
      intro="같은 방식으로 확인한 글을 도구별로 모았습니다. 결제할 도구만 골라 읽어도 되고, 무료로 어디까지 되는지는 아래 한 줄에 적었습니다."
      currentSlug={currentSlug}
      items={PRICING_SERIES.map((item) => ({
        slug: item.slug,
        label: item.label,
        note: item.freeLimit,
      }))}
    />
  );
}
