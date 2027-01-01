import type { PostSummary } from "@/lib/posts";

const TONES = [
  "bg-[#1d4ed8] text-[#fefefe]",
  "bg-[#cfdcff] text-[#10256b]",
  "bg-[#111318] text-[#fefefe]",
  "bg-[#10256b] text-[#dbe5ff]",
  "bg-[#e9eaec] text-[#111318]",
  "bg-[#9db7ff] text-[#0c1b52]",
];

/** 글자 폭 어림값(em). 한글은 넓고 영문과 숫자는 좁다. */
const widthOf = (text: string) =>
  [...text].reduce((sum, char) => sum + (char > "\u2e80" ? 0.92 : 0.64), 0);

/** 글의 증상이나 핵심어를 크게 쓴 표지. 제목이 바로 옆에 있으므로 읽기 도구에는 숨긴다. */
export function Cover({
  post,
  className = "aspect-square",
}: {
  post: Pick<PostSummary, "cover" | "tone">;
  className?: string;
}) {
  const widest = Math.max(...post.cover.split(" ").map(widthOf));
  const width = Math.max(widest, widthOf(post.cover) / 2);

  return (
    <div
      aria-hidden="true"
      className={`@container flex items-center justify-center overflow-hidden rounded-lg ${TONES[post.tone]} ${className}`}
    >
      <span
        className="px-[6cqi] text-center font-semibold leading-[1.12] tracking-[-0.045em]"
        style={{ fontSize: `${Math.min(15, 72 / width).toFixed(1)}cqi` }}
      >
        {post.cover}
      </span>
    </div>
  );
}
