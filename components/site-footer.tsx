import Link from "next/link";
import { ArrowUpRight, Rss } from "lucide-react";
import { categories, categoryTone, site } from "@/lib/site";
import { categoryPath } from "@/lib/urls";
import { toneStyles } from "./tone";
import { VisitorStats } from "./visitor-stats";

const groups = [
  {
    label: "사이트",
    links: [
      { href: "/posts/", label: "가이드 전체" },
      { href: "/about/", label: "블로그 소개" },
      { href: "/editorial/", label: "편집·검수 기준" },
      { href: "/contact/", label: "문의하기" },
    ],
  },
  {
    label: "약관",
    links: [
      { href: "/privacy/", label: "개인정보처리방침" },
      { href: "/terms/", label: "이용약관" },
    ],
  },
];

function FooterMark() {
  return (
    <span
      aria-hidden="true"
      className="flex h-8 w-8 items-end justify-center gap-[2.5px] rounded-[10px] bg-ink p-[7px]"
    >
      {["h-[4px]", "h-[6px]", "h-[8px]", "h-[10px]", "h-[12px]"].map(
        (height, index) => (
          <span
            key={height}
            className={`w-[2px] rounded-full ${height} ${
              index === 4 ? "bg-[#60a5fa]" : "bg-white/90"
            }`}
          />
        ),
      )}
    </span>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-rule bg-white">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2.5">
              <FooterMark />
              <span className="font-display text-[19px] font-bold tracking-[-0.02em] text-ink">
                {site.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-mute">
                harufive.kr
              </span>
            </p>
            <p className="mt-4 max-w-sm text-[13px] leading-[1.85] text-ink-soft">
              {site.description}
            </p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-rule bg-surface px-3.5 py-2 font-mono text-[10.5px] tracking-[0.03em] text-ink-soft transition-colors hover:border-ink/25 hover:text-ink"
            >
              {site.contactEmail}
              <ArrowUpRight className="h-3 w-3" strokeWidth={1.9} />
            </a>
          </div>

          <nav aria-label="카테고리" className="lg:col-span-3">
            <p className="label-mono uppercase text-ink-mute">카테고리</p>
            <ul className="mt-3 space-y-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={categoryPath(category.slug)}
                    className="group inline-flex items-center gap-2 text-[13px] text-ink-soft transition-colors hover:text-ink"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${toneStyles[categoryTone(category.slug)].solid}`}
                    />
                    {category.name}
                    <ArrowUpRight className="h-3 w-3 text-ink-mute opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {groups.map((group) => (
            <nav
              key={group.label}
              aria-label={group.label}
              className="lg:col-span-2"
            >
              <p className="label-mono uppercase text-ink-mute">{group.label}</p>
              <ul className="mt-3 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-ink-soft transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-rule py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] leading-relaxed tracking-[0.03em] text-ink-mute">
            © {year} {site.name} ({site.latinName}.kr) · 운영 {site.author.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] tracking-[0.03em] text-ink-mute">
            <VisitorStats />
            <span aria-hidden="true" className="h-3 w-px bg-rule" />
            <a
              href="/feed.xml"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <Rss className="h-3 w-3" strokeWidth={1.8} />
              RSS
            </a>
            <a
              href="/sitemap.xml"
              className="transition-colors hover:text-ink"
            >
              SITEMAP
            </a>
            <a href="/llms.txt" className="transition-colors hover:text-ink">
              LLMS.TXT
            </a>
          </div>
        </div>

        <p className="border-t border-rule/70 py-5 text-[11px] leading-[1.8] text-ink-mute">
          이 블로그의 글과 표의 저작권은 운영자에게 있습니다. Google AdSense 광고를
          통해 수익을 얻을 수 있으며 광고 영역은 본문과 구분해 표시합니다.{" "}
          <Link
            href="/privacy/"
            className="underline decoration-rule underline-offset-2 transition-colors hover:text-ink"
          >
            쿠키와 광고 안내
          </Link>
        </p>
      </div>
    </footer>
  );
}
