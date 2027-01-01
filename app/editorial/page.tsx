import type { Metadata } from "next";
import Link from "next/link";
import { Callout } from "@/components/callout";
import { DocPage } from "@/components/doc-page";
import { site } from "@/lib/site";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "편집·검수 기준",
  description:
    "하루다섯이 글을 쓰고 확인하고 고치는 절차를 공개합니다. 수치와 가격을 확인하는 방법, AI 도구를 쓰는 범위, 광고와 협찬을 구분하는 기준, 정정 절차를 정리했습니다.",
  alternates: { canonical: "/editorial/" },
};

const updated = "2027년 1월 1일";

const steps = [
  {
    title: "사람들이 궁금해하는 것에서 시작합니다",
    body: "많이 찾는 오류, 새로 바뀐 제도, 그날 화제가 된 소식, 후기가 많은 제품에서 글감을 고릅니다. 직접 겪거나 써 보지 않은 일은 겪은 것처럼 쓰지 않습니다.",
  },
  {
    title: "출처에서 확인한 값만 숫자로 씁니다",
    body: "금액, 날짜, 조건은 법령과 부처 발표, 서비스 공식 안내, 상품 페이지에서 확인합니다. 공식 자료가 없으면 언론 보도를 참고합니다. 확인한 날짜를 본문에 남기고, 확인하지 못한 값은 숫자로 쓰지 않습니다.",
  },
  {
    title: "주제에 맞는 방식으로 정리합니다",
    body: "오류 해결은 따라 할 순서로, 제도는 대상과 날짜와 할 일로, 제품은 가격과 후기를 비교한 표로 씁니다. 화제가 된 소식은 기사 여러 개를 확인해 무슨 일이 있었는지 처음부터 다시 정리합니다.",
  },
  {
    title: "불리한 내용도 함께 적습니다",
    body: "방법이 통하지 않는 경우, 제품의 낮은 별점 후기, 아직 확정되지 않은 내용을 같은 글 안에 적습니다. 의견이 갈리는 일은 양쪽을 모두 씁니다.",
  },
  {
    title: "발행 전에 세 가지만 다시 봅니다",
    body: "수치(가격·한도·날짜), 링크(내부·외부 주소가 실제로 열리는지), 코드(붙여 넣었을 때 실행되는지)를 발행 직전에 한 번 더 확인합니다. 셋 중 하나라도 확인하지 못하면 그 부분을 빼거나 확인이 필요하다고 적습니다.",
  },
];

const numberRules = [
  {
    label: "금액",
    rule: "통화와 부가세 포함 여부를 함께 적고, 확인한 날짜를 붙입니다.",
    example: "월 20달러(세금 별도, 2026년 12월 확인)처럼 씁니다.",
  },
  {
    label: "무료 한도",
    rule: "한도는 서비스가 자주 바꾸므로 숫자를 단정하지 않고, 화면에서 확인하는 위치를 함께 안내합니다.",
    example: "‘요금제 화면의 사용량 표시에서 확인’처럼 적습니다.",
  },
  {
    label: "환율",
    rule: "원화로 바꿔 쓸 때는 적용한 환율과 기준일을 밝힙니다.",
    example: "1달러 1,3xx원 기준(2026년 12월)처럼 적고 계산식을 남깁니다.",
  },
  {
    label: "성능·속도",
    rule: "직접 측정하지 않은 수치는 출처를 밝힐 때만 인용합니다. 측정했다면 환경과 조건을 함께 적습니다.",
    example: "측정 환경을 밝힐 수 없으면 ‘빠르다’ 같은 표현도 쓰지 않습니다.",
  },
];

const aiRules = [
  "자료를 찾고, 초안을 쓰고, 문장을 다듬고, 표를 만드는 데 AI를 씁니다.",
  "글을 발행할지는 운영자가 정하고, 내용에 대한 책임도 운영자가 집니다.",
  "AI가 제안한 수치·인용·링크는 그대로 쓰지 않고 원문이나 공식 안내에서 다시 확인합니다.",
  "확인하지 못한 문장은 AI가 썼더라도 발행하지 않습니다.",
];

