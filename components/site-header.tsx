"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { categories, site } from "@/lib/site";
import { categoryPath } from "@/lib/urls";
import { VisitorStats } from "./visitor-stats";
import { Wordmark } from "./wordmark";

const sections = categories.map((category) => ({
  href: categoryPath(category.slug),
  label: category.name,
}));

const pages = [
  { href: "/posts/", label: "전체 글" },
  { href: "/about/", label: "소개" },
  { href: "/contact/", label: "문의" },
];

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const trigger = openButton.current;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      // 메뉴가 열린 동안 초점이 뒤쪽 화면으로 나가지 않게 한다.
      const items = drawer.current?.querySelectorAll<HTMLElement>("a, button");
      if (!items?.length) return;
      const edge = event.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement !== edge) return;
      event.preventDefault();
      (event.shiftKey ? items[items.length - 1] : items[0]).focus();
    };
    // 화면이 넓어지면 메뉴가 숨으므로 스크롤 잠금도 함께 푼다.
    const wide = window.matchMedia("(min-width: 768px)");
    const onWiden = () => setOpen(false);
    wide.addEventListener("change", onWiden);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWiden);
      trigger?.focus();
    };
  }, [open]);

  const navLink = (item: { href: string; label: string }) => {
    const current = `${pathname.replace(/\/$/, "")}/`;
    const active = current.startsWith(item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={() => setOpen(false)}
        aria-current={current === item.href ? "page" : active ? "true" : undefined}
        className={`inline-flex min-h-11 items-center text-[0.9375rem] decoration-1 underline-offset-[6px] transition-colors hover:text-ink ${
          active ? "font-semibold text-ink underline" : "text-ink-soft"
        }`}
      >
        {item.label}
      </Link>
    );
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-rule bg-canvas">
        <div className="mx-auto flex h-16 w-full max-w-[1180px] items-center justify-between gap-8 px-5 sm:px-8">
          <Link href="/" aria-label={`${site.name} 홈`}>
            <Wordmark />
          </Link>

          <nav
            aria-label="주요 메뉴"
            className="hidden flex-1 items-center justify-between gap-8 pl-6 md:flex"
          >
            <div className="hidden items-center gap-6 lg:flex">
              {sections.map(navLink)}
            </div>
            <div className="ml-auto flex items-center gap-6">
              {pages.map(navLink)}
              <a
                href="/feed.xml"
                className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-signal decoration-1 underline-offset-[6px] hover:underline"
              >
                RSS 구독
              </a>
            </div>
          </nav>

          <button
            ref={openButton}
            type="button"
            onClick={() => setOpen(true)}
            className="-mr-3 inline-flex h-11 w-11 items-center justify-center md:hidden"
            aria-label="메뉴 열기"
            aria-expanded={open}
          >
            <Menu className="h-5 w-5" strokeWidth={1.8} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="drawer"
            ref={drawer}
            role="dialog"
            aria-modal="true"
            aria-label="메뉴"
            className="fixed inset-0 z-[60] flex flex-col bg-canvas md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-rule px-5">
              <Wordmark />
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                className="-mr-3 inline-flex h-11 w-11 items-center justify-center"
                aria-label="메뉴 닫기"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <nav aria-label="모바일 메뉴" className="flex-1 overflow-y-auto px-5 pb-10 pt-4">
              <ul className="divide-y divide-rule">
                {sections.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-4 font-display text-[1.5rem] font-semibold"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-6 border-t-2 border-ink pt-4">
                {pages.map(navLink)}
                <a
                  href="/feed.xml"
                  className="inline-flex min-h-11 items-center text-[0.9375rem] font-semibold text-signal"
                >
                  RSS 구독
                </a>
              </div>
              <VisitorStats className="mt-8" />
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
