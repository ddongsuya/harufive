"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SectionHead } from "@/components/section-head";
import {
  dayStamp,
  readDayVisitors,
  readPostViews,
  readTotalVisitors,
} from "@/lib/visitor-stats";

type Post = { slug: string; title: string; href: string };
/** undefined 는 읽는 중, null 은 읽지 못함 */
type Count = number | null | undefined;

const DAYS = 14;
const DAY_MS = 86_400_000;
/** 무료 집계 서비스에 한꺼번에 몰리지 않게 나눠 읽는다. */
const PARALLEL = 8;

const show = (value: Count) =>
  value === undefined ? "…" : value === null ? "못 읽음" : value.toLocaleString("ko-KR");
const dayLabel = (day: string) => `${Number(day.slice(4, 6))}월 ${Number(day.slice(6))}일`;

export function StatsBoard({ posts }: { posts: Post[] }) {
  const [days, setDays] = useState<string[]>([]);
  const [counts, setCounts] = useState<Record<string, number | null>>({});

  useEffect(() => {
    let alive = true;
    const recent = Array.from({ length: DAYS }, (_, i) => dayStamp(new Date(Date.now() - i * DAY_MS)));
    setDays(recent);

    const jobs = [
      { key: "total", read: readTotalVisitors },
      ...recent.map((day) => ({ key: day, read: () => readDayVisitors(day) })),
      ...posts.map(({ slug }) => ({ key: slug, read: () => readPostViews(slug) })),
    ];
    const work = async () => {
      for (let job = jobs.shift(); job && alive; job = jobs.shift()) {
        const { key, read } = job;
        const value = await read();
        if (alive) setCounts((prev) => ({ ...prev, [key]: value }));
      }
    };
    for (let i = 0; i < PARALLEL; i += 1) void work();

    return () => {
      alive = false;
    };
  }, [posts]);

  // 읽는 동안 줄이 움직이면 엉뚱한 글을 누르게 되니, 다 읽은 뒤에 한 번만 정렬한다.
  const loaded = posts.every(({ slug }) => slug in counts);
  const ranked = loaded
    ? [...posts].sort((a, b) => (counts[b.slug] ?? -1) - (counts[a.slug] ?? -1))
    : posts;
  const summary = [
    { label: "오늘 방문자", value: counts[days[0]] },
    { label: "어제 방문자", value: counts[days[1]] },
    { label: "전체 방문자", value: counts.total },
  ];

  return (
    <>
      <dl className="grid grid-cols-3 gap-4">
        {summary.map(({ label, value }) => (
          <div key={label}>
            <dt className="meta">{label}</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums text-ink sm:text-4xl">{show(value)}</dd>
          </div>
        ))}
      </dl>

      <section className="section" aria-labelledby="views-heading">
        <SectionHead id="views-heading" title="글별 조회수" />
        <ol>
          {ranked.map((post) => (
            <li key={post.slug} className="flex items-baseline justify-between gap-6 border-b border-rule py-3">
              <Link href={post.href} className="text-link min-w-0 text-ink">
                {post.title}
              </Link>
              <span className="shrink-0 tabular-nums text-ink">{show(counts[post.slug])}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="section" aria-labelledby="days-heading">
        <SectionHead id="days-heading" title="최근 14일 방문자" />
        <ol>
          {days.map((day) => (
            <li key={day} className="flex justify-between gap-6 border-b border-rule py-3 text-ink">
              <span>{dayLabel(day)}</span>
              <span className="tabular-nums">{show(counts[day])}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
