"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, ShoppingCart } from "lucide-react";
import { cart } from "@/lib/cart";
import { cn } from "@/lib/cn";

/** Adds a lot to the cart (quantity in kg). Defaults to 10 kg, capped at what is available. */
export function AddToCartButton({ id, maxKg, qty = 10, className }: { id: string; maxKg: number; qty?: number; className?: string }) {
  const [added, setAdded] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        cart.add(id, Math.min(qty, maxKg), maxKg);
        setAdded(true);
        setTimeout(() => setAdded(false), 2200);
      }}
      className={cn("inline-flex items-center justify-center gap-2 rounded-xl bg-[#dff0df] px-3 py-3 text-sm font-bold text-[#14532d] transition-colors hover:bg-[#cfe8cf]", className)}
    >
      {added ? <Check className="size-4" /> : <ShoppingCart className="size-4" />}
      {added ? "Added" : "Add to Cart"}
    </button>
  );
}

export function CartAddedNote({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <p role="status" className="mt-3 flex items-center justify-between rounded-lg bg-[#e8f5e8] px-3 py-2 text-sm font-semibold text-[#14532d]">
      <span className="inline-flex items-center gap-1.5"><Check className="size-4" /> Added to cart</span>
      <Link href="/cart" className="underline">View cart</Link>
    </p>
  );
}
