import Link from "next/link";
import { categories, site } from "@/lib/site";
import { categoryPath } from "@/lib/urls";
import { VisitorStats } from "./visitor-stats";
import { Wordmark } from "./wordmark";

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

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t-2 border-ink sm:mt-32">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Wordmark />
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-[1.8] text-ink-soft">
              {site.description}
            </p>
            <a
              href={`mailto:${site.contactEmail}`}
              className="text-link mt-3 inline-flex min-h-11 items-center text-[0.9375rem]"
            >
              {site.contactEmail}
            </a>
          </div>

          <nav aria-label="카테고리" className="lg:col-span-3">
            <p className="text-[0.875rem] font-semibold">카테고리</p>
            <ul className="mt-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={categoryPath(category.slug)}
                    className="inline-flex min-h-9 items-center text-[0.9375rem] text-ink-soft transition-colors hover:text-ink"
                  >
                    {category.name}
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
              <p className="text-[0.875rem] font-semibold">{group.label}</p>
              <ul className="mt-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-9 items-center text-[0.9375rem] text-ink-soft transition-colors hover:text-ink"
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
          <p className="meta">
            © {year} {site.name} ({site.latinName}.kr) · 운영 {site.author.name}
          </p>
          <div className="flex flex-wrap items-center meta gap-x-5 gap-y-2">
            <VisitorStats />
            <a
              href="/feed.xml"
              className="transition-colors hover:text-ink"
            >
              RSS
            </a>
            <a
              href="/sitemap.xml"
              className="transition-colors hover:text-ink"
            >
              사이트맵
            </a>
            <a href="/llms.txt" className="transition-colors hover:text-ink">
              llms.txt
            </a>
          </div>
        </div>

        <p className="meta border-t border-rule py-6">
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
