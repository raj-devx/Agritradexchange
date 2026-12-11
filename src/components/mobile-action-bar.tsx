"use client";

import Link from "next/link";
import { Phone, Sprout, ClipboardList } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useSiteT } from "@/lib/use-t";

export function MobileActionBar() {
  const t = useSiteT();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/90 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-10px_30px_-12px_rgba(70,45,20,0.25)] backdrop-blur-xl md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
          aria-label={t.nav_call}
          className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-brand/15 text-brand transition-transform active:scale-95"
        >
          <Phone className="size-5" />
        </a>
        <Link
          href="/buyers/post-requirement"
          className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-brand/20 text-sm font-semibold text-brand transition-transform active:scale-95"
        >
          <ClipboardList className="size-4" /> {t.nav_postReq}
        </Link>
        <Link
          href="/register/farmer"
          className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-gold-400 to-gold text-sm font-bold text-ink shadow-[0_6px_16px_-6px_rgba(226,162,51,0.9)] transition-transform active:scale-95"
        >
          <Sprout className="size-4" /> {t.nav_listProduce}
        </Link>
      </div>
    </div>
  );
}
