import Link from "next/link";

type Props = {
  title: string;
  id?: string;
  href?: string;
  linkLabel?: string;
};

/** 굵은 선 하나로 구획을 여는 제목 줄. */
export function SectionHead({ title, id, href, linkLabel }: Props) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t-2 border-ink pb-6 pt-4">
      <h2
        id={id}
        className="font-display text-[1.375rem] font-semibold leading-[1.4] sm:text-[1.625rem]"
      >
        {title}
      </h2>
      {href ? (
        <Link href={href} className="text-link shrink-0 py-2 text-[0.875rem]">
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
