import { PRICING_SERIES } from "@/lib/pricing-series";
import { SeriesList } from "./series-list";

/** 요금 비교 시리즈. 같은 질문을 도구별로 확인한 글을 서로 걸어 준다. */
export function PricingSeries({ currentSlug }: { currentSlug: string }) {
  return (
    <SeriesList
      id="pricing-series-title"
      title={"다른 AI 요금도 비교해 보세요"}
      intro="무료로 어디까지 되는지 한 줄로 적어 뒀어요. 결제하려는 도구만 골라 보세요."
      currentSlug={currentSlug}
      items={PRICING_SERIES.map((item) => ({
        slug: item.slug,
        label: item.label,
        note: item.freeLimit,
      }))}
    />
  );
}
