"use client";

import { CropArt } from "@/components/crop-art";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { ButtonLink } from "@/components/ui/button";
import { BlogCard } from "@/components/blog-card";
import { CATEGORIES } from "@/lib/commodities";
import { CROPS } from "@/lib/crop-index";
import { getCommodityDetail } from "@/lib/commodity-data";
import { POSTS } from "@/lib/blog";
import { HOME_FAQ } from "@/lib/home-faq";
import { useSiteT } from "@/lib/use-t";
import { useLang } from "@/components/language-provider";

const TILE_TINTS = [
  "from-leaf/15 to-leaf/5 ring-leaf/20",
  "from-gold/25 to-gold/5 ring-gold/30",
  "from-brand/15 to-brand/5 ring-brand/20",
  "from-terracotta/20 to-terracotta/5 ring-terracotta/25",
  "from-spice/20 to-spice/5 ring-spice/25",
  "from-leaf/15 to-gold/10 ring-leaf/20",
];

export function CategoryStrip() {
  const t = useSiteT();
  const { lang } = useLang();
  return (
    <section className="pb-4 pt-2">
      <Container>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl text-brand sm:text-3xl">{t.home_shopByCat}</h2>
            <p className="mt-1 text-sm text-ink/60">{t.home_shopByCatSub}</p>
          </div>
        </div>
        <Reveal className="grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-6">
          {CATEGORIES.map((c, i) => (
            <SpotlightCard
              key={c.key}
              href={`/commodities/category/${c.key}`}
              className="group block rounded-2xl border border-black/5 bg-white p-2.5 text-left shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
            >
              <CropArt slug="" categoryKey={c.key} label={c.label} className="w-full rounded-xl transition-transform duration-500 group-hover:scale-[1.03]" />
              <p className="mt-3 px-1 text-[0.85rem] font-bold leading-tight text-ink sm:text-[0.95rem]">
                {lang === "gu" ? c.gujarati : c.label}
              </p>
              <p className="mt-1 line-clamp-2 px-1 pb-1 text-[11px] leading-snug text-ink/55 sm:text-xs">{c.crops.slice(0, 3).map((x) => x.en.replace(/\s*\(.*?\)/g, "")).join(", ")}</p>
            </SpotlightCard>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

const POPULAR = ["groundnut", "cumin", "raw-cotton", "turmeric", "sesame-seed", "chana", "coriander", "castor-seed"];

export function PopularCommodities() {
  const t = useSiteT();
  const crops = POPULAR.map((s) => CROPS.find((c) => c.slug === s)).filter(Boolean) as typeof CROPS;
  return (
    <section className="py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl text-brand sm:text-4xl">{t.home_popular}</h2>
            <p className="mt-2 max-w-xl text-ink/65">{t.home_popularSub}</p>
          </div>
          <ButtonLink href="/commodities" variant="ghost">
            {t.home_viewAll} <ArrowRight className="size-4" />
          </ButtonLink>
        </div>
        <Reveal className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {crops.map((c) => {
            const d = getCommodityDetail(c.slug);
            return (
              <div
                key={c.slug}
                className="group gborder flex flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
              >
                <Link href={`/commodities/${c.slug}`} className="block p-4 sm:p-5">
                  <div className="relative overflow-hidden rounded-xl">
                    <CropArt slug={c.slug} categoryKey={c.categoryKey} label={c.name} className="w-full transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-ink/60 shadow-sm">
                      {c.categoryLabel}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-brand sm:text-lg">{c.name}</h3>
                  <p className="text-xs text-ink/45">{c.gu}</p>
                  {d && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {d.regions.slice(0, 2).map((r) => (
                        <span key={r} className="max-w-full truncate rounded-full bg-leaf/10 px-2 py-0.5 text-[10px] font-semibold text-leaf-600">
                          {r.split("(")[0].replace(/\s+(and|&)\s+.*$/i, "").trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
                <div className="mt-auto grid grid-cols-2 gap-2 border-t border-black/5 p-3 sm:p-4">
                  <Link
                    href="/buyers/post-requirement"
                    className="rounded-xl bg-brand px-2 py-2 text-center text-xs font-bold text-white transition-all hover:bg-brand-600 active:scale-95 sm:text-sm"
                  >
                    {t.home_quote}
                  </Link>
                  <Link
                    href="/register/farmer"
                    className="rounded-xl border border-leaf bg-white px-2 py-2 text-center text-xs font-bold text-leaf transition-all hover:bg-leaf hover:text-white active:scale-95 sm:text-sm"
                  >
                    {t.home_sellThis}
                  </Link>
                </div>
              </div>
            );
          })}
        </Reveal>
      </Container>
    </section>
  );
}

export function HomeBlog() {
  const t = useSiteT();
  const posts = POSTS.slice(0, 3);
  if (posts.length === 0) return null;
  return (
    <section className="bg-cream py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="ornament text-xs font-bold uppercase tracking-[0.2em] text-leaf">{t.home_blogEyebrow}</p>
            <h2 className="mt-3 text-3xl text-brand sm:text-4xl">{t.home_blogTitle}</h2>
          </div>
          <ButtonLink href="/blog" variant="ghost">
            {t.home_blogCta} <ArrowRight className="size-4" />
          </ButtonLink>
        </div>
        <Reveal className="mt-10 grid gap-5 md:grid-cols-3">
          {posts.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

export function HomeFaq() {
  const t = useSiteT();
  return (
    <section className="py-20">
      <Container className="max-w-3xl">
        <div className="text-center">
          <p className="ornament text-xs font-bold uppercase tracking-[0.2em] text-leaf">{t.home_faqEyebrow}</p>
          <h2 className="mt-3 text-3xl text-brand sm:text-4xl">{t.home_faqTitle}</h2>
        </div>
        <Reveal className="mt-10 space-y-3">
          {HOME_FAQ.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-black/5 bg-white shadow-[var(--shadow-soft)] transition-shadow open:shadow-[var(--shadow-lift)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-[0.95rem] font-bold text-brand [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown className="size-5 shrink-0 text-leaf transition-transform duration-300 group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-ink/70">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
