import Link from "next/link";

type Crumb = { label: string; href?: string };

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="위치" className="border-b border-rule">
      <ol className="meta flex min-w-0 items-center gap-2">
        {items.map((item, index) => (
          <li
            key={item.label}
            className={`flex items-center gap-2 ${item.href ? "shrink-0" : "min-w-0"}`}
          >
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <Link
                href={item.href}
                className="inline-flex min-h-11 items-center hover:text-ink"
              >
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="truncate py-3 text-ink-soft">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
