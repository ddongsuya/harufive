import Link from "next/link";
import { postPath } from "@/lib/urls";
import { SectionHead } from "./section-head";

type Props = {
  id: string;
  title: string;
  intro: string;
  currentSlug: string;
  items: { slug: string; label: string; note: string }[];
};

/** 이어지는 글 묶음. 지금 읽는 글은 링크 대신 표시만 한다. */
export function SeriesList({ id, title, intro, currentSlug, items }: Props) {
  return (
    <section className="section" aria-labelledby={id}>
      <SectionHead id={id} title={title} />
      <p className="max-w-[42rem] text-[0.9375rem] leading-[1.8] text-ink-soft">
        {intro}
      </p>
      <ul className="mt-6 grid gap-x-12 border-t border-rule sm:grid-cols-2">
        {items.map((item) => {
          const isCurrent = item.slug === currentSlug;
          const note = (
            <span className="mt-1 block text-[0.875rem] leading-[1.65] text-ink-soft">
              {item.note}
            </span>
          );

          return (
            <li key={item.slug} className="border-b border-rule">
              {isCurrent ? (
                <div aria-current="page" className="py-4">
                  <span className="block font-semibold leading-[1.5]">
                    {item.label}
                    <span className="ml-2 text-[0.8125rem] text-signal">
                      지금 읽는 글
                    </span>
                  </span>
                  {note}
                </div>
              ) : (
                <Link href={postPath(item.slug)} className="group block py-4">
                  <span className="block font-semibold leading-[1.5] decoration-1 underline-offset-4 group-hover:underline">
                    {item.label}
                  </span>
                  {note}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
