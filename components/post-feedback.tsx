"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { site } from "@/lib/site";
import { CopyButton } from "./copy-button";

type Answer = "yes" | "no";

const COPY = {
  howTo: {
    question: "해결됐나요?",
    thanks: "다행이에요. 같은 문제로 막힌 분께 링크를 보내 주세요.",
    label: "어디서 막혔나요?",
    example: "예: 3번까지 했는데 버튼이 안 보여요",
    subject: "해결이 안 됐어요",
  },
  info: {
    question: "도움이 됐나요?",
    thanks: "고마워요. 궁금해할 분께 링크를 보내 주세요.",
    label: "무엇이 부족했나요?",
    example: "예: 신청 방법을 더 알고 싶어요",
    subject: "궁금한 게 남았어요",
  },
};

/**
 * 글 끝의 "해결됐나요?". 문제 해결 글이 아니면 "도움이 됐나요?"로 묻는다. 답은 어디에도 저장하거나 보내지 않는다.
 * "아니요"를 고르면 막힌 곳을 적어 메일로 보낼 수 있게 메일 앱을 연다.
 */
export function PostFeedback({
  title,
  url,
  howTo,
}: {
  title: string;
  url: string;
  howTo: boolean;
}) {
  const copy = howTo ? COPY.howTo : COPY.info;
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [message, setMessage] = useState("");

  const mailto = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
    `[하루다섯] ${copy.subject}: ${title}`,
  )}&body=${encodeURIComponent(`${message.trim()}\n\n글 주소: ${url}`)}`;

  // 입력 칸이 나타나면 바로 적을 수 있게 초점을 옮긴다.
  const answerNo = () => {
    flushSync(() => setAnswer("no"));
    document.getElementById("feedback-message")?.focus();
  };

  const pill = (value: Answer) =>
    `pill ${answer === value ? "bg-ink text-surface" : "bg-surface hover:bg-sunk-2"}`;

  return (
    <section
      aria-labelledby="feedback-heading"
      className="mt-14 rounded-lg bg-sunk px-5 py-6 sm:px-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="feedback-heading" className="text-[1.125rem] font-semibold">
          {copy.question}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            aria-pressed={answer === "yes"}
            onClick={() => setAnswer("yes")}
            className={pill("yes")}
          >
            네
          </button>
          <button
            type="button"
            aria-pressed={answer === "no"}
            onClick={answerNo}
            className={pill("no")}
          >
            아니요
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {answer === "yes" ? (
          <div className="mt-4 flex flex-wrap items-center gap-x-4">
            <p className="text-[0.9375rem]">{copy.thanks}</p>
            <CopyButton value={url} label="링크 복사" copiedLabel="복사했어요" />
          </div>
        ) : null}
      </div>

      {answer === "no" ? (
        <div className="mt-4">
          <label
            htmlFor="feedback-message"
            className="block text-[0.9375rem] font-medium"
          >
            {copy.label}
          </label>
          <textarea
            id="feedback-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            maxLength={150}
            rows={3}
            placeholder={copy.example}
            className="mt-2 w-full rounded-lg border border-[#8b8e96] bg-surface px-4 py-3 text-[1rem] leading-[1.6] placeholder:text-ink-mute"
          />
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
            <a href={mailto} className="pill bg-ink text-surface hover:bg-ink-soft">
              메일로 보내기
            </a>
            <p className="text-[0.875rem] text-ink-soft">
              메일 앱이 열려요. 안 열리면 {site.contactEmail}로 보내 주세요.
            </p>
          </div>
        </div>
      ) : null}
    </section>
  );
}
