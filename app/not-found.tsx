import Link from "next/link";
import { PageHead } from "@/components/page-head";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
      <PageHead
        kicker="404"
        title="페이지를 찾을 수 없어요"
        lead="글이 없거나 주소가 바뀌었어요. 전체 글에서 다시 찾아보세요."
      />
      <p className="flex flex-wrap gap-2">
        <Link
          href="/posts/"
          className="pill bg-ink text-surface hover:bg-ink-soft"
        >
          전체 글
        </Link>
        <Link href="/" className="pill bg-sunk hover:bg-sunk-2">
          홈으로
        </Link>
      </p>
    </div>
  );
}
