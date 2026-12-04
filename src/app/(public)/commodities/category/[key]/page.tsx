import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CATEGORIES } from "@/lib/commodities";
import { CROPS } from "@/lib/crop-index";
import { getCommodityDetail } from "@/lib/commodity-data";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { SpotlightCard } from "@/components/spotlight-card";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";

export const instant = false;

const SEO: Record<string, { title: string; desc: string; keywords: string[] }> = {
  grains: {
    title: "Buy Grains in Bulk from India",
    desc: "Source wheat (domestic), rice, maize, millets and other grains in bulk from Indian farms. Quality-checked supply, grades, packaging and sourcing guides.",
    keywords: ["buy grains in bulk India", "bulk rice suppliers India", "maize suppliers Gujarat", "millet bajra jowar bulk"],
  },
  oilseeds: {
    title: "Oilseeds Suppliers India — Groundnut, Sesame, Castor & More",
    desc: "Source groundnut, soybean, mustard, sesame, castor and other oilseeds in bulk from Gujarat and India. Grades, season and quality guides for buyers.",
    keywords: ["oilseeds suppliers India", "groundnut suppliers Gujarat", "sesame seed exporters India", "castor seed bulk"],
  },
  fiber: {
    title: "Raw Cotton, Cottonseed & Fibre Crops — Bulk Sourcing India",
    desc: "Raw cotton (kapas), cotton bales, cottonseed and cottonseed oil cake sourcing from Gujarat and India. Quality checks, season and buyer guides.",
    keywords: ["raw cotton suppliers Gujarat", "kapas bulk buyers", "cottonseed suppliers India", "cotton bales India"],
  },
  spices: {
    title: "Buy Spices in Bulk from India — Cumin, Turmeric, Coriander & More",
    desc: "Bulk spices from India: cumin (jeera), turmeric, coriander, chilli, pepper, cardamom, fennel and fenugreek. Quality, packaging and sourcing guides.",
    keywords: ["buy spices in bulk India", "jeera cumin suppliers Gujarat", "turmeric bulk suppliers", "coriander dhana bulk"],
  },
  pulses: {
    title: "Pulses Suppliers India — Chana, Toor, Moong, Urad & Masoor",
    desc: "Source chana, toor, moong, urad and masoor pulses in bulk from Indian farms. Grades, moisture, packaging and buyer sourcing guides.",
    keywords: ["pulses suppliers India", "bulk chana toor moong urad", "dal wholesale suppliers", "buy pulses in bulk"],
  },
  commercial: {
    title: "Commercial & Regulated Crops — Sugar, Jaggery & Tobacco (India)",
    desc: "Sugar, jaggery and regulated commodity categories handled under applicable compliance. Overview and sourcing information for buyers.",
    keywords: ["jaggery suppliers India", "sugar bulk buyers India", "commercial crops sourcing India"],
  },
};

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ key: c.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ key: string }> }): Promise<Metadata> {
  const { key } = await params;
  const cat = CATEGORIES.find((c) => c.key === key);
  if (!cat) return {};
  const seo = SEO[key];
  return {
    title: seo?.title ?? `${cat.label} — Bulk Sourcing`,
    description: seo?.desc ?? cat.description,
    keywords: seo?.keywords,
    alternates: { canonical: `/commodities/category/${key}` },
    openGraph: { title: seo?.title ?? cat.label, description: seo?.desc ?? cat.description, url: `/commodities/category/${key}` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const cat = CATEGORIES.find((c) => c.key === key);
  if (!cat) notFound();
  const crops = CROPS.filter((c) => c.categoryKey === key);
  const others = CATEGORIES.filter((c) => c.key !== key);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Commodities", item: absoluteUrl("/commodities") },
              { "@type": "ListItem", position: 3, name: cat.label, item: absoluteUrl(`/commodities/category/${key}`) },
            ],
          },
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${cat.label} — ${SITE_NAME}`,
            itemListElement: crops.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: c.name,
              url: absoluteUrl(`/commodities/${c.slug}`),
            })),
          },
        ]}
      />
      <PageHeader eyebrow={`${cat.emoji} ${cat.label} · ${cat.gujarati}`} title={SEO[key]?.title ?? cat.label} subtitle={SEO[key]?.desc ?? cat.description} />

      <section className="py-16">
        <Container>
          {cat.note && (
            <p className="mb-6 rounded-xl border border-gold/30 bg-gold/10 px-4 py-3 text-sm text-ink/70">{cat.note}</p>
          )}
          <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {crops.map((c) => {
              const d = getCommodityDetail(c.slug);
              return (
                <SpotlightCard
                  key={c.slug}
                  href={`/commodities/${c.slug}`}
                  className="group gborder block rounded-3xl border border-black/5 bg-white p-6 shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-cream text-3xl ring-1 ring-black/5 transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110">
                      {c.emoji}
                    </span>
                    <span className="rounded-full bg-cream px-2.5 py-0.5 text-xs font-medium text-ink/50">{c.gu}</span>
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-brand">{c.name}</h2>
                  <p className="mt-1.5 line-clamp-3 text-sm text-ink/65">
                    {d?.overview[0] ?? cat.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-leaf">
                    View sourcing guide <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </SpotlightCard>
              );
            })}
          </Reveal>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/buyers/post-requirement" size="lg">
              Post a buying requirement
            </ButtonLink>
            <ButtonLink href="/register/farmer" variant="gold" size="lg">
              Register your produce
            </ButtonLink>
          </div>

          <div className="mt-14 border-t border-black/5 pt-8">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink/40">Browse other categories</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {others.map((o) => (
                <Link
                  key={o.key}
                  href={`/commodities/category/${o.key}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-sm font-medium text-ink/70 transition-colors hover:border-leaf/40 hover:text-brand"
                >
                  <span>{o.emoji}</span> {o.label}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
