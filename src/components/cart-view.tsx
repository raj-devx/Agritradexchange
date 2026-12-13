"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Container } from "@/components/container";
import { ProductArt } from "@/components/produce-art";
import { cart } from "@/lib/cart";
import { useCartRows, inr } from "@/components/cart-data";
import { formatPerKg } from "@/lib/price-match";

export function Summary({ rows, allPriced, subtotal, totalKg, cta }: { rows: { id: string }[]; allPriced: boolean; subtotal: number; totalKg: number; cta?: React.ReactNode }) {
  return (
    <aside className="rounded-2xl bg-white p-5 shadow-[0_6px_24px_-10px_rgba(20,60,30,0.3)] ring-1 ring-black/5 lg:sticky lg:top-24 lg:self-start">
      <h2 className="text-lg font-extrabold text-ink">Order summary</h2>
      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex justify-between"><dt className="text-ink/70">Items</dt><dd className="font-semibold">{rows.length}</dd></div>
        <div className="flex justify-between"><dt className="text-ink/70">Total quantity</dt><dd className="font-semibold">{totalKg.toLocaleString("en-IN")} kg</dd></div>
        <div className="flex justify-between border-t border-black/10 pt-3 text-base">
          <dt className="font-bold text-ink">{allPriced ? "Total" : "Subtotal"}</dt>
          <dd className="font-extrabold text-ink">{allPriced ? inr(subtotal) : "Quoted on order"}</dd>
        </div>
      </dl>
      {!allPriced && <p className="mt-2 text-xs text-ink/55">Some lots are price-on-request. We confirm the final price before invoicing.</p>}
      <p className="mt-2 text-xs text-ink/55">Delivery charges, if any, are added on the invoice. No payment is taken now.</p>
      {cta}
    </aside>
  );
}

export function CartView() {
  const { rows, loading, allPriced, subtotal, totalKg } = useCartRows();
  return (
    <div className="min-h-[75vh] bg-gradient-to-b from-[#eef2ee] to-[#f8faf8]">
      <section className="pb-16 pt-8">
        <Container>
          <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">Your Cart</h1>
          {loading ? (
            <p className="mt-8 text-ink/60">Loading your cart…</p>
          ) : rows.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-white p-12 text-center shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] ring-1 ring-black/5">
              <ShoppingCart className="mx-auto size-10 text-leaf/50" />
              <p className="mt-3 text-lg font-bold text-ink">Your cart is empty</p>
              <p className="mt-1 text-sm text-ink/60">Browse quality-assessed lots and add what you need.</p>
              <Link href="/marketplace" className="mt-5 inline-flex rounded-xl bg-[#14732b] px-6 py-3 text-sm font-bold text-white hover:bg-[#0f5c22]">Browse Marketplace</Link>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
              <ul className="space-y-4">
                {rows.map((r) => (
                  <li key={r.id} className="flex gap-4 rounded-2xl bg-white p-4 shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] ring-1 ring-black/5 sm:gap-5 sm:p-5">
                    <Link href={`/marketplace/${r.id}`} className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl sm:h-28 sm:w-36">
                      <ProductArt name={r.cropName} categoryKey={r.cropCategory} className="absolute inset-0 size-full" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <Link href={`/marketplace/${r.id}`} className="font-display text-lg font-bold text-ink hover:text-leaf">{r.cropName}</Link>
                          <p className="text-sm text-ink/60">{r.location} · {r.availableKg.toLocaleString("en-IN")} kg available</p>
                        </div>
                        <p className="shrink-0 text-right font-extrabold text-ink">{r.lineTotal != null ? inr(r.lineTotal) : <span className="text-sm font-semibold text-ink/55">Price TBD</span>}</p>
                      </div>
                      <p className="mt-1 text-sm text-ink/70">{r.pricePerKg != null ? `${formatPerKg(r.pricePerKg)} / kg` : "Price on request"}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-4 pt-3">
                        <div className="inline-flex items-center overflow-hidden rounded-lg border border-black/15">
                          <button aria-label="Decrease" onClick={() => cart.set(r.id, Math.max(1, r.qty - 10))} className="flex h-9 w-9 items-center justify-center hover:bg-leaf/10"><Minus className="size-4" /></button>
                          <input
                            aria-label="Quantity in kg"
                            inputMode="numeric"
                            value={r.qty}
                            onChange={(e) => cart.set(r.id, Math.min(r.availableKg, Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1)))}
                            className="h-9 w-16 text-center text-sm font-semibold outline-none"
                          />
                          <button aria-label="Increase" onClick={() => cart.set(r.id, Math.min(r.availableKg, r.qty + 10))} className="flex h-9 w-9 items-center justify-center hover:bg-leaf/10"><Plus className="size-4" /></button>
                        </div>
                        <span className="text-sm text-ink/60">kg</span>
                        <button onClick={() => cart.remove(r.id)} className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-red-600 hover:underline"><Trash2 className="size-4" /> Remove</button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <Summary rows={rows} allPriced={allPriced} subtotal={subtotal} totalKg={totalKg} cta={
                <>
                  <Link href="/checkout" className="mt-5 flex h-12 items-center justify-center rounded-xl bg-[#14732b] text-base font-bold text-white hover:bg-[#0f5c22]">Proceed to Checkout</Link>
                  <Link href="/marketplace" className="mt-3 block text-center text-sm font-semibold text-[#14732b] hover:underline">Continue shopping</Link>
                </>
              } />
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
