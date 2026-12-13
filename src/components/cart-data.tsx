"use client";

import { useEffect, useMemo, useState } from "react";
import { cart, useCart } from "@/lib/cart";

export type CartLot = {
  id: string;
  cropName: string;
  cropCategory: string;
  location: string;
  availableKg: number;
  pricePerKg: number | null;
};

export type CartRow = CartLot & { qty: number; lineTotal: number | null };

/** Resolves the cart (ids + qty in localStorage) against live lot data; drops lots that are gone. */
export function useCartRows() {
  const lines = useCart();
  const idKey = lines.map((l) => l.id).sort().join(",");
  // lots are tagged with the id-set they were fetched for, so a stale/empty result can never delete cart lines
  const [loaded, setLoaded] = useState<{ key: string; lots: Record<string, CartLot> } | null>(null);

  useEffect(() => {
    if (!idKey) return;
    let alive = true;
    fetch(`/api/cart/lots?ids=${encodeURIComponent(idKey)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((j: { lots: CartLot[] } | null) => {
        if (alive && j) setLoaded({ key: idKey, lots: Object.fromEntries(j.lots.map((l) => [l.id, l])) });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [idKey]);

  const ready = idKey === "" || loaded?.key === idKey;
  const lots = loaded?.key === idKey ? loaded.lots : {};

  const rows: CartRow[] = useMemo(() => {
    if (!ready) return [];
    return lines
      .filter((l) => lots[l.id])
      .map((l) => {
        const lot = lots[l.id];
        const qty = Math.min(l.qty, Math.max(1, lot.availableKg));
        return { ...lot, qty, lineTotal: lot.pricePerKg != null ? lot.pricePerKg * qty : null };
      });
  }, [lines, lots, ready]);

  // forget lines whose lot is confirmed gone (only after a successful fetch for exactly this cart)
  useEffect(() => {
    if (loaded?.key !== idKey) return;
    for (const l of lines) if (!loaded.lots[l.id]) cart.remove(l.id);
  }, [loaded, idKey, lines]);

  const allPriced = rows.every((r) => r.lineTotal != null);
  const subtotal = rows.reduce((a, r) => a + (r.lineTotal ?? 0), 0);
  const totalKg = rows.reduce((a, r) => a + r.qty, 0);
  return { rows, loading: !ready, allPriced, subtotal, totalKg };
}

export const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");
