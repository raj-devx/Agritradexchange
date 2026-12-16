"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Bell, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND, NAV_LINKS } from "@/lib/brand";
import { CATEGORIES } from "@/lib/commodities";
import { cropSlug } from "@/lib/crop-index";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { AccountMenu, AccountMobile, useAccounts } from "@/components/account-menu";
import { LanguageSwitcher } from "@/components/language-switcher";
import { HeaderSearch } from "@/components/header-search";
import { CartLink } from "@/components/cart-link";
import { useSiteT } from "@/lib/use-t";
import { useLang } from "@/components/language-provider";
import { cn } from "@/lib/cn";

const NAV_KEYS = [
  "nav_home",
  "nav_forFarmers",
  "nav_forBuyers",
  "nav_commodities",
  "nav_howItWorks",
  "nav_about",
  "nav_contact",
  "nav_blog","nav_marketplace","nav_insights",
] as const;

// Secondary links shown on the right of the category strip (Home / Commodities live in the logo + mega menu).
const STRIP_HREFS = ["/marketplace", "/market-insights", "/for-farmers", "/for-buyers"];
const UTIL_HREFS = ["/how-it-works", "/blog", "/about", "/contact"];

type Item = { label: string; href: string };
const SERVICES: Item[] = [
  { label: "For Farmers", href: "/for-farmers" },
  { label: "For Buyers", href: "/for-buyers" },
  { label: "Commodities", href: "/commodities" },
  { label: "How It Works", href: "/how-it-works" },
];
const RESOURCES: Item[] = [
  { label: "Market Insights", href: "/market-insights" },
  { label: "Blog", href: "/blog" },
  { label: "Open Requirements", href: "/requirements" },
  { label: "Contact Us", href: "/contact" },
];

