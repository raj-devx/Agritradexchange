"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowUpRight } from "lucide-react";
import { CROPS } from "@/lib/crop-index";
import { photoFor } from "@/lib/photos";
import { cn } from "@/lib/cn";

/**
 * Product search: suggestions come from the crop catalogue and open the marketplace
 * filtered to that crop; pressing Enter searches the marketplace for the typed text.
 */
function SearchBox({
  className,
  variant,
  autoFocus,
  onDone,
}: {
  className?: string;
  variant: "header" | "hero";
  autoFocus?: boolean;
  onDone?: () => void;
}) {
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

  const go = (term: string) => {
    setOpen(false);
    onDone?.();
    router.push(`/marketplace?q=${encodeURIComponent(term.trim())}`);
  };

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (q.trim()) go(q);
    else {
      setOpen(false);
      onDone?.();
      router.push("/marketplace");
    }
  }

  const hero = variant === "hero";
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
        closeTimer.current = setTimeout(() => setOpen(false), 150);
      }}
    >
      <div
        className={cn(
          "flex items-center overflow-hidden bg-white transition-shadow focus-within:ring-2 focus-within:ring-leaf",
          hero ? "rounded-2xl shadow-[0_14px_36px_-16px_rgba(20,60,30,0.45)] ring-1 ring-black/10" : "rounded-xl border border-black/15",
        )}
      >
        <Search className={cn("shrink-0 text-ink/55", hero ? "ml-4 size-5" : "ml-3 size-4")} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoFocus={autoFocus}
          placeholder="Search produce — groundnut, cumin, mango…"
          aria-label="Search produce"
          className={cn("min-w-0 flex-1 bg-transparent px-3 text-ink outline-none placeholder:text-ink/50", hero ? "h-14 text-base" : "h-10 text-sm")}
        />
        <button
          type="submit"
          className={cn("bg-leaf font-bold text-white transition-colors hover:bg-leaf-600", hero ? "h-14 px-7 text-sm" : "h-10 px-3 text-xs")}
        >
          {hero ? "Search" : <Search className="size-4" />}
          <span className="sr-only">Search</span>
        </button>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-black/5 bg-white p-1.5 shadow-[var(--shadow-lift)]">
          {q.trim() && (
            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => go(q)} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-leaf/10">
              <Search className="size-4 text-leaf" />
              <span>Search marketplace for <strong>&ldquo;{q.trim()}&rdquo;</strong></span>
            </button>
          )}
          {matches.map((c) => (
            <div key={c.slug} className="flex items-center gap-1 rounded-xl hover:bg-leaf/10">
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => go(c.name.replace(/\s*\(.*\)/, ""))} className="flex flex-1 items-center gap-3 px-3 py-2 text-left text-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photoFor(c.name, c.slug, c.categoryKey)} alt="" className="size-8 rounded-lg object-cover" />
                <span>
                  <span className="font-semibold text-ink">{c.name}</span>
                  <span className="ml-2 text-xs text-ink/45">{c.categoryLabel}</span>
                </span>
              </button>
              <Link href={`/commodities/${c.slug}`} onClick={() => { setOpen(false); onDone?.(); }} className="mr-2 inline-flex items-center gap-0.5 rounded-md px-2 py-1 text-xs font-semibold text-leaf hover:underline">
                Guide <ArrowUpRight className="size-3" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </form>
  );
}

export function HeaderSearch({ className, onDone, autoFocus = true }: { className?: string; onDone?: () => void; autoFocus?: boolean }) {
  return <SearchBox variant="header" autoFocus={autoFocus} className={className} onDone={onDone} />;
}

export function HeroSearch({ className }: { className?: string }) {
  return <SearchBox variant="hero" className={cn("mx-auto max-w-3xl", className)} />;
}
