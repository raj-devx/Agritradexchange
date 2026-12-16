"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/container";
import { cart } from "@/lib/cart";
import { useCartRows, inr } from "@/components/cart-data";
import { Summary } from "@/components/cart-view";

const field = "mt-1.5 w-full rounded-xl border border-black/15 bg-white px-4 py-3 text-sm outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/25";

export function CheckoutView() {
  const { rows, loading, allPriced, subtotal, totalKg } = useCartRows();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ orderNo: string; total: number | null; memberId?: string } | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const f = new FormData(e.currentTarget);
    setBusy(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerName: f.get("buyerName"),
          company: f.get("company"),
          mobile: f.get("mobile"),
          email: f.get("email"),
          deliveryAddress: f.get("deliveryAddress"),
          notes: f.get("notes"),
          items: rows.map((r) => ({ id: r.id, qty: r.qty })),
        }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) {
        setError(j.error ?? "Could not place your order. Please try again.");
        return;
      }
      cart.clear();
      setDone({ orderNo: j.orderNo, total: j.totalAmount ?? null, memberId: j.memberId });
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-[75vh] bg-gradient-to-b from-[#eef2ee] to-[#f8faf8]">
      <section className="pb-16 pt-8">
        <Container>
          <h1 className="text-3xl font-extrabold text-ink sm:text-4xl">Checkout</h1>
          {done ? (
            <div className="mx-auto mt-8 max-w-xl rounded-2xl bg-white p-10 text-center shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] ring-1 ring-black/5">
              <CheckCircle2 className="mx-auto size-12 text-leaf" />
              <h2 className="mt-3 text-2xl font-extrabold text-ink">Order placed</h2>
              <p className="mt-2 text-ink/70">Reference <b className="font-mono text-ink">{done.orderNo}</b></p>
              {done.memberId && <p className="mt-1 text-sm text-ink/70">Your Buyer ID <b className="font-mono text-brand">{done.memberId}</b></p>}
              <p className="mt-3 text-sm text-ink/65">
                {done.total != null ? `Order value ${inr(done.total)}. ` : "Final price will be confirmed. "}
                Our team will confirm availability and send an invoice — no payment has been taken.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link href="/marketplace" className="rounded-xl bg-[#14732b] px-6 py-3 text-sm font-bold text-white hover:bg-[#0f5c22]">Continue shopping</Link>
                <Link href="/buyer/login" className="rounded-xl border-2 border-leaf px-6 py-3 text-sm font-bold text-[#14532d] hover:bg-leaf/5">Track in dashboard</Link>
              </div>
            </div>
          ) : loading ? (
            <p className="mt-8 text-ink/60">Loading…</p>
          ) : rows.length === 0 ? (
            <div className="mt-8 rounded-2xl bg-white p-12 text-center ring-1 ring-black/5">
              <p className="text-lg font-bold text-ink">Nothing to check out</p>
              <Link href="/marketplace" className="mt-4 inline-flex rounded-xl bg-[#14732b] px-6 py-3 text-sm font-bold text-white">Browse Marketplace</Link>
            </div>
          ) : (
            <form onSubmit={submit} className="mt-6 grid gap-6 lg:grid-cols-[1fr_22rem]">
              <div className="space-y-5 rounded-2xl bg-white p-6 shadow-[0_6px_24px_-10px_rgba(20,60,30,0.25)] ring-1 ring-black/5">
                <h2 className="text-lg font-extrabold text-ink">Delivery &amp; contact details</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-sm font-semibold">Full name<input name="buyerName" required minLength={2} autoComplete="name" className={field} /></label>
                  <label className="text-sm font-semibold">Company <span className="font-normal text-ink/50">(optional)</span><input name="company" autoComplete="organization" className={field} /></label>
                  <label className="text-sm font-semibold">Mobile<input name="mobile" required inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} autoComplete="tel-national" placeholder="10-digit number" className={field} /></label>
                  <label className="text-sm font-semibold">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
                </div>
                <label className="block text-sm font-semibold">Delivery address<textarea name="deliveryAddress" required minLength={8} rows={3} autoComplete="street-address" className={field} /></label>
                <label className="block text-sm font-semibold">Notes <span className="font-normal text-ink/50">(optional)</span><textarea name="notes" rows={2} maxLength={500} className={field} /></label>
                {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
                <p className="text-xs text-ink/55">By placing this order you ask us to reserve the lots below. It is a request, not a payment — we confirm availability and price before invoicing.</p>
              </div>
              <Summary rows={rows} allPriced={allPriced} subtotal={subtotal} totalKg={totalKg} cta={
                <>
                  <button disabled={busy} className="mt-5 flex h-12 w-full items-center justify-center rounded-xl bg-[#14732b] text-base font-bold text-white hover:bg-[#0f5c22] disabled:opacity-60">{busy ? "Placing order…" : "Place Order"}</button>
                  <Link href="/cart" className="mt-3 block text-center text-sm font-semibold text-[#14732b] hover:underline">Edit cart</Link>
                </>
              } />
            </form>
          )}
        </Container>
      </section>
    </div>
  );
}
