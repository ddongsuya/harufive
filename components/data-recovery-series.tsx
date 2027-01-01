import { DATA_RECOVERY_SERIES } from "@/lib/data-recovery-series";
import { SeriesList } from "./series-list";

/** 데이터 복구 시리즈. 증상별로 원인을 가르고 원본과 대조하는 글을 서로 걸어 준다. */
export function DataRecoverySeries({ currentSlug }: { currentSlug: string }) {
  return (
    <SeriesList
      id="data-recovery-series-title"
      title={`엑셀·CSV·PDF가 깨졌을 때 확인하는 ${DATA_RECOVERY_SERIES.length}편`}
      intro="화면에 뜨는 증상은 달라도 순서는 같습니다. 원인을 코드와 형식으로 가르고, 도구로 원본을 되살린 다음, AI에게는 좁혀진 상태로 묻고 결과를 원본과 대조합니다. 지금 겪는 증상부터 골라 읽어도 됩니다."
      currentSlug={currentSlug}
      items={DATA_RECOVERY_SERIES.map((item) => ({
        slug: item.slug,
        label: item.label,
        note: item.symptom,
      }))}
    />
  );
}
