"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { cn } from "@/lib/cn";
import { farmerLogout } from "@/app/(public)/farmer/actions";
import { buyerLogout } from "@/app/(public)/buyer/actions";

type Account = { role: "farmer" | "buyer"; memberId: string | null };

/** Logged-in accounts for the header; null while loading. */
export function useAccounts(): Account[] | null {
  const pathname = usePathname();
  const [accounts, setAccounts] = useState<Account[] | null>(null);
  useEffect(() => {
    let live = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => live && setAccounts(Array.isArray(d.accounts) ? d.accounts : []))
      .catch(() => live && setAccounts([]));
    return () => {
      live = false;
    };
  }, [pathname]);
  return accounts;
}

const META = {
  farmer: { label: "Farmer", href: "/farmer/dashboard", logout: farmerLogout },
  buyer: { label: "Buyer", href: "/buyer/dashboard", logout: buyerLogout },
} as const;

/** Desktop dropdown shown instead of Log In / Register once someone is logged in. */
export function AccountMenu({ accounts, light }: { accounts: Account[]; light?: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  const first = accounts[0];

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={cn(
          "inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors",
          light ? "border-white/80 text-white hover:bg-white/15" : "border-ink/25 text-ink hover:border-leaf hover:text-leaf",
        )}
      >
        <UserRound className="size-4" />
        <span>My account</span>
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-64 rounded-2xl border border-black/5 bg-white p-2 shadow-xl">
          {accounts.map((a) => (
            <div key={a.role} className="border-b border-black/5 pb-2 last:border-0 last:pb-0">
              <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-ink/45">
                {META[a.role].label}
                {a.memberId && <span className="ml-1.5 font-mono normal-case tracking-normal text-brand">{a.memberId}</span>}
              </p>
              <Link href={META[a.role].href} onClick={() => setOpen(false)} className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink hover:bg-leaf/10">
                <LayoutDashboard className="size-4 text-leaf" /> Dashboard
              </Link>
              <form action={META[a.role].logout}>
                <button type="submit" className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-ink/75 hover:bg-red-50 hover:text-red-700">
                  <LogOut className="size-4" /> Log out{accounts.length > 1 ? ` (${META[a.role].label})` : ""}
                </button>
              </form>
            </div>
          ))}
        </div>
      )}
      <span className="sr-only">{first.role} account menu</span>
    </div>
  );
}

/** Mobile menu block: dashboard + logout links per logged-in account. */
export function AccountMobile({ accounts, onNavigate }: { accounts: Account[]; onNavigate: () => void }) {
  return (
    <div className="mt-3 space-y-2">
      {accounts.map((a) => (
        <div key={a.role} className="rounded-xl border border-leaf/25 bg-leaf/5 p-3">
          <p className="text-[11px] font-bold uppercase tracking-wider text-ink/50">
            {META[a.role].label} {a.memberId && <span className="font-mono normal-case tracking-normal text-brand">{a.memberId}</span>}
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link href={META[a.role].href} onClick={onNavigate} className="rounded-lg bg-leaf px-4 py-2.5 text-center text-sm font-semibold text-white">Dashboard</Link>
            <form action={META[a.role].logout}>
              <button type="submit" className="w-full rounded-lg border border-ink/25 px-4 py-2.5 text-center text-sm font-semibold text-ink">Log out</button>
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
