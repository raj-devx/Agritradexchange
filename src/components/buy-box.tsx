"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Minus, Plus, MessageSquare, ShoppingCart, Check } from "lucide-react";
import { cart } from "@/lib/cart";
import { formatPerKg } from "@/lib/price-match";

export function BuyBox({ id, maxKg, commodity, pricePerKg }: { id: string; maxKg: number; commodity?: string; pricePerKg: number | null }) {
  const router = useRouter();
  const [qty, setQty] = useState(Math.min(100, Math.max(1, maxKg)));
  const [added, setAdded] = useState(false);
  const clamp = (n: number) => Math.min(Math.max(1, Math.round(n) || 1), Math.max(1, maxKg));
  const quoteHref = `/buyers/post-requirement?${new URLSearchParams({ ...(commodity ? { commodity } : {}), qty: String(qty) })}`;

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-5 shadow-[0_6px_24px_-10px_rgba(20,60,30,0.3)] ring-1 ring-black/5">
        <label htmlFor="qty" className="text-sm font-bold text-ink">Quantity (kg)</label>
        <div className="mt-2.5 flex items-center overflow-hidden rounded-xl border border-black/15 bg-white">
          <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => clamp(q - 10))} className="flex h-12 w-14 items-center justify-center text-ink hover:bg-leaf/10">
            <Minus className="size-4" />
          </button>
          <input id="qty" inputMode="numeric" value={qty} onChange={(e) => setQty(clamp(Number(e.target.value.replace(/\D/g, ""))))} className="h-12 w-full min-w-0 text-center text-base font-semibold outline-none" />
          <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => clamp(q + 10))} className="flex h-12 w-14 items-center justify-center text-ink hover:bg-leaf/10">
            <Plus className="size-4" />
          </button>
        </div>
        <p className="mt-2 flex justify-between text-sm text-ink/70">
          <span>{pricePerKg != null ? "Estimated total" : "Price"}</span>
          <b className="text-ink">{pricePerKg != null ? `₹${Math.round(pricePerKg * qty).toLocaleString("en-IN")}` : "Quoted on order"}</b>
        </p>
        {pricePerKg != null && <p className="text-xs text-ink/50">{formatPerKg(pricePerKg)} × {qty.toLocaleString("en-IN")} kg</p>}

        <button
          type="button"
          onClick={() => {
            cart.add(id, qty, maxKg);
            router.push("/checkout");
          }}
          className="mt-4 flex h-12 w-full items-center justify-center rounded-xl bg-[#14732b] text-base font-bold text-white transition-colors hover:bg-[#0f5c22]"
        >
          Buy Now
        </button>
        <button
          type="button"
          onClick={() => {
            cart.add(id, qty, maxKg);
            setAdded(true);
            setTimeout(() => setAdded(false), 2500);
          }}
          className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-xl border-2 border-leaf bg-[#f2faf2] text-base font-bold text-[#14532d] hover:bg-[#e3f3e3]"
        >
          {added ? <Check className="size-4" /> : <ShoppingCart className="size-4" />} {added ? "Added to Cart" : "Add to Cart"}
        </button>
        {added && (
          <p role="status" className="mt-3 text-center text-sm font-semibold text-[#14532d]">
            <Link href="/cart" className="underline">View cart</Link>
          </p>
        )}
        <p className="mt-3 text-center text-xs text-ink/50">No payment now — we confirm availability and send an invoice.</p>
      </div>

      <Link href={quoteHref} className="flex h-12 items-center justify-center rounded-2xl bg-white text-sm font-bold text-[#14532d] shadow-[0_6px_24px_-10px_rgba(20,60,30,0.3)] ring-1 ring-black/5 hover:bg-leaf/5">
        Need a bulk quote? Request Quote
      </Link>
      <Link href="/contact" className="flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-white text-base font-bold text-ink shadow-[0_6px_24px_-10px_rgba(20,60,30,0.3)] ring-1 ring-black/5 transition-colors hover:bg-leaf/5">
        <span className="flex size-7 items-center justify-center rounded-md bg-sky-100 text-sky-700">
          <MessageSquare className="size-4" />
        </span>
        Contact Seller
      </Link>
    </div>
  );
}
