import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { categories, site } from "@/lib/site";
import { formatDate, getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "블로그 소개",
  description:
    "하루다섯(harufive.kr)은 AI 툴과 자동화로 반복 업무를 줄이는 방법을 정리하는 한국어 블로그입니다. 운영자 임정모의 소개와 편집 원칙, 운영 현황을 안내합니다.",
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
          최종 개정 2026년 12월 13일 · 운영자 {site.author.name} · {site.url}
        </>
      }
    >
      <div className="article-prose prose max-w-none">
        <p>
          <strong>하루다섯(harufive.kr)</strong>은 AI 도구와 자동화로 하루의
          반복 업무를 다섯 번, 다섯 분씩이라도 줄이는 방법을 정리하는
          블로그입니다. 이름은 &ldquo;하루에 다섯&rdquo;에서 가져왔습니다. 한
          번에 거대한 시스템을 만드는 대신, 매일 조금씩 반복을 덜어내는 쪽을
          믿습니다.
        </p>

        <h2>왜 이 블로그를 쓰나</h2>
        <p>
          혼자 일을 처리하다 보면 같은 일을 하루에도 몇 번씩 반복하게 됩니다.
          회의록을 옮겨 적고, 표를 정리하고, 같은 안내 메일을 다시 쓰고, 도구
          요금을 비교합니다. 이런 일은 크게 바꾸기 어렵지만 순서를 조금 바꾸면
          매일 몇 분씩 줄어듭니다.
        </p>
        <p>
          이 블로그는 그 몇 분을 어떻게 만들었는지 기록하는 곳입니다. 잘 된
          방법만이 아니라 며칠 만에 멈춘 자동화, 무료 한도에 걸려 결국 결제한
          경험, 처음부터 다시 짠 흐름도 함께 적습니다. 읽는 분이 같은 시행착오를
          반복하지 않는 것이 목적입니다.
        </p>

        <h2>무엇을 쓰나</h2>
        <p>
          ChatGPT, Claude, Gemini 같은 대화형 AI를 실무에서 어떻게 쓰는지,
          프롬프트를 어떻게 문서처럼 관리하는지, Zapier, Make, Apps Script 같은
          도구로 어떤 반복을 없앨 수 있는지를 다룹니다. 특정 제품의 홍보 글이
          아니라, 직접 써 보고 남은 판단과 절차를 적습니다.
        </p>

        <table>
          <thead>
            <tr>
              <th>카테고리</th>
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
          운영합니다. 예비 창업자로서 1인 운영에서 반복 업무를 줄이는 방법을
          직접 실험하고 실패한 시도까지 남깁니다. 개발과 운영에서 AI 도구를
          매일 쓰고, 글에 적는 도구는 직접 계정을 만들어 써 본 것만 다룹니다.
        </p>
        <p>
          글에 대한 정정 요청이나 다루었으면 하는 주제는{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>로
          보내 주시면 확인 후 반영합니다. 문의 처리 방식은{" "}
          <Link href="/contact/">문의하기</Link>에, 글을 확인하고 고치는 절차는{" "}
          <Link href="/editorial/">편집·검수 기준</Link>에 정리해 두었습니다.
        </p>

        <h2>글을 쓰는 방식</h2>
        <p>
          모든 글은 같은 순서로 만듭니다. 직접 겪은 일에서 시작하고, 가격과
          한도 같은 숫자는 실제 화면에서 확인한 값만 쓰며, 따라 할 수 있는
          순서와 깨지는 조건을 함께 적고, 발행 전에 수치·링크·코드를 다시
          확인합니다.
        </p>
        <table>
          <thead>
            <tr>
              <th>단계</th>
              <th>확인하는 것</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>취재</td>
              <td>직접 그 일을 해 보고, 막히는 지점과 걸린 시간을 기록</td>
            </tr>
            <tr>
              <td>확인</td>
              <td>가격·한도·메뉴 위치를 도구 화면이나 공식 안내에서 확인</td>
            </tr>
            <tr>
              <td>집필</td>
              <td>순서, 예외, 실패 조건, 비교표를 같은 글에 포함</td>
            </tr>
            <tr>
              <td>검수</td>
              <td>수치·링크·코드를 발행 직전에 다시 확인</td>
            </tr>
            <tr>
              <td>갱신</td>
              <td>값이 바뀌면 수정일을 남기고 본문을 고침</td>
            </tr>
          </tbody>
        </table>
        <p>
          AI는 초안 정리와 문장 다듬기에 쓰지만, 판단과 결론, 수치 확인은
          운영자가 합니다. 자세한 기준은{" "}
          <Link href="/editorial/">편집·검수 기준</Link>에서 공개합니다.
        </p>

        <h2>운영 현황</h2>
        <p>
          {`${formatDate(firstPostDate)}에 첫 글을 올렸고, 지금까지 ${posts.length}편을 발행했습니다.`}{" "}
          가장 최근 글은 {formatDate(latestPostDate)}에 올렸습니다. 새 글은 하루에
          한 편씩 올리고, 가격이나 한도처럼 바뀌는 값이 담긴 글은 다시 확인해
          수정일을 남겨 갱신합니다. 발행한 글 전체는{" "}
          <Link href="/posts/">글 목록</Link>에서 주제별로 걸러 볼 수 있습니다.
          현재 {tagCount}개의 태그로 글을 묶고 있으며, 태그 페이지는 글 사이를
          이어 주는 탐색용으로만 두고 검색 색인에서는 제외합니다.
        </p>

        <h2>편집 원칙</h2>
        <ol>
          <li>
            <strong>직접 확인한 것만 씁니다.</strong> 화면, 가격, 무료 한도처럼
            바뀌기 쉬운 정보는 확인한 시점을 함께 적습니다.
          </li>
          <li>
            <strong>광고와 본문을 구분합니다.</strong> 애드센스 광고는
            &lsquo;광고&rsquo; 표시가 있는 영역에만 게재하며 본문 내용에 영향을
            주지 않습니다. 대가를 받고 특정 도구를 추천하는 글은 쓰지 않습니다.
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
