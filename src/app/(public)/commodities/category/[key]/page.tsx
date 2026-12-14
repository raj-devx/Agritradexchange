import { FaqList } from "@/components/faq-list";
import type { Metadata } from "next";
import { HERO, HERO_BY_CATEGORY } from "@/lib/heroes";
import { CropArt } from "@/components/crop-art";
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

function categoryFaqs(label: string, names: string[]) {
  const l = label.toLowerCase();
  return [
    { q: `Which ${l} can I source through ${SITE_NAME}?`, a: `Our ${l} range includes ${names.join(", ")}. If you need a variety or grade that is not listed, post a requirement and we will try to find growers who can supply it.` },
    { q: `How do I buy ${l} in bulk?`, a: `Post a buying requirement with the crop, quantity, grade and delivery location. Our procurement team validates it and matches it with inspected farmer supply.` },
    { q: `How is quality checked?`, a: `A field agent visits the farmer, takes a sample and records grade, moisture (where relevant) and assessed quantity before an offer is shared.` },
    { q: `Can farmers list their ${l} here?`, a: `Yes. Registration is free: submit your crop, quantity and location, and an agent will follow up for inspection.` },
  ];
}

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
  const faqs = categoryFaqs(cat.label, crops.map((c) => c.name));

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
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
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
      <PageHeader image={HERO_BY_CATEGORY[key]} eyebrow={`${cat.emoji} ${cat.label} · ${cat.gujarati}`} title={SEO[key]?.title ?? cat.label} subtitle={SEO[key]?.desc ?? cat.description} />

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
                    <CropArt slug={c.slug} categoryKey={c.categoryKey} label={c.name} className="w-28 rounded-lg" />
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

          <div className="mt-14 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <h2 className="text-2xl text-brand sm:text-3xl">Buy {cat.label.toLowerCase()} in bulk from India</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-ink/75">
                <p>
                  {SITE_NAME} helps buyers source {cat.label.toLowerCase()} directly from farmers in Gujarat and other Indian
                  growing regions. {cat.description} The range covers {crops.map((c) => c.name).join(", ")}.
                </p>
                <p>
                  Every farmer lot goes through registration and an agent inspection, so offers are based on checked grade and
                  assessed quantity rather than guesses. Open any crop above for its season, growing regions, grades,
                  packaging and quality checks, or{" "}
                  <Link href="/buyers/post-requirement" className="font-semibold text-brand hover:underline">post a requirement</Link>{" "}
                  and let our team match supply. You can also see{" "}
                  <Link href={`/marketplace?q=${encodeURIComponent(cat.label)}`} className="font-semibold text-brand hover:underline">available lots</Link>,{" "}
                  <Link href="/market-insights" className="font-semibold text-brand hover:underline">mandi price trends</Link>{" "}
                  and <Link href="/how-it-works" className="font-semibold text-brand hover:underline">how the process works</Link>.
                </p>
              </div>
            </div>
            <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[var(--shadow-soft)]">
              <table className="w-full text-left text-sm">
                <caption className="sr-only">{cat.label} at a glance</caption>
                <thead className="bg-cream text-xs uppercase tracking-wider text-ink/50">
                  <tr><th className="px-4 py-3">Crop</th><th className="px-4 py-3">Season</th></tr>
                </thead>
                <tbody className="divide-y divide-black/5">
                  {crops.map((c) => {
                    const d = getCommodityDetail(c.slug);
                    return (
                      <tr key={c.slug}>
                        <td className="px-4 py-2.5 font-semibold text-brand"><Link href={`/commodities/${c.slug}`} className="hover:underline">{c.name}</Link></td>
                        <td className="px-4 py-2.5 text-ink/65">{d?.season ? d.season.split(/[.;]/)[0] : "Varies by region"}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="text-2xl text-brand sm:text-3xl">{cat.label}: frequently asked questions</h2>
            <div className="mt-5">
              <FaqList faqs={faqs} />
            </div>
          </div>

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
