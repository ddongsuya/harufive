import { DATA_RECOVERY_SERIES } from "@/lib/data-recovery-series";
import { SeriesList } from "./series-list";

/** 데이터 복구 시리즈. 증상별로 원인을 가르고 원본과 대조하는 글을 서로 걸어 준다. */
export function DataRecoverySeries({ currentSlug }: { currentSlug: string }) {
  return (
    <SeriesList
      id="data-recovery-series-title"
      title={"다른 오류가 떴다면"}
      intro="지금 화면에 뜬 증상을 골라 보세요."
      currentSlug={currentSlug}
      items={DATA_RECOVERY_SERIES.map((item) => ({
        slug: item.slug,
        label: item.label,
        note: item.symptom,
      }))}
    />
  );
}
