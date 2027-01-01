import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { categories, site } from "@/lib/site";
import { formatDate, getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "블로그 소개",
  description:
    "하루다섯(harufive.kr)은 AI, 연예인, 부동산, 정치, 생활꿀템 다섯 가지 주제를 쉽게 풀어 쓰는 한국어 블로그입니다. 운영자 소개와 글 쓰는 방식, 편집 원칙을 안내합니다.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  const posts = getAllPosts();
  const firstPostDate = posts[posts.length - 1]?.date ?? "";
  const latestPostDate = posts[0]?.date ?? "";
  const tagCount = getAllTags().length;

  return (
    <DocPage
      eyebrow="소개"
      title="하루다섯은 어떤 블로그인가"
      meta={
        <>
          최종 개정 2027년 1월 1일 · 운영자 {site.author.name} · {site.url}
        </>
      }
    >
      <div className="article-prose prose max-w-none">
        <p>
          <strong>하루다섯(harufive.kr)</strong>은 AI, 연예인, 부동산, 정치,
          생활꿀템 다섯 가지 주제를 다루는 블로그입니다. 검색해도 답이 바로
          나오지 않는 것들을 찾아보고 쉽게 풀어 씁니다.
        </p>
        <p>
          처음에는 AI 도구와 업무 자동화 글로 시작했어요. 2027년 1월부터 주제를
          다섯 가지로 넓혔습니다.
        </p>

        <h2>무엇을 쓰나</h2>
        <p>
          오류를 고치는 순서, 새로 바뀐 제도의 대상과 날짜, 물건을 고르는
          기준처럼 읽고 나서 바로 쓸 수 있는 내용을 적습니다.
        </p>

        <table>
          <thead>
            <tr>
              <th>주제</th>
              <th>다루는 내용</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => (
              <tr key={category.slug}>
                <td>
                  <Link href={`/categories/${category.slug}/`}>
                    {category.name}
                  </Link>
                </td>
                <td>{category.description}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>운영자</h2>
        <p>
          <strong>{site.author.name}</strong> ({site.author.role})이 쓰고
          운영합니다.
        </p>
        <p>
          글에 대한 정정 요청이나 다루었으면 하는 주제는{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>로
          보내 주시면 확인 후 반영합니다. 문의 처리 방식은{" "}
          <Link href="/contact/">문의하기</Link>에, 글을 확인하고 고치는 절차는{" "}
          <Link href="/editorial/">편집·검수 기준</Link>에 정리해 두었습니다.
        </p>

        <h2>글을 쓰는 방식</h2>
        <ol>
          <li>
            <strong>공식 자료부터 찾습니다.</strong> 법과 제도는 법령과 부처
            발표를, 요금은 서비스 공식 안내를 먼저 봅니다. 공식 자료가 없으면
            언론 보도를 참고합니다.
          </li>
          <li>
            <strong>제품은 가격과 구매 후기를 봅니다.</strong> 직접 써 보지
            않은 제품은 써 본 것처럼 쓰지 않습니다.
          </li>
          <li>
            <strong>확정된 것과 예정된 것을 나눕니다.</strong> 아직 국회를
            거쳐야 하거나 날짜가 정해지지 않은 내용은 그렇다고 적습니다.
          </li>
          <li>
            <strong>바뀌면 고칩니다.</strong> 금액이나 날짜가 달라지면 본문을
            고치고 수정일을 남깁니다.
          </li>
        </ol>
        <p>
          자료를 찾고 초안을 쓰고 문장을 다듬는 데 AI를 씁니다. 발행한 글의
          내용과 오류에 대한 책임은 운영자에게 있습니다.
        </p>

        <h2>운영 현황</h2>
        <p>
          {`${formatDate(firstPostDate)}에 첫 글을 올렸고, 지금까지 ${posts.length}편을 발행했습니다.`}{" "}
          가장 최근 글은 {formatDate(latestPostDate)}에 올렸습니다. 발행한 글
          전체는{" "}
          <Link href="/posts/">글 목록</Link>에서 주제별로 걸러 볼 수 있습니다.
          현재 {tagCount}개의 태그로 글을 묶고 있으며, 태그 페이지는 글 사이를
          이어 주는 탐색용으로만 두고 검색 색인에서는 제외합니다.
        </p>

        <h2>편집 원칙</h2>
        <ol>
          <li>
            <strong>소문은 쓰지 않습니다.</strong> 연예인과 정치 글은 공식
            발표와 보도로 확인되는 내용만 다루고, 특정 정당이나 정치인을
            편들지 않습니다.
          </li>
          <li>
            <strong>광고와 본문을 구분합니다.</strong> 애드센스 광고는
            &lsquo;광고&rsquo; 표시가 있는 영역에만 게재하며 본문 내용에 영향을
            주지 않습니다. 대가를 받고 특정 제품을 추천하는 글은 쓰지 않습니다.
          </li>
          <li>
            <strong>저작권을 지킵니다.</strong> 남의 글을 복사하지 않고 인용할
            때는 출처를 밝힙니다. 이미지는 직접 만들거나 사용 조건이 명확한
            것만 씁니다.
          </li>
          <li>
            <strong>틀린 것은 고칩니다.</strong> 내용이 바뀌면 글을 새로 쓰지
            않고 수정일을 남겨 갱신합니다. 오류 신고는 확인 후 회신합니다.
          </li>
        </ol>

        <h2>이 블로그의 기술</h2>
        <p>
          Next.js 정적 내보내기로 만들어 GitHub Pages에서 제공하며 광고는 Google
          AdSense로 게재합니다. 별도 회원가입이나 로그인은 없고, 결제 정보를
          받지 않습니다. 자세한 내용은{" "}
          <Link href="/privacy/">개인정보처리방침</Link>과{" "}
          <Link href="/terms/">이용약관</Link>을 참고해 주세요.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        <Link
          href="/posts/"
          className="rounded-full bg-signal px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_8px_24px_-12px_rgba(37,99,235,0.6)] transition-colors hover:bg-blue-700"
        >
          글 전체 보기
        </Link>
        <Link
          href="/editorial/"
          className="rounded-full border border-rule bg-surface px-5 py-2.5 text-[12.5px] font-semibold text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
        >
          편집·검수 기준
        </Link>
        <Link
          href="/contact/"
          className="rounded-full border border-rule bg-surface px-5 py-2.5 text-[12.5px] font-semibold text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
        >
          문의하기
        </Link>
      </div>
    </DocPage>
  );
}
