"use client";

import { useSyncExternalStore } from "react";

export type CartLine = { id: string; qty: number }; // qty in kg
const KEY = "atx:cart";
const EVT = "atx:cart-change";
const EMPTY: CartLine[] = [];
let cache: { raw: string | null; value: CartLine[] } = { raw: null, value: EMPTY };

function read(): CartLine[] {
  if (typeof window === "undefined") return EMPTY;
  const raw = localStorage.getItem(KEY);
  if (raw === cache.raw) return cache.value;
  let value: CartLine[] = EMPTY;
  try {
    const parsed = JSON.parse(raw ?? "[]");
    if (Array.isArray(parsed)) {
      value = parsed
        .filter((l) => l && typeof l.id === "string" && Number.isFinite(l.qty) && l.qty > 0)
        .map((l) => ({ id: l.id, qty: Math.round(l.qty) }))
        .slice(0, 50);
    }
  } catch {
    /* corrupted storage → empty cart */
  }
  cache = { raw, value };
  return value;
}

function write(lines: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(EVT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function useCart(): CartLine[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export const cart = {
  add(id: string, qty: number, maxKg?: number) {
    const lines = [...read()];
    const i = lines.findIndex((l) => l.id === id);
    const next = Math.min((i >= 0 ? lines[i].qty : 0) + Math.max(1, Math.round(qty)), maxKg ?? Infinity);
    if (i >= 0) lines[i] = { id, qty: next };
    else lines.push({ id, qty: next });
    write(lines);
  },
  set(id: string, qty: number) {
    write(read().map((l) => (l.id === id ? { id, qty: Math.max(1, Math.round(qty)) } : l)));
  },
  remove(id: string) {
    write(read().filter((l) => l.id !== id));
  },
  clear() {
    write([]);
  },
};
