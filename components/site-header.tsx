"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, Rss, X } from "lucide-react";
import { categories, categoryTone, site } from "@/lib/site";
import { categoryPath } from "@/lib/urls";
import { toneStyles } from "./tone";
import { VisitorStats } from "./visitor-stats";

const navItems = [
  {
    href: "/posts/",
    label: "가이드",
    match: ["/posts", "/categories", "/tags"],
  },
  { href: "/about/", label: "소개", match: ["/about"] },
  { href: "/contact/", label: "문의", match: ["/contact"] },
];

/** 다섯 칸을 닮은 표식 — 잉크색 사각형 안의 다섯 기둥, 마지막 하나만 블루. */
function LogoMark() {
  return (
    <span
      aria-hidden="true"
      className="flex h-8 w-8 items-end justify-center gap-[2.5px] rounded-[10px] bg-ink p-[7px] shadow-[0_4px_12px_-4px_rgba(15,23,42,0.5)]"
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

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (match: string[]) =>
    match.some(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    );

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-rule/70 bg-white/75 backdrop-blur-xl supports-[backdrop-filter]:bg-white/65">
        <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label={`${site.name} 홈`}
          >
            <LogoMark />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[17px] font-bold tracking-[-0.02em] text-ink">
                {site.name}
              </span>
              <span className="mt-1 hidden font-mono text-[9px] uppercase tracking-[0.14em] text-ink-mute sm:block">
                harufive.kr
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <nav
              aria-label="주요 메뉴"
              className="hidden items-center gap-0.5 sm:flex"
            >
              {navItems.map((item) => {
                const active = isActive(item.match);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={[
                      "rounded-full px-3.5 py-2 text-[13px] transition-colors",
                      active
                        ? "bg-sunk font-semibold text-ink"
                        : "font-medium text-ink-soft hover:bg-sunk/70 hover:text-ink",
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-rule lg:block"
            />

            <VisitorStats className="hidden lg:flex" />

            <a
              href="/feed.xml"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface text-ink-soft transition-colors hover:border-ink/30 hover:text-ink sm:inline-flex"
              aria-label="RSS 피드"
            >
              <Rss className="h-3.5 w-3.5" strokeWidth={1.8} />
            </a>

            <Link
              href="/posts/"
              className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-ink/85 md:inline-flex"
            >
              가이드 보기
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface text-ink transition-colors hover:border-ink/30 sm:hidden"
              aria-label="메뉴 열기"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="drawer"
            className="fixed inset-0 z-[60] flex flex-col bg-canvas sm:hidden"
            initial={{ opacity: 0, y: reduce ? 0 : -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -8 }}
            transition={{ duration: reduce ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-16 items-center justify-between border-b border-rule bg-white/80 px-5 backdrop-blur-xl">
              <span className="flex items-center gap-2.5">
                <LogoMark />
                <span className="font-display text-[17px] font-bold tracking-[-0.02em]">
                  {site.name}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-surface"
                aria-label="메뉴 닫기"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <nav aria-label="모바일 메뉴" className="flex-1 overflow-y-auto px-5 py-5">
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const active = isActive(item.match);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={[
                          "flex items-center justify-between gap-4 rounded-2xl px-3 py-3.5",
                          active ? "bg-sunk" : "hover:bg-sunk/60",
                        ].join(" ")}
                      >
                        <span className="font-display text-[21px] font-bold tracking-[-0.02em] text-ink">
                          {item.label}
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 text-ink-mute"
                          strokeWidth={1.8}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <p className="label-mono mt-8 text-ink-mute">카테고리</p>
              <ul className="mt-2 grid grid-cols-2 gap-2">
                {categories.map((category) => (
                  <li key={category.slug}>
                    <Link
                      href={categoryPath(category.slug)}
                      className="flex h-full items-center gap-2 rounded-xl border border-rule bg-surface px-3 py-2.5 text-[13px] font-medium text-ink-soft"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${toneStyles[categoryTone(category.slug)].solid}`}
                      />
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-rule bg-surface px-4 py-3">
                <VisitorStats />
                <a
                  href="/feed.xml"
                  className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-soft"
                >
                  <Rss className="h-3.5 w-3.5" strokeWidth={1.8} />
                  RSS
                </a>
              </div>

              <Link
                href="/posts/"
                className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-3 text-[13px] font-semibold text-white"
              >
                가이드 전체 보기
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
