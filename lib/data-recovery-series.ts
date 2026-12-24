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
    symptom: "오류 코드를 먼저 읽고 원인을 좁히는 순서",
  },
  {
    slug: "excel-value-error-fix",
    label: "#VALUE! 형식 오류",
    symptom: "숫자처럼 보이던 값이 글자로 저장돼 있거나 보이지 않는 공백이 붙었을 때",
  },
  {
    slug: "excel-ref-error-fix",
    label: "#REF! 참조 오류",
    symptom: "지워진 셀과 시트, 범위를 넘은 인수를 차례로 확인",
  },
  {
    slug: "excel-name-error-fix",
    label: "#NAME? 이름 오류",
    symptom: "함수 이름, 이름 정의, 버전을 차례로 확인하는 순서",
  },
  {
    slug: "excel-xlookup-vlookup-na-error-fix",
    label: "VLOOKUP #N/A",
    symptom: "표에 있는 값인데 #N/A면 키가 어긋난 자리부터",
  },
  {
    slug: "excel-number-stored-as-text-fix",
    label: "텍스트로 저장된 숫자",
    symptom: "초록 삼각형이 붙은 열에서 SUM 합계가 0으로 나올 때",
  },
  {
    slug: "csv-excel-encoding-ai-cleanup",
    label: "CSV 한글 깨짐·열 밀림",
    symptom: "인코딩과 구분자, 사라진 앞자리 0 복구",
  },
  {
    slug: "scan-pdf-ocr-ai-cleanup",
    label: "스캔 PDF 글자 깨짐",
    symptom: "그림 PDF인지 글꼴이 깨진 건지 먼저 가르기",
  },
  {
    slug: "pdf-table-doc-ai-routine",
    label: "PDF·표 정리 루틴",
    symptom: "무엇을 AI에 맡기고 무엇을 남길지부터",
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
    symptom: "확장자 불일치와 손상을 가른 뒤 사본으로 복구하는 순서",
  },
  {
    slug: "pdf-cannot-open-fix",
    label: "PDF가 열리지 않음",
    symptom: "불러오기 오류와 암호, 파일 손상을 가르는 순서",
  },
];

export function isDataRecoveryPost(slug: string): boolean {
  return DATA_RECOVERY_SERIES.some((item) => item.slug === slug);
}
