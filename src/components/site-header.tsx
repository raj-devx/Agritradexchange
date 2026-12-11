"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ArrowUpRight, LayoutGrid, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND, NAV_LINKS } from "@/lib/brand";
import { CATEGORIES } from "@/lib/commodities";
import { cropSlug } from "@/lib/crop-index";
import { Container } from "@/components/container";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/language-switcher";
import { HeaderSearch } from "@/components/header-search";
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

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const t = useSiteT();
  const { lang } = useLang();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(false);
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navItems = NAV_LINKS.map((link, i) => ({
    ...link,
    label: t[NAV_KEYS[i]],
  }));
  const stripItems = navItems.filter((n) => STRIP_HREFS.includes(n.href));
  const utilItems = navItems.filter((n) => UTIL_HREFS.includes(n.href));
  const catLabel = (c: (typeof CATEGORIES)[number]) => (lang === "gu" ? c.gujarati : c.label);
  const catShort = (c: (typeof CATEGORIES)[number]) =>
    lang === "gu" ? c.gujarati : c.label.replace(/ Crops| & Regulated/g, "");

  return (
    <header className="relative z-50">
      {/* Utility strip */}
      <div className="hidden bg-gradient-to-r from-brand via-brand-600 to-brand text-cream md:block">
        <Container className="flex h-9 items-center justify-between text-xs">
          <p className="text-cream/70">
            {t.nav_strip}{" "}
            <span className="text-cream/90">{t.nav_stripBold}</span>
          </p>
          <div className="flex items-center gap-5 text-cream/80">
            <span className="hidden items-center gap-4 xl:flex">
              {utilItems.map((u) => (
                <Link key={u.href} href={u.href} className="transition-colors hover:text-white">
                  {u.label}
                </Link>
              ))}
            </span>
            <span className="hidden text-cream/30 xl:inline">|</span>
            <a
              href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone className="size-3.5 text-gold" /> {BRAND.phone}
            </a>
            <span className="hidden text-cream/30 lg:inline">|</span>
            <a
              href={`mailto:${BRAND.email}`}
              className="hidden transition-colors hover:text-white lg:inline"
            >
              {BRAND.email}
            </a>
          </div>
        </Container>
      </div>

      {/* Sticky shell */}
      <div
        className={cn(
          "sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-500",
          scrolled
            ? "border-black/[0.06] bg-white/90 shadow-[0_8px_30px_-12px_rgba(70,45,20,0.25)]"
            : "border-transparent bg-white/95",
        )}
      >
        {/* Row 1: logo · search · actions */}
        <Container
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-500",
            scrolled ? "h-14" : "h-16",
          )}
        >
          <Logo onClick={() => setOpen(false)} />

          <HeaderSearch className="hidden max-w-xl flex-1 lg:block" />

          <div className="hidden items-center gap-2 xl:flex">
            <LanguageSwitcher />
            <Link
              href="/buyer/login"
              className="rounded-xl px-3 py-2 text-sm font-medium text-ink/65 transition-colors hover:bg-cream hover:text-brand"
            >
              {t.nav_signIn}
            </Link>
            <Link
              href="/buyers/post-requirement"
              className="rounded-xl border border-brand/20 px-4 py-2.5 text-sm font-semibold text-brand transition-all hover:border-brand/40 hover:bg-brand/5"
            >
              {t.nav_postReq}
            </Link>
            <Link
              href="/register/farmer"
              className="btn-shine inline-flex items-center gap-1.5 rounded-xl bg-leaf px-5 py-2.5 text-sm font-bold text-white shadow-[0_4px_14px_-4px_rgba(27,143,67,0.6)] hover:bg-leaf-600"
            >
              {t.nav_listProduce} <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-xl border border-black/10 text-brand transition-colors hover:bg-cream xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </Container>

        {/* Mobile / tablet: search under the logo */}
        <Container className="pb-3 lg:hidden">
          <HeaderSearch />
        </Container>

        {/* Row 2 (desktop): categories + secondary links */}
        <div
          className="relative hidden border-t border-black/5 bg-white/70 xl:block"
          onMouseLeave={() => setMega(false)}
        >
          <Container className="flex h-11 items-center gap-1">
            <button
              type="button"
              onMouseEnter={() => setMega(true)}
              onClick={() => setMega((v) => !v)}
              aria-expanded={mega}
              className={cn(
                "mr-2 inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-1.5 text-sm font-bold transition-all",
                mega ? "bg-brand text-white shadow-md" : "bg-brand/[0.07] text-brand hover:bg-brand/10",
              )}
            >
              <LayoutGrid className="size-4" />
              {t.nav_allCategories}
              <ChevronDown className={cn("size-3.5 transition-transform duration-300", mega && "rotate-180")} />
            </button>

            {CATEGORIES.map((c) => (
              <Link
                key={c.key}
                href={`/commodities/category/${c.key}`}
                onMouseEnter={() => setMega(false)}
                className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[0.82rem] font-medium text-ink/70 transition-colors hover:bg-cream hover:text-brand"
              >
                <span className="transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125">
                  {c.emoji}
                </span>
                {catShort(c)}
              </Link>
            ))}

            <div className="ml-auto flex items-center">
              {stripItems.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "relative whitespace-nowrap rounded-full px-3 py-1.5 text-[0.82rem] font-medium transition-colors",
                      active ? "text-brand" : "text-ink/60 hover:text-brand",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-brand/[0.07] ring-1 ring-brand/10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </Container>

          {/* Mega menu */}
          <AnimatePresence>
            {mega && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-0 top-full z-50 border-y border-black/5 bg-white shadow-[0_30px_60px_-20px_rgba(70,45,20,0.35)]"
              >
                <Container className="grid gap-x-6 gap-y-6 py-7 md:grid-cols-3 xl:grid-cols-6">
                  {CATEGORIES.map((c) => (
                    <div key={c.key}>
                      <Link
                        href={`/commodities/category/${c.key}`}
                        className="flex items-center gap-2 font-display text-sm font-bold text-brand hover:text-leaf"
                      >
                        <span className="flex size-8 items-center justify-center rounded-lg bg-cream text-lg">
                          {c.emoji}
                        </span>
                        {catLabel(c)}
                      </Link>
                      <ul className="mt-3 space-y-1.5 border-l border-gold/40 pl-3">
                        {c.crops.slice(0, 6).map((crop) => (
                          <li key={crop.en}>
                            <Link
                              href={`/commodities/${cropSlug(crop.en)}`}
                              className="text-[0.8rem] text-ink/65 transition-colors hover:text-leaf"
                            >
                              {lang === "gu" ? crop.gu : crop.en.replace(/\s*\(.*?\)\s*/g, " ").trim()}
                            </Link>
                          </li>
                        ))}
                        {c.crops.length > 6 && (
                          <li>
                            <Link
                              href={`/commodities/category/${c.key}`}
                              className="text-[0.75rem] font-semibold text-leaf"
                            >
                              +{c.crops.length - 6} →
                            </Link>
                          </li>
                        )}
                      </ul>
                    </div>
                  ))}
                </Container>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Mobile: category chips */}
        <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-black/5 px-4 py-2 xl:hidden">
          {CATEGORIES.map((c) => (
            <Link
              key={c.key}
              href={`/commodities/category/${c.key}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-semibold text-ink/70 transition-colors active:bg-cream"
            >
              <span>{c.emoji}</span>
              {catLabel(c)}
            </Link>
          ))}
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-black/5 bg-white xl:hidden"
            >
              <Container className="flex flex-col py-3">
                {navItems.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "block rounded-r-lg border-l-2 py-2.5 pl-3 text-sm font-medium transition-colors",
                        isActive(link.href)
                          ? "border-gold bg-cream text-brand"
                          : "border-transparent text-ink/80 hover:bg-cream hover:text-brand",
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="mt-3 flex items-center justify-center border-t border-black/5 pt-3 pb-2">
                  <LanguageSwitcher />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/buyer/login"
                    onClick={() => setOpen(false)}
                    className="rounded-xl border border-brand/20 px-4 py-2.5 text-center text-sm font-semibold text-brand transition-colors hover:bg-cream"
                  >
                    {t.nav_signIn}
                  </Link>
                  <Link
                    href="/register/farmer"
                    onClick={() => setOpen(false)}
                    className="rounded-xl bg-leaf px-4 py-2.5 text-center text-sm font-bold text-white transition-colors hover:bg-leaf-600"
                  >
                    {t.nav_listProduce}
                  </Link>
                </div>
              </Container>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
