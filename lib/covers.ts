/** 표지에 크게 넣는 짧은 문구. 글을 발행할 때 한 줄을 더하면 되고, 없으면 제목에서 뽑는다. */
const COVER_TEXT: Record<string, string> = {
  "ai-agent-sandbox-permission-allowlist": "/sandbox",
  "ai-agent-task-setup-claude-gemini-grok-codex": "뭐부터 쓸까?",
  "ai-agent-vs-chatbot": "챗봇 ≠ 에이전트",
  "ai-image-generator-pricing-midjourney-chatgpt-canva": "장당 얼마?",
  "ai-meeting-notes-pricing-clovanote-daglo-otter": "월 몇 분?",
  "ai-presentation-pricing-gamma-canva-copilot": "400크레딧",
  "ai-search-research-routine": "출처?",
  "ai-translation-pricing-deepl-chatgpt-claude": "월 1개",
  "ai-work-order-template-guide": "여섯 칸",
  "automation-first-steps": "30분",
  "chatgpt-vs-claude-task-fit": "3번 비교",
  "claude-md-agents-md-instruction-guide": "CLAUDE.md",
  "copilot-vs-cursor-grok-build-pricing": "월 vs 주",
  "csv-excel-encoding-ai-cleanup": "씠由",
  "data-masking-before-ai": "이름 가리기",
  "excel-circular-reference-fix": "순환 참조: B31",
  "excel-file-cannot-open-corrupted-fix": ".xlsx",
  "excel-name-error-fix": "#NAME?",
  "excel-number-stored-as-text-fix": "합계 0",
  "excel-ref-error-fix": "#REF!",
  "excel-value-error-fix": "#VALUE!",
  "excel-xlookup-vlookup-na-error-fix": "#N/A",
  "few-shot-output-constraints": "3줄? 8줄?",
  "free-ai-tools-stack": "0원",
  "github-agent-skills-skill-md-guide": "SKILL.md",
  "google-apps-script-automation": "onEdit",
  "google-drive-access-permission-fix": "액세스 권한이 필요합니다",
  "google-drive-upload-failed-gmail-attachment-limit": "25MB",
  "google-sheets-importrange-error-fix": "로드 중…",
  "inbox-triage-3-steps": "받은편지함",
  "llm-api-pricing-and-spend-limit-guide": "1M 토큰",
  "make-vs-zapier-vs-n8n-selection": "300 · 301 · 100",
  "mcp-server-connection-guide": "MCP",
  "meeting-notes-template-action-item": "누가, 언제까지",
  "meeting-notes-to-action-items": "할 일 3개",
  "no-code-doc-automation-checklist": "폼 → 시트",
  "notion-ai-pricing-vs-free-alternatives": "체험판",
  "notion-database-ai-workflow": "필터 2, 복사본",
  "paid-ai-subscription-comparison-roi": "29,000원",
  "pdf-cannot-open-fix": ".pdf",
  "pdf-table-doc-ai-routine": "PDF → 표",
  "print-queue-stuck-blank-page-fix": "대기 중",
  "prompt-structure-5": "다섯 칸",
  "scan-pdf-ocr-ai-cleanup": "ㅁㅁㅁ",
  "skill-md-writing-description-trigger-eval": "description",
  "spreadsheet-formula-errors-ai-fix": "수식 오류 8종",
  "usb-external-drive-format-required-fix": "RAW",
  "verify-ai-answers": "없는 보고서",
  "humidifier-types-comparison": "몇 ml?",
  "sbs-drama-awards-2026-winners": "후보 1명",
  "frozen-rice-container-comparison": "냉동밥 용기",
  "january-2027-new-dramas": "1월 새 드라마",
  "law-changes-january-2027": "1월 1일부터",
  "monthly-rent-tax-credit-2027": "월세 환급",
  "window-bubble-wrap-comparison": "1m에 얼마?",
  "workspace-vs-microsoft-365-copilot-pricing": "좌석당",
};

const ERROR_CODE = /#[A-Z][A-Z0-9/]*[!?]?/;
const QUOTED = /["'“‘]([^"'”’]{2,14})["'”’]/;

export function coverText(post: {
  slug: string;
  title: string;
  tags: string[];
}): string {
  return (
    COVER_TEXT[post.slug] ??
    ERROR_CODE.exec(post.title)?.[0] ??
    QUOTED.exec(post.title)?.[1] ??
    post.tags[0] ??
    post.title.slice(0, 10)
  );
}
