/**
 * 배포 전 운영 sitemap 과 새로 빌드한 sitemap 을 비교해, 새로 생기거나 날짜가
 * 바뀐 주소만 담은 IndexNow 요청 본문을 출력한다. 바뀐 주소가 없으면 출력하지 않는다.
 * 형식: https://searchadvisor.naver.com/guide/indexnow-request
 *
 * 사용: node scripts/indexnow-payload.mjs out/sitemap.xml   (자체 점검: --test)
 */
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";

const SITE = "https://harufive.kr";

function readEntries(xml) {
  return new Map(
    [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => [
      block.match(/<loc>(.*?)<\/loc>/)?.[1],
      block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1] ?? "",
    ]),
  );
}

export function changedUrls(liveXml, builtXml) {
  const live = readEntries(liveXml);
  // 운영 sitemap 을 잘못 읽었을 때 전체 주소를 한꺼번에 보내지 않는다.
  if (live.size === 0) throw new Error("운영 sitemap 에서 주소를 읽지 못했습니다.");
  return [...readEntries(builtXml)]
    .filter(([url, lastmod]) => live.get(url) !== lastmod)
    .map(([url]) => url);
}

/** 키 파일은 이름과 내용이 같은 32자리 16진수 txt 다. 소유 확인용이라 공개해도 된다. */
function readKey() {
  const file = readdirSync("public").find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
  if (!file) throw new Error("public/ 에 IndexNow 키 파일이 없습니다.");
  return readFileSync(`public/${file}`, "utf8").trim();
}

function selfTest() {
  const url = (loc, mod) => `<url>\n<loc>${loc}</loc>\n<lastmod>${mod}</lastmod>\n</url>`;
  const live = url("a", "1") + url("b", "1") + url("gone", "1");
  assert.deepEqual(changedUrls(live, url("a", "1") + url("b", "2") + url("c", "1")), ["b", "c"]);
  assert.deepEqual(changedUrls(live, live), []);
  assert.throws(() => changedUrls("<html>404</html>", live));
  console.log("ok");
}

if (process.argv[2] === "--test") {
  selfTest();
} else {
  const response = await fetch(`${SITE}/sitemap.xml`, { signal: AbortSignal.timeout(20_000) });
  if (!response.ok) throw new Error(`운영 sitemap 응답 ${response.status}`);
  const urlList = changedUrls(await response.text(), readFileSync(process.argv[2], "utf8"));
  if (urlList.length > 0) {
    console.log(JSON.stringify({ host: new URL(SITE).host, key: readKey(), urlList }));
  }
}
