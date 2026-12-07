"use client";

import { CropIcon } from "@/components/crop-art";
import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowUpRight } from "lucide-react";
import { CROPS } from "@/lib/crop-index";
import { useSiteT } from "@/lib/use-t";
import { cn } from "@/lib/cn";

export function HeaderSearch({ className }: { className?: string }) {
  const t = useSiteT();
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(null);

  const matches = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (!n) return CROPS.slice(0, 6);
    return CROPS.filter(
      (c) => c.name.toLowerCase().includes(n) || c.gu.includes(n) || c.categoryLabel.toLowerCase().includes(n),
    ).slice(0, 7);
  }, [q]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setOpen(false);
    router.push(matches.length && q.trim() ? `/commodities/${matches[0].slug}` : "/commodities");
  }

  return (
    <form
      onSubmit={submit}
      role="search"
      className={cn("relative", className)}
      onFocus={() => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onBlur={() => {
        closeTimer.current = setTimeout(() => setOpen(false), 120);
      }}
    >
      <div className="group flex items-center rounded-2xl border border-black/10 bg-cream/60 shadow-[inset_0_1px_2px_rgba(18,62,45,0.05)] transition-all duration-300 focus-within:border-leaf focus-within:bg-white focus-within:shadow-[0_8px_24px_-10px_rgba(55,132,81,0.4)] focus-within:ring-2 focus-within:ring-leaf/25">
        <Search className="ml-3.5 size-4 shrink-0 text-ink/40" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.nav_searchPh}
          aria-label={t.nav_searchPh}
          className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink/40"
        />
        <button
          type="submit"
          className="m-1 rounded-xl bg-brand px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-brand-600"
        >
          <Search className="size-4" />
          <span className="sr-only">Search</span>
        </button>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-black/5 bg-white p-1.5 shadow-[var(--shadow-lift)]">
          {matches.length === 0 ? (
            <p className="px-3 py-3 text-sm text-ink/50">—</p>
          ) : (
            matches.map((c) => (
              <Link
                key={c.slug}
                href={`/commodities/${c.slug}`}
                onClick={() => setOpen(false)}
                className="group/item flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors hover:bg-cream"
              >
                <span className="flex size-8 items-center justify-center">
                  <CropIcon slug={c.slug} categoryKey={c.categoryKey} className="size-7" />
                </span>
                <span className="flex-1">
                  <span className="font-semibold text-ink">{c.name}</span>
                  <span className="ml-2 text-xs text-ink/40">{c.categoryLabel}</span>
                </span>
                <ArrowUpRight className="size-4 text-ink/25 transition-all group-hover/item:translate-x-0.5 group-hover/item:text-leaf" />
              </Link>
            ))
          )}
        </div>
      )}
    </form>
  );
}
