"use client";

import { useEffect, useState } from "react";
import { Info } from "lucide-react";

export type LivePrice = {
  commodity: string;
  date: string;
  modal: number;
  min: number;
  max: number;
  markets: number;
  changePct: number | null;
};

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

let cache: Promise<LivePrice[]> | null = null;
function loadPrices(): Promise<LivePrice[]> {
  cache ??= fetch("/api/prices/latest")
    .then((r) => (r.ok ? r.json() : { items: [] }))
    .then((j) => (j.items ?? []) as LivePrice[])
    .catch(() => []);
  return cache;
}

export function useLivePrices(): LivePrice[] | null {
  const [items, setItems] = useState<LivePrice[] | null>(null);
  useEffect(() => {
    let alive = true;
    loadPrices().then((v) => alive && setItems(v));
    return () => {
      alive = false;
    };
  }, []);
  return items;
}

/** Scrolling ticker of the latest real mandi prices. Renders nothing when no data exists. */
export function LiveTicker() {
  const items = useLivePrices();
  if (!items || items.length === 0) return null;
  return (
    <div className="marquee relative overflow-hidden border-y border-black/5 bg-gradient-to-b from-cream to-white">
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-cream to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-cream to-transparent" />
      <div className="marquee-track gap-4 py-3.5 pl-4">
        {[...items, ...items].map((p, i) => (
          <div
            key={i}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-4 py-2 text-xs ring-1 ring-black/5"
          >
            <span className="font-semibold text-ink">{p.commodity}</span>
            <span className="font-mono font-bold text-brand">{inr(p.modal)}</span>
            <span className="text-ink/40">/qtl</span>
            {p.changePct !== null && Math.abs(p.changePct) >= 0.05 && (
              <span className={p.changePct > 0 ? "text-leaf" : "text-red-600"}>
                {p.changePct > 0 ? "▲" : "▼"} {Math.abs(p.changePct).toFixed(1)}%
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Latest price box for a single commodity page; hidden when we hold no data for it. */
export function LivePriceBox({ name }: { name: string }) {
  const items = useLivePrices();
  const lname = name.toLowerCase();
  const p = items?.find((x) => {
    const c = x.commodity.toLowerCase();
    return c === lname || c.includes(lname) || lname.includes(c);
  });
  if (!p) return null;
  return (
    <div className="rounded-2xl bg-cream p-3.5">
      <dt className="font-semibold text-brand">Latest mandi price</dt>
      <dd className="mt-1 font-mono text-ink/80">
        {inr(p.min)}–{inr(p.max)} / quintal
        <span className="block font-sans text-xs text-ink/50">
          Avg modal {inr(p.modal)} across {p.markets} market{p.markets === 1 ? "" : "s"} · {p.date}
        </span>
      </dd>
      <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-snug text-ink/50">
        <Info className="mt-0.5 size-3 shrink-0" />
        Public mandi data (Agmarknet). Indicative only, not a quote or offer.
      </p>
    </div>
  );
}
