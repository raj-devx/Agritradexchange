import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PageInfo } from "@/lib/pagination";

function pageList(page: number, totalPages: number): (number | "…")[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const set = new Set([1, 2, page - 1, page, page + 1, totalPages - 1, totalPages].filter((n) => n >= 1 && n <= totalPages));
  const sorted = [...set].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

/**
 * Server-rendered pager. Keeps every other query param (q, status, …) and only
 * changes ?page=. Renders nothing when there is a single page.
 */
export function Pagination({
  info,
  basePath,
  params = {},
  noun = "results",
}: {
  info: PageInfo;
  basePath: string;
  params?: Record<string, string | undefined>;
  noun?: string;
}) {
  const { page, totalPages, total, pageSize, skip } = info;
  if (total === 0) return null;

  const href = (n: number) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v) sp.set(k, v);
    if (n > 1) sp.set("page", String(n));
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  const from = skip + 1;
  const to = Math.min(skip + pageSize, total);
  const btn = "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors";

  return (
    <nav aria-label="Pagination" className="mt-5 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-ink/60">
        Showing <span className="font-semibold text-ink">{from}–{to}</span> of{" "}
        <span className="font-semibold text-ink">{total}</span> {noun}
      </p>
      {totalPages > 1 && (
        <ul className="flex flex-wrap items-center gap-1.5">
          <li>
            {page > 1 ? (
              <Link href={href(page - 1)} rel="prev" aria-label="Previous page" className={`${btn} border-black/10 bg-white text-ink/70 hover:border-leaf/40 hover:text-brand`}>
                <ChevronLeft className="size-4" />
              </Link>
            ) : (
              <span aria-hidden className={`${btn} border-black/5 text-ink/25`}><ChevronLeft className="size-4" /></span>
            )}
          </li>
          {pageList(page, totalPages).map((n, i) =>
            n === "…" ? (
              <li key={`e${i}`} className="px-1 text-ink/40">…</li>
            ) : (
              <li key={n}>
                <Link
                  href={href(n)}
                  aria-current={n === page ? "page" : undefined}
                  className={`${btn} ${n === page ? "border-brand bg-brand text-white" : "border-black/10 bg-white text-ink/70 hover:border-leaf/40 hover:text-brand"}`}
                >
                  {n}
                </Link>
              </li>
            ),
          )}
          <li>
            {page < totalPages ? (
              <Link href={href(page + 1)} rel="next" aria-label="Next page" className={`${btn} border-black/10 bg-white text-ink/70 hover:border-leaf/40 hover:text-brand`}>
                <ChevronRight className="size-4" />
              </Link>
            ) : (
              <span aria-hidden className={`${btn} border-black/5 text-ink/25`}><ChevronRight className="size-4" /></span>
            )}
          </li>
        </ul>
      )}
    </nav>
  );
}
