"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/cart";

export function CartLink({ className }: { className?: string }) {
  const lines = useCart();
  const n = lines.length;
  return (
    <Link href="/cart" aria-label={`Cart, ${n} item${n === 1 ? "" : "s"}`} className={className ?? "relative rounded-full p-2 text-ink/70 hover:bg-leaf/10 hover:text-leaf"}>
      <ShoppingCart className="size-5" />
      {n > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex min-w-[1.1rem] items-center justify-center rounded-full bg-[#14732b] px-1 text-[10px] font-bold leading-[1.1rem] text-white">{n}</span>
      )}
    </Link>
  );
}
