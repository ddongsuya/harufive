import Link from "next/link";

type Props = {
  title: string;
  id?: string;
  href?: string;
  linkLabel?: string;
};

/** 구획 제목과 오른쪽 이동 단추. */
export function SectionHead({ title, id, href, linkLabel }: Props) {
  return (
    <div className="mb-6 flex items-center justify-between gap-6">
      <h2
        id={id}
        className="text-[1.5rem] font-semibold leading-[1.35] tracking-[-0.025em] sm:text-[1.75rem]"
      >
        {title}
      </h2>
      {href ? (
        <Link href={href} className="pill shrink-0 bg-sunk hover:bg-sunk-2">
          {linkLabel}
        </Link>
      ) : null}
    </div>
  );
}