export default function EditorialPage() {
  const posts = getAllPosts();
  const firstDate = posts[posts.length - 1]?.date ?? "";

  return (
    <DocPage
      eyebrow="편집 기준"
      title="어떻게 쓰고, 무엇을 확인하고, 틀리면 어떻게 고치는가"
      lead="2027년 1월에 주제를 다섯 가지로 넓히면서 기준을 고쳤습니다. 아래는 새 글을 쓸 때 지키는 기준입니다. 지키지 못한 글이 있으면 알려 주세요. 확인하고 고칩니다."
      meta={
        <>
          최종 개정 {updated} · 운영자 {site.author.name}
        </>
      }
    >
      <div className="article-prose prose max-w-none">
        <h2>1. 글을 만드는 다섯 단계</h2>
        <ol>
          {steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <br />
              {step.body}
            </li>
          ))}
        </ol>

        <h2>2. 숫자를 쓰는 규칙</h2>
        <p>
          이 블로그에서 가장 자주 틀리는 부분이 숫자입니다. 그래서 숫자는 아래
          네 가지 규칙을 지켜 씁니다.
        </p>
        <table>
          <thead>
            <tr>
              <th>항목</th>
              <th>규칙</th>
              <th>본문에 쓰는 방식</th>
            </tr>
          </thead>
          <tbody>
            {numberRules.map((item) => (
              <tr key={item.label}>
                <td>
                  <strong>{item.label}</strong>
                </td>
                <td>{item.rule}</td>
                <td>{item.example}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          값을 확인한 날은 본문이나 글 하단의 수정일로 남깁니다. 확인 시점이
          오래된 글은 새 글보다 먼저 다시 확인해 갱신합니다.
        </p>

        <h2>3. AI 도구를 쓰는 범위</h2>
        <p>
          이 블로그는 글을 쓰는 과정에서 AI를 씁니다.
          어디까지 맡기는지 밝혀 둡니다.
        </p>
        <ul>
          {aiRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
        <Callout type="note" title="AI가 쓴 문장도 책임은 운영자에게">
          초안을 AI로 썼더라도 발행된 글의 내용과 오류에 대한 책임은
          운영자에게 있습니다. 그래서 확인하지 못한 문장은 AI가 만들었더라도
          싣지 않습니다.
        </Callout>

        <h2>4. 이미지와 인용</h2>
        <ul>
          <li>
            <strong>이미지</strong>: 직접 캡처하거나 직접 만든 이미지만 씁니다.
            남의 화면이나 사진을 출처만 밝혀 옮기지 않습니다.
          </li>
          <li>
            <strong>인용</strong>: 문서나 발표 자료를 인용할 때는 출처 이름과
            주소를 함께 적고, 전문을 옮기지 않고 필요한 부분만 인용합니다.
          </li>
          <li>
            <strong>개인정보</strong>: 캡처에 이름, 메일 주소, 계정, 금액 같은
            정보가 보이면 가린 뒤에 씁니다.
          </li>
        </ul>

        <h2>5. 광고와 협찬을 구분하는 기준</h2>
        <p>
          이 블로그의 수익은 Google AdSense 광고에서 나옵니다. 광고는 본문과
          구분된 영역에 &lsquo;광고&rsquo; 표시와 함께 게재되며, 광고주의 요청으로
          본문 내용을 바꾸지 않습니다.
        </p>
        <ul>
          <li>
            제품이나 서비스를 제공받고 쓰는 글은 글 첫머리에 그 사실을
            표시합니다. 표시 없이 협찬 글을 올리지 않습니다.
          </li>
          <li>
            대가를 받고 특정 제품을 추천하는 글은 쓰지 않습니다. 비교 글에서
            특정 제품이 유리하게 나오는 이유는 기준과 표에 드러나야 합니다.
          </li>
          <li>
            제휴 링크를 쓰는 경우에도 링크 앞에 제휴 링크라는 사실을 적습니다.
          </li>
        </ul>

        <h2>6. 정정과 갱신 절차</h2>
        <ol>
          <li>
            <strong>신고 접수</strong>:{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>로
            글 주소와 틀린 부분을 알려 주시면 접수합니다. 근거 자료가 있으면
            함께 보내 주세요.
          </li>
          <li>
            <strong>확인</strong>: 영업일 기준 2~3일 안에 원문이나 공식 안내로
            사실을 확인합니다.
          </li>
          <li>
            <strong>수정</strong>: 틀린 부분은 글을 지우지 않고 고친 뒤 수정일을
            남깁니다. 결론이 바뀌는 정정은 본문에 무엇이 어떻게 바뀌었는지
            한 줄로 적습니다.
          </li>
          <li>
            <strong>회신</strong>: 처리가 끝나면 무엇을 어떻게 고쳤는지 알려
            드립니다.
          </li>
        </ol>

        <h2>7. 쓰지 않는 것</h2>
        <ul>
          <li>확인되지 않은 소문, 연예인의 사생활 추측, 유출된 정보</li>
          <li>특정 정당이나 정치인을 편들거나 깎아내리는 글</li>
          <li>
            의료·법률·세무·투자처럼 자격이 필요한 판단의 단정. 대신 확인해야 할
            항목과 전문가에게 물을 질문을 정리합니다.
          </li>
          <li>수익 인증이나 성과를 과장해 특정 제품을 권하는 글</li>
          <li>다른 사이트의 글을 표현만 바꿔 옮긴 글</li>
        </ul>

        <h2>8. 이 기준을 지키는 사람</h2>
        <p>
          이 블로그는 {site.author.name}({site.author.role})이 혼자 쓰고
          운영합니다. 별도의 외부 감수 절차는 없으며, 틀린 내용을 알려 주시면 위
          절차대로 고칩니다. {firstDate ? `${firstDate.replace(/-/g, ". ")}에 첫 글을 올린 뒤 지금까지 ${posts.length}편` : `지금까지 ${posts.length}편`}을
          발행했고, 글 전체 목록은 <Link href="/posts/">글 전체</Link>에서 볼 수
          있습니다.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        <Link
          href="/about/"
          className="rounded-full bg-signal px-5 py-2.5 text-[12.5px] font-semibold text-white shadow-[0_8px_24px_-12px_rgba(37,99,235,0.6)] transition-colors hover:bg-blue-700"
        >
          블로그 소개
        </Link>
        <Link
          href="/contact/"
          className="rounded-full border border-rule bg-surface px-5 py-2.5 text-[12.5px] font-semibold text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
        >
          정정·문의하기
        </Link>
      </div>
    </DocPage>
  );
}
