import type { Metadata } from "next";
import Link from "next/link";
import { DocPage } from "@/components/doc-page";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description:
    "하루다섯(harufive.kr)의 개인정보처리방침입니다. 처리하는 정보, 쿠키와 Google AdSense 제3자 광고, 국외 이전, 보관 기간, 맞춤형 광고 거부 방법을 안내합니다.",
  alternates: { canonical: "/privacy/" },
};

const updated = "2026년 12월 13일";

const history = [
  { version: "1.2", date: "2026년 12월 13일", note: "쿠키 구분·국외 이전 표, 보관 기간과 파기 방법, 권리 행사 절차, 보호책임자 항목 보완" },
  { version: "1.1", date: "2026년 11월 26일", note: "방문자 수 집계(Count API) 항목 추가" },
  { version: "1.0", date: "2026년 11월 19일", note: "방침 제정" },
];

export default function PrivacyPage() {
  return (
    <DocPage
      eyebrow="개인정보"
      title="개인정보처리방침"
      meta={
        <>
          시행일 {updated} · 운영자 {site.author.name} · 개인정보 보호책임자{" "}
          {site.author.name}
        </>
      }
    >
      <div className="article-prose prose max-w-none">
        <p>
          {site.name}(이하 &ldquo;블로그&rdquo;, {site.url})는 이용자의 개인정보를
          소중히 다루며 「개인정보 보호법」 등 관련 법령을 준수합니다. 이
          방침은 블로그가 어떤 정보를 어떤 목적으로 처리하는지, 이용자가 그
          처리를 어떻게 거부할 수 있는지 알려 드립니다.
        </p>

        <h2>1. 처리하는 정보와 목적</h2>
        <p>
          블로그는 회원가입 기능이 없으며 이름이나 전화번호 같은 정보를 직접
          요구하지 않습니다. 다만 다음 정보가 자동으로 생성되거나 수집될 수
          있습니다.
        </p>
        <table>
          <thead>
            <tr>
              <th>구분</th>
              <th>항목</th>
              <th>목적</th>
              <th>보관</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>접속 기록</td>
              <td>IP 주소, 브라우저와 기기 정보, 방문 일시, 요청한 페이지</td>
              <td>사이트 제공, 오류 대응, 부정 접근 차단</td>
              <td>호스팅 사업자 정책에 따름</td>
            </tr>
            <tr>
              <td>쿠키와 광고 식별자</td>
              <td>Google AdSense 등 제3자가 설정하는 쿠키</td>
              <td>광고 게재 및 광고 성과 측정</td>
              <td>쿠키별 만료 기간</td>
            </tr>
            <tr>
              <td>방문자 수 집계</td>
              <td>페이지 방문 횟수(개인 식별 정보 없음), 같은 브라우저의 방문 날짜</td>
              <td>방문자 수 표시(중복 집계 방지)</td>
              <td>브라우저 저장소, 직접 삭제 가능</td>
            </tr>
            <tr>
              <td>이용자가 보낸 정보</td>
              <td>문의 메일의 주소, 본문, 첨부파일</td>
              <td>문의 응대와 정정 처리</td>
              <td>응대 종료 후 1년 이내 삭제</td>
            </tr>
          </tbody>
        </table>

        <h3>수집하지 않는 정보</h3>
        <p>
          블로그는 회원가입, 로그인, 결제 기능이 없어 이름·주민등록번호·카드번호
          같은 정보를 수집하지 않습니다. 문의 메일로 이런 정보를 보내실 필요도
          없습니다. 확인이 필요하면 해당 정보를 가린 사본으로 보내 주세요.
        </p>

        <h2>2. 쿠키와 브라우저 저장소</h2>
        <p>
          쿠키는 웹사이트가 브라우저에 저장하는 작은 파일입니다. 블로그는 직접
          쿠키로 이용자를 식별하지 않지만, 광고 사업자가 설정하는 쿠키와
          방문자 수를 세기 위한 브라우저 저장소를 사용합니다.
        </p>
        <table>
          <thead>
            <tr>
              <th>구분</th>
              <th>설정 주체</th>
              <th>하는 일</th>
              <th>거부 방법</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>광고 쿠키</td>
              <td>Google LLC, 제3자 광고 사업자</td>
              <td>광고 게재, 빈도 제한, 성과 측정, 관심 기반 광고</td>
              <td>Google 광고 설정, 브라우저 쿠키 차단</td>
            </tr>
            <tr>
              <td>방문 날짜 저장</td>
              <td>블로그 자체(브라우저 localStorage)</td>
              <td>같은 브라우저를 하루 한 번만 집계</td>
              <td>브라우저 사이트 데이터 삭제</td>
            </tr>
          </tbody>
        </table>

        <h2>3. 제3자 광고와 맞춤형 광고 거부</h2>
        <p>
          블로그는 Google AdSense를 통해 광고를 게재합니다. Google을 포함한
          제3자 광고 사업자는 쿠키를 사용하여 이용자가 이 사이트나 다른
          사이트를 방문한 기록을 바탕으로 광고를 표시할 수 있습니다.
        </p>
        <ul>
          <li>
            Google은 광고 쿠키(예: DoubleClick 쿠키)를 사용해 이용자의 관심에
            기반한 맞춤형 광고를 제공합니다.
          </li>
          <li>
            이용자는{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google 광고 설정
            </a>
            에서 맞춤형 광고를 사용 중지할 수 있습니다.
          </li>
          <li>
            제3자 광고 사업자의 맞춤형 광고를 한 번에 거부하려면{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
            >
              aboutads.info
            </a>{" "}
            또는{" "}
            <a
              href="https://thenai.org/opt-out/"
              target="_blank"
              rel="noopener noreferrer"
            >
              NAI opt-out
            </a>
            을 이용할 수 있습니다. (미국과 유럽 기준 도구이며 한국에서는 Google
            광고 설정이 가장 확실합니다.)
          </li>
          <li>
            휴대폰에서는 기기 설정의 광고 식별자 재설정이나 맞춤형 광고 거부
            기능으로 관심 기반 광고를 줄일 수 있습니다.
          </li>
          <li>
            브라우저 설정에서 쿠키를 차단하거나 삭제할 수 있습니다. 다만 쿠키를
            차단하면 일부 기능이나 광고 표시가 달라질 수 있습니다.
          </li>
          <li>
            Google의 데이터 처리 방식은{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites?hl=ko"
              target="_blank"
              rel="noopener noreferrer"
            >
              Google 파트너 사이트 정책
            </a>
            에서 확인할 수 있습니다.
          </li>
        </ul>

        <h2>4. 처리의 위탁과 국외 이전</h2>
        <p>
          블로그는 자체 서버와 데이터베이스를 운영하지 않고 아래 사업자의
          서비스를 이용합니다. 서비스 제공 과정에서 접속 정보가 국외로 이전될
          수 있습니다.
        </p>
        <table>
          <thead>
            <tr>
              <th>이전받는 자</th>
              <th>국가</th>
              <th>이전 항목</th>
              <th>목적·방법</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>GitHub, Inc. (GitHub Pages)</td>
              <td>미국</td>
              <td>접속 IP, 브라우저 정보, 요청 페이지</td>
              <td>정적 파일 제공과 접속 로그 처리, 사이트 접속 시 자동 전송</td>
            </tr>
            <tr>
              <td>Google LLC (Google AdSense)</td>
              <td>미국 등 Google 데이터센터 소재국</td>
              <td>쿠키 기반 광고 식별자, 접속 정보</td>
              <td>광고 게재와 성과 측정, 광고 스크립트 실행 시 전송</td>
            </tr>
            <tr>
              <td>Count API (countapi.mileshilliard.com)</td>
              <td>미국</td>
              <td>페이지 방문 횟수(개인 식별 정보 없음)</td>
              <td>방문자 수 집계, 페이지 표시 시 전송</td>
            </tr>
          </tbody>
        </table>
        <p>
          위 사업자는 각자의 개인정보처리방침에 따라 정보를 처리합니다. 블로그는
          이들로부터 개별 이용자를 식별할 수 있는 정보를 제공받지 않습니다.
          국외 이전을 원하지 않으시면 브라우저에서 광고·추적 차단 설정을 쓰거나
          사이트 접속을 중단하실 수 있습니다.
        </p>

        <h2>5. 보관 기간과 파기</h2>
        <ul>
          <li>
            <strong>접속 기록</strong>: 호스팅 사업자(GitHub)의 정책에 따라 짧게
            보관된 뒤 파기됩니다. 블로그는 별도로 복사해 두지 않습니다.
          </li>
          <li>
            <strong>문의 메일</strong>: 응대가 끝난 뒤 1년 이내에 삭제합니다.
            삭제 요청을 받으면 지체 없이 파기합니다.
          </li>
          <li>
            <strong>방문 날짜 저장값</strong>: 브라우저에만 남으며 이용자가 사이트
            데이터를 지우면 함께 사라집니다.
          </li>
          <li>
            <strong>법령 보관</strong>: 다른 법령에서 보관을 요구하는 경우에는
            해당 기간 동안 보관합니다.
          </li>
        </ul>
        <p>
          파기 방법은 전자적 파일을 복구할 수 없는 방법으로 삭제하는 것이며,
          종이로 출력된 자료는 분쇄합니다.
        </p>

        <h2>6. 이용자의 권리와 행사 방법</h2>
        <p>
          이용자는 자신의 개인정보에 대해 열람, 정정, 삭제, 처리정지를 요구할 수
          있습니다.{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>로
          요청하시면 본인 확인 후 10일 이내에 처리 결과를 알려 드립니다.
        </p>
        <ul>
          <li>
            요청은 메일 제목에 &lsquo;개인정보 열람 요청&rsquo;처럼 무엇을
            원하시는지 적어 보내 주세요. 본인 확인을 위해 문의에 사용한 메일
            주소로 회신합니다.
          </li>
          <li>
            법정대리인이나 위임을 받은 대리인도 요청할 수 있습니다. 이 경우
            위임 사실을 확인할 수 있는 자료를 함께 보내 주세요.
          </li>
          <li>
            맞춤형 광고는 위 3항의 방법으로 언제든지 거부할 수 있습니다.
          </li>
        </ul>

        <h2>7. 개인정보 보호책임자</h2>
        <p>
          개인정보 처리에 관한 업무를 총괄하는 책임자는 운영자 {site.author.name}
          이며, 문의는{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>로 받습니다.
        </p>

        <h2>8. 아동의 개인정보</h2>
        <p>
          블로그는 만 14세 미만 아동을 대상으로 하지 않으며 아동의 개인정보를
          수집하지 않습니다. 보호자가 아동의 정보가 수집되었다고 판단되면 알려
          주시기 바랍니다.
        </p>

        <h2>9. 안전성 확보 조치</h2>
        <ul>
          <li>블로그는 HTTPS로만 제공됩니다.</li>
          <li>
            개인정보를 저장하는 자체 데이터베이스를 운영하지 않습니다.
          </li>
          <li>문의 메일은 접근 권한이 제한된 계정에서만 확인합니다.</li>
          <li>
            문의 응대에 필요한 최소한의 정보만 요청하고, 확인이 끝난 자료는
            보관하지 않습니다.
          </li>
        </ul>

        <h2>10. 방침의 변경</h2>
        <p>
          내용이 바뀌면 이 페이지에 변경 사항과 시행일을 게시합니다. 중요한
          변경은 시행 7일 전부터 공지합니다. 이전 방침은 아래 이력으로
          남깁니다.
        </p>
        <table>
          <thead>
            <tr>
              <th>버전</th>
              <th>시행일</th>
              <th>변경 내용</th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.version}>
                <td>{item.version}</td>
                <td>{item.date}</td>
                <td>{item.note}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>11. 권익침해 구제 방법</h2>
        <p>
          개인정보 침해에 대한 상담이나 구제가 필요하면 아래 기관에 문의할 수
          있습니다.
        </p>
        <ul>
          <li>개인정보침해신고센터: 국번 없이 118 (privacy.kisa.or.kr)</li>
          <li>개인정보분쟁조정위원회: 1833-6972 (www.kopico.go.kr)</li>
          <li>대검찰청 사이버수사과: 국번 없이 1301</li>
          <li>경찰청 사이버수사국: 국번 없이 182</li>
        </ul>

        <h2>12. 문의처</h2>
        <p>
          개인정보 처리에 관한 문의는{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> (
          {site.author.name})로 보내 주세요.
        </p>
      </div>

      <p className="mt-10 text-[13px] text-ink-soft">
        함께 보기:{" "}
        <Link href="/terms/" className="underline decoration-rule underline-offset-2 hover:text-ink">
          이용약관
        </Link>{" "}
        ·{" "}
        <Link href="/editorial/" className="underline decoration-rule underline-offset-2 hover:text-ink">
          편집·검수 기준
        </Link>{" "}
        ·{" "}
        <Link href="/contact/" className="underline decoration-rule underline-offset-2 hover:text-ink">
          문의하기
        </Link>
      </p>
    </DocPage>
  );
}
