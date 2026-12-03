import Link from "next/link";
import { categories, categoryTone } from "@/lib/site";
import { categoryPath } from "@/lib/urls";
import { toneStyles } from "./tone";

type Props = {
  category: string;
  /** 링크로 쓸지, 글자만 둘지 */
  asLink?: boolean;
  className?: string;
};

/**
 * 카테고리를 옅은 색 알약으로 표시한다.
 * 목록의 필터 칩과 카테고리 보드와 같은 기능색을 써서 같은 뜻으로 읽히게 한다.
 */
export function CategoryChip({ category, asLink = false, className = "" }: Props) {
  const meta = categories.find((item) => item.slug === category);
  const name = meta?.name ?? category;
  const style = toneStyles[categoryTone(category)];

  const body = (
    <span
      className={[
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold tracking-[-0.01em] transition-colors",
        style.soft,
        style.text,
        style.border,
        className,
      ].join(" ")}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${style.solid}`} />
      {name}
    </span>
  );

  if (!asLink) return body;

  return (
    <Link
      href={categoryPath(category)}
      className="inline-flex rounded-full transition-opacity hover:opacity-80"
    >
      {body}
    </Link>
  );
}
