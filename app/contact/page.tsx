import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "문의하기",
  description:
    "하루다섯 운영자에게 글 정정, 주제 제안, 협업을 문의하는 방법과 처리 절차를 안내합니다. 영업일 2~3일 안에 답장합니다.",
  alternates: { canonical: "/contact/" },
};

const topics = [
  {
    title: "글 정정과 오류 신고",
    body: "잘못된 정보나 바뀐 가격, 기능을 발견하셨다면 글 주소와 틀린 부분을 함께 알려 주세요. 원문이나 공식 안내로 확인한 뒤 본문에 수정일과 함께 반영하고, 무엇을 고쳤는지 회신합니다.",
  },
  {
    title: "다뤄 주길 바라는 주제",
    body: "지금 막혀 있는 업무 자동화 상황을 한두 문장으로 적어 보내 주시면, 실제 사례 형태로 정리해 글을 씁니다. 쓰는 도구와 반복되는 횟수, 지금 걸리는 시간을 함께 적어 주시면 더 구체적으로 쓸 수 있습니다.",
  },
  {
    title: "협업과 광고 문의",
    body: "제품 소개나 협업 제안은 사실 확인이 가능한 자료와 함께 보내 주세요. 모든 제안을 수락하지는 않으며, 수락한 경우에도 광고이거나 제품을 제공받았다는 사실을 글에 표시합니다. 대가를 받고 특정 도구를 추천하는 글은 쓰지 않습니다.",
  },
];

const process = [
  {
    step: "접수",
    body: "메일을 받은 뒤 영업일 기준 2~3일 안에 확인 메일을 보냅니다.",
  },
  {
    step: "확인",
    body: "정정 요청은 글에 적힌 내용과 원문, 공식 안내를 대조합니다. 자료가 없으면 운영자가 직접 확인합니다.",
  },
  {
    step: "처리",
    body: "틀린 부분은 수정일을 남겨 고칩니다. 결론이 바뀌는 정정은 본문에 무엇이 바뀌었는지 한 줄로 적습니다.",
  },
  {
    step: "회신",
    body: "처리 결과를 메일로 알려 드립니다. 반영하지 않는 경우에는 그 이유를 함께 적습니다.",
  },
];

export default function ContactPage() {
  return (
    <DocPage
      eyebrow="문의"
      title="문의하기"
      lead="블로그에 관한 문의는 아래 메일로 보내 주세요. 영업일 기준 2~3일 안에 답장 드립니다. 정정 요청은 근거 자료가 있으면 더 빠르게 처리됩니다."
      meta={<>운영자 {site.author.name} · {site.url}</>}
    >
      <div className="rounded-2xl border border-rule bg-surface p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-mute">이메일</p>
        <a
          href={`mailto:${site.contactEmail}?subject=${encodeURIComponent(
            "[하루다섯] 문의",
          )}`}
          className="mt-2 inline-block break-all font-display text-[1.3rem] font-bold tracking-[-0.02em] text-ink underline decoration-signal/35 underline-offset-4 transition-colors hover:decoration-signal"
        >
          {site.contactEmail}
        </a>
        <p className="mt-4 text-[13px] leading-[1.8] text-ink-soft">
          메일에 아래 내용을 함께 적어 주시면 더 빠르게 확인할 수 있습니다.
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-[13px] leading-[1.8] text-ink-soft">
          <li>문의 종류(정정 / 주제 제안 / 협업 / 기타)</li>
          <li>관련 글 주소(있는 경우)</li>
          <li>확인이 필요한 근거 자료(있는 경우)</li>
          <li>회신 받을 메일 주소(다른 주소로 받으려는 경우)</li>
        </ul>
      </div>

      <div className="mt-10 overflow-hidden rounded-2xl border border-rule bg-surface">
        {topics.map((topic, index) => (
          <div
            key={topic.title}
            className="flex gap-4 border-b border-rule-soft px-5 py-5 last:border-b-0 sm:gap-6"
          >
            <span className="shrink-0 pt-0.5 font-mono text-[9.5px] tabular-nums tracking-[0.1em] text-signal">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <h2 className="font-display text-[1.02rem] font-semibold tracking-[-0.01em] text-ink">
                {topic.title}
              </h2>
              <p className="mt-1.5 text-[13px] leading-[1.85] text-ink-soft">
                {topic.body}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">
        문의 처리 순서
      </h2>
      <div className="mt-4 overflow-hidden rounded-2xl border border-rule bg-surface">
        {process.map((item, index) => (
          <div
            key={item.step}
            className="flex gap-4 border-b border-rule-soft px-5 py-4 last:border-b-0 sm:gap-6"
          >
            <span className="w-10 shrink-0 pt-0.5 font-mono text-[9.5px] tabular-nums tracking-[0.1em] text-ink-mute">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-ink">{item.step}</p>
              <p className="mt-1 text-[12.5px] leading-[1.8] text-ink-soft">
                {item.body}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-12 font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-ink">
        답장이 늦어질 수 있는 경우
      </h2>
      <ul className="article-prose prose mt-3 max-w-none">
        <li>
          확인이 필요한 자료가 도구의 화면이나 공식 문서에만 있어 운영자가 직접
          접속해야 하는 경우
        </li>
        <li>
          여러 편의 글에 걸친 정정이라 한 번에 반영해야 하는 경우
        </li>
        <li>
          협업 제안 중 사실 확인에 필요한 자료가 빠진 경우. 이 경우에는 어떤
          자료가 필요한지 먼저 회신합니다.
        </li>
      </ul>

      <p className="mt-8 text-[12px] leading-relaxed text-ink-mute">
        개인정보 처리에 관한 문의는{" "}
        <Link href="/privacy/" className="underline decoration-rule underline-offset-2 hover:text-ink">
          개인정보처리방침
        </Link>
        을 먼저 확인해 주세요. 블로그는 회원가입이나 로그인 기능이 없으며 문의
        과정에서 받은 정보는 응대 목적으로만 사용하고 응대가 끝난 뒤 1년 이내에
        삭제합니다. 글을 확인하고 고치는 전체 절차는{" "}
        <Link href="/editorial/" className="underline decoration-rule underline-offset-2 hover:text-ink">
          편집·검수 기준
        </Link>
        에 정리해 두었습니다.
      </p>
    </DocPage>
  );
}