function Dropdown({ label, items, active, light }: { label: string; items: Item[]; active: boolean; light?: boolean }) {
  return (
    <div className="group relative">
      <button
        type="button"
        className={cn(
          "inline-flex items-center gap-1 border-b-2 py-5 text-sm font-medium transition-colors",
          light
            ? active ? "border-white text-white" : "border-transparent text-white/90 hover:text-white"
            : active ? "border-leaf text-ink" : "border-transparent text-ink/75 hover:text-leaf",
        )}
      >
        {label} <ChevronDown className="size-3.5" />
      </button>
      <div className="invisible absolute left-0 top-full z-50 min-w-48 translate-y-1 rounded-xl border border-black/5 bg-white p-2 opacity-0 shadow-xl transition-all group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {items.map((it) => (
          <Link key={it.href} href={it.href} className="block rounded-lg px-3 py-2 text-sm text-ink/80 hover:bg-leaf/10 hover:text-leaf">
            {it.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const overHero =
    ["/", "/marketplace", "/blog"].includes(pathname) ||
    ["/market-insights", "/farmer/dashboard", "/buyer/dashboard", "/about", "/contact", "/for-farmers", "/for-buyers", "/how-it-works", "/commodities", "/register", "/buyers", "/requirements", "/buyer/login", "/farmer/login", "/blog/", "/privacy", "/terms", "/refund-policy", "/farmer-declaration", "/auctions"].some((p) => pathname.startsWith(p));
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    setOpen(false);
    setSearching(false);
  }, [pathname]);

  const accounts = useAccounts();
  const loggedIn = !!accounts && accounts.length > 0;
  const t = overHero && !scrolled && !open; // transparent-over-hero mode
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const inGroup = (items: Item[]) => items.some((i) => isActive(i.href));
  const link = (href: string, label: string, badge?: string) => (
    <Link
      href={href}
      className={cn(
        "border-b-2 py-5 text-sm font-medium transition-colors",
        t
          ? isActive(href) ? "border-white text-white" : "border-transparent text-white/90 hover:text-white"
          : isActive(href) ? "border-leaf text-ink" : "border-transparent text-ink/75 hover:text-leaf",
      )}
    >
      {label}
      {badge && <span className="ml-1.5 rounded-full bg-gold px-1.5 py-0.5 align-middle text-[9px] font-extrabold uppercase tracking-wide text-[#3b2a00]">{badge}</span>}
    </Link>
  );

  return (
    <header
      className={cn(
        "z-50 border-b transition-colors duration-300",
        overHero ? "fixed inset-x-0 top-0" : "sticky top-0",
        t ? "border-transparent bg-gradient-to-b from-black/40 to-transparent" : "border-black/[0.06] bg-white/95 shadow-sm backdrop-blur-xl",
      )}
    >
      <Container className="flex h-16 sm:h-[4.5rem] items-center justify-between gap-6">
        <Logo tone={t ? "light" : "brand"} className="shrink-0" onClick={() => setOpen(false)} />

        <nav className="hidden items-center gap-8 lg:flex">
          {link("/", "Home")}
          {link("/marketplace", "Marketplace")}
          {link("/auctions", "Auctions", "Soon")}
          <Dropdown label="Services" items={SERVICES} active={inGroup(SERVICES)} light={t} />
          <Dropdown label="Resources" items={RESOURCES} active={inGroup(RESOURCES)} light={t} />
          {link("/about", "About")}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {searching ? (
            <div className="w-80">
              <HeaderSearch onDone={() => setSearching(false)} />
            </div>
          ) : (
            <button type="button" aria-label="Search" onClick={() => setSearching(true)} className={cn("rounded-full p-2", t ? "text-white hover:bg-white/15" : "text-ink/70 hover:bg-leaf/10 hover:text-leaf")}>
              <Search className="size-5" />
            </button>
          )}
          <CartLink className={t ? "relative rounded-full p-2 text-white hover:bg-white/15" : undefined} />
          <Link href="/market-insights" aria-label="Market alerts" className={cn("rounded-full p-2", t ? "text-white hover:bg-white/15" : "text-ink/70 hover:bg-leaf/10 hover:text-leaf")}>
            <Bell className="size-5" />
          </Link>
          {loggedIn ? (
            <AccountMenu accounts={accounts} light={t} />
          ) : (
            <>
              <Link href="/buyer/login" className={cn("rounded-lg border px-5 py-2 text-sm font-semibold transition-colors", t ? "border-white/80 text-white hover:bg-white/15" : "border-ink/25 text-ink hover:border-leaf hover:text-leaf")}>
                Log In
              </Link>
              <Link href="/register/farmer" className="rounded-lg bg-leaf px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-leaf-600">
                Register
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-1 lg:hidden">
        <CartLink className={t ? "relative rounded-full p-2 text-white" : undefined} />
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={cn("inline-flex size-10 items-center justify-center rounded-lg border", t ? "border-white/50 text-white" : "border-black/10 text-brand")}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
        </div>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-black/5 bg-white lg:hidden"
          >
            <Container className="flex flex-col py-3">
              <div className="pb-3">
                <HeaderSearch autoFocus={false} onDone={() => setOpen(false)} />
              </div>
              {[{ label: "Home", href: "/" }, { label: "Marketplace", href: "/marketplace" }, { label: "Auctions (coming soon)", href: "/auctions" }, ...SERVICES, ...RESOURCES, { label: "About", href: "/about" }].map((l) => (
                <Link
                  key={l.href + l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={cn("rounded-lg px-3 py-2.5 text-sm font-medium", isActive(l.href) ? "bg-leaf/10 text-leaf" : "text-ink/80 hover:bg-leaf/5")}
                >
                  {l.label}
                </Link>
              ))}
              {loggedIn ? (
                <AccountMobile accounts={accounts} onNavigate={() => setOpen(false)} />
              ) : (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Link href="/buyer/login" className="rounded-lg border border-ink/25 px-4 py-2.5 text-center text-sm font-semibold text-ink">Log In</Link>
                  <Link href="/register/farmer" className="rounded-lg bg-leaf px-4 py-2.5 text-center text-sm font-semibold text-white">Register</Link>
                </div>
              )}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
