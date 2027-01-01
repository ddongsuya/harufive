export type DataRecoveryItem = {
  slug: string;
  /** 카드에 쓰는 짧은 이름. 글 제목은 길어서 목록에서 잘린다. */
  label: string;
  /** 그 글에서 다루는 증상 한 줄. 새로 지어내지 말고 글 도입부의 표현만 옮긴다. */
  symptom: string;
};

/**
 * 엑셀·CSV·PDF가 깨졌을 때의 데이터 복구 시리즈.
 * 이 목록에 들어간 글은 본문 아래에 같은 목록을 서로 걸어 둔다.
 * 글을 발행할 때 여기 한 줄을 더한다.
 */
export const DATA_RECOVERY_SERIES: DataRecoveryItem[] = [
  {
    slug: "spreadsheet-formula-errors-ai-fix",
    label: "수식 오류: #N/A, #VALUE!, #REF!",
    symptom: "오류 코드별로 원인 찾기",
  },
  {
    slug: "excel-value-error-fix",
    label: "#VALUE! 형식 오류",
    symptom: "숫자처럼 보이던 값이 글자로 저장돼 있거나 보이지 않는 공백이 붙었을 때",
  },
  {
    slug: "excel-ref-error-fix",
    label: "#REF! 참조 오류",
    symptom: "수식에 쓰던 셀이나 시트가 지워졌을 때",
  },
  {
    slug: "excel-name-error-fix",
    label: "#NAME? 이름 오류",
    symptom: "엑셀이 함수 이름을 못 알아볼 때",
  },
  {
    slug: "excel-xlookup-vlookup-na-error-fix",
    label: "VLOOKUP #N/A",
    symptom: "표에 있는 값인데 못 찾을 때",
  },
  {
    slug: "excel-number-stored-as-text-fix",
    label: "텍스트로 저장된 숫자",
    symptom: "초록 삼각형이 붙은 열에서 SUM 합계가 0으로 나올 때",
  },
  {
    slug: "csv-excel-encoding-ai-cleanup",
    label: "CSV 한글 깨짐·열 밀림",
    symptom: "한글이 깨지거나 앞자리 0이 사라졌을 때",
  },
  {
    slug: "scan-pdf-ocr-ai-cleanup",
    label: "스캔 PDF 글자 깨짐",
    symptom: "글자가 선택되지 않거나 깨져 나올 때",
  },
  {
    slug: "pdf-table-doc-ai-routine",
    label: "PDF 요약과 표 추출",
    symptom: "PDF를 요약하고 표를 뽑아야 할 때",
  },
  {
    slug: "google-sheets-importrange-error-fix",
    label: "IMPORTRANGE 연결 오류",
    symptom: "다른 시트의 값이 #REF!나 로드 중…에 멈춰 있을 때",
  },
  {
    slug: "excel-circular-reference-fix",
    label: "순환 참조 경고",
    symptom: "합계가 자기 셀을 포함하거나 두 셀이 서로를 볼 때",
  },
  {
    slug: "excel-file-cannot-open-corrupted-fix",
    label: "파일이 손상되어 열 수 없음",
    symptom: "엑셀 파일을 열 수 없다고 나올 때",
  },
  {
    slug: "pdf-cannot-open-fix",
    label: "PDF가 열리지 않음",
    symptom: "PDF 문서를 불러오지 못했다고 나올 때",
  },
];

export function isDataRecoveryPost(slug: string): boolean {
  return DATA_RECOVERY_SERIES.some((item) => item.slug === slug);
}
