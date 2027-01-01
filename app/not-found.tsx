import Link from "next/link";
import { PageHead } from "@/components/page-head";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
      <PageHead
        kicker="404"
        title="페이지를 찾을 수 없습니다"
        lead="주소가 바뀌었거나 삭제된 글일 수 있습니다. 아래에서 다시 찾아보세요."
      />
      <p className="flex flex-wrap gap-x-8">
        <Link
          href="/posts/"
          className="inline-flex min-h-11 items-center font-semibold text-signal underline decoration-1 underline-offset-[5px]"
        >
          글 전체 보기
        </Link>
        <Link href="/" className="text-link inline-flex min-h-11 items-center">
          홈으로
        </Link>
      </p>
    </div>
  );
}
