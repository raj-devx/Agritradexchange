import type { Metadata } from "next";
import { HERO, HERO_BY_CATEGORY } from "@/lib/heroes";
import { CropArt } from "@/components/crop-art";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, MapPin, Info } from "lucide-react";
import { Container } from "@/components/container";
import { Aurora } from "@/components/aurora";
import { Reveal } from "@/components/reveal";
import { Magnetic } from "@/components/magnetic";
import { SpotlightCard } from "@/components/spotlight-card";
import { ButtonLink } from "@/components/ui/button";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { CROPS, getCrop } from "@/lib/crop-index";
import { getCommodityDetail } from "@/lib/commodity-data";
import { LivePriceBox } from "@/components/live-prices";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const instant = false;

export function generateStaticParams() {
  return CROPS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const crop = getCrop(slug);
  if (!crop) return { title: "Commodity not found" };
  const d = getCommodityDetail(slug);
  const title = d?.metaTitle ?? `Buy & Sell ${crop.name} in Bulk — India`;
  const description =
    d?.metaDescription ??
    `${crop.name} (${crop.gu}) sourcing guide: grades, packaging, quality checks and how to sell or buy ${crop.name.toLowerCase()} in bulk through ${SITE_NAME}.`;
  return {
    title,
    description,
    keywords: d?.keywords,
    alternates: { canonical: `/commodities/${slug}` },
    openGraph: { title, description, url: absoluteUrl(`/commodities/${slug}`), type: "website", siteName: SITE_NAME },
  };
}

function Block({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <SpotlightCard
      spot="rgba(104,140,58,0.1)"
      className="rounded-3xl border border-black/5 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-7"
    >
      <h2 className="font-display text-xl font-bold text-brand">{title}</h2>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-sm leading-relaxed text-ink/75">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
            <span>{i}</span>
          </li>
        ))}
      </ul>
    </SpotlightCard>
  );
}

export default async function CommodityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const crop = getCrop(slug);
  if (!crop) notFound();
  const d = getCommodityDetail(slug);
  const url = absoluteUrl(`/commodities/${slug}`);
  const related = CROPS.filter((c) => c.categoryKey === crop.categoryKey && c.slug !== slug).slice(0, 6);

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: d?.metaTitle ?? `${crop.name} sourcing guide`,
      description: d?.metaDescription,
      url,
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Commodities", item: absoluteUrl("/commodities") },
        { "@type": "ListItem", position: 3, name: crop.name, item: url },
      ],
    },
  ];
  if (d?.faqs?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: d.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="grain relative overflow-hidden bg-brand text-cream">
        <Aurora image={HERO_BY_CATEGORY[crop.categoryKey] ?? HERO.spice} eager />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        />
        <Container className="relative z-[1] pb-14 pt-28 sm:pb-20 sm:pt-36">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-cream/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/commodities" className="hover:text-white">Commodities</Link>
            <span className="mx-2">/</span>
            <span className="text-cream/90">{crop.categoryLabel}</span>
          </nav>
          <div className="flex flex-wrap items-center gap-5">
            <CropArt slug={crop.slug} categoryKey={crop.categoryKey} label={crop.name} className="w-40 rounded-xl shadow-[var(--shadow-lift)] sm:w-52" />
            <div>
              <h1 className="animate-fade-up text-4xl text-white sm:text-5xl">{crop.name}</h1>
              <p className="mt-1 animate-fade-up text-lg text-gold" style={{ animationDelay: "80ms" }}>
                {crop.gu}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-cream/75" style={{ animationDelay: "140ms" }}>
            {d?.overview[0] ??
              `A sourcing guide to ${crop.name.toLowerCase()} for Indian farmers and bulk buyers.`}
          </p>
          <div className="mt-8 flex animate-fade-up flex-wrap gap-3" style={{ animationDelay: "220ms" }}>
            <Magnetic>
              <ButtonLink href="/buyers/post-requirement" variant="gold" size="lg">
                Request a quote <ArrowRight className="size-4" />
              </ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink
                href="/register/farmer"
                variant="outline"
                size="lg"
                className="glass border-white/30 text-white hover:bg-white/10"
              >
                Sell this crop
              </ButtonLink>
            </Magnetic>
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0 space-y-6">
            {d?.overview.slice(1).map((p, i) => (
              <p key={i} className="text-lg leading-relaxed text-ink/75">
                {p}
              </p>
            ))}
            {d ? (
              <Reveal className="grid gap-5 sm:grid-cols-2">
                <Block title="Grades & specifications" items={d.grades} />
                <Block title="Packaging" items={d.packaging} />
                <Block title="Common uses" items={d.uses} />
                <Block title="Quality checks" items={d.qualityChecks} />
                <div className="sm:col-span-2">
                  <Block title="Tips for farmers and buyers" items={d.tips} />
                </div>
              </Reveal>
            ) : (
              <p className="rounded-3xl border border-dashed border-black/15 bg-cream/50 p-8 text-sm text-ink/60">
                A detailed guide for {crop.name} is being prepared. You can still register produce or post a
                requirement for it today.
              </p>
            )}

            <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8">
              <h2 className="text-2xl text-brand sm:text-3xl">Buy or sell {crop.name} through {SITE_NAME}</h2>
              <p className="mt-3 leading-relaxed text-ink/75">
                {SITE_NAME} connects {crop.name.toLowerCase()} ({crop.gu}) growers in Gujarat and across India with bulk buyers.
                Farmers register their lot for free, an agent inspects and grades it, and buyers receive a transparent,
                quality-based offer. Buyers can also post a requirement with their quantity and specification and be
                matched with inspected supply.
              </p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-lg font-bold text-brand">For buyers</h3>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink/75">
                    <li>Post a requirement with quantity, grade and delivery location.</li>
                    <li>Our team validates it and shortlists inspected {crop.name.toLowerCase()} lots.</li>
                    <li>Review the sample and offer, then confirm collection and payment terms.</li>
                  </ol>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand">For farmers</h3>
                  <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-ink/75">
                    <li>Register your {crop.name.toLowerCase()} lot with quantity and expected harvest date.</li>
                    <li>An agent visits, samples and grades the produce.</li>
                    <li>Accept the offer and get paid after collection.</li>
                  </ol>
                </div>
              </div>
              <p className="mt-6 text-sm text-ink/70">
                Related:{" "}
                <Link href={`/marketplace?q=${encodeURIComponent(crop.name)}`} className="font-semibold text-brand hover:underline">available {crop.name.toLowerCase()} lots</Link>
                {" · "}
                <Link href="/market-insights" className="font-semibold text-brand hover:underline">mandi price trends</Link>
                {" · "}
                <Link href={`/commodities/category/${crop.categoryKey}`} className="font-semibold text-brand hover:underline">all {crop.categoryLabel.toLowerCase()}</Link>
                {" · "}
                <Link href="/how-it-works" className="font-semibold text-brand hover:underline">how it works</Link>
              </p>
            </div>

            {d && d.faqs.length > 0 && (
              <div>
                <h2 className="text-2xl text-brand sm:text-3xl">{crop.name}: frequently asked questions</h2>
                <div className="mt-5">
                  <FaqList faqs={d.faqs} />
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-5">
            <div className="gborder rounded-3xl bg-white p-6 shadow-[var(--shadow-soft)] lg:sticky lg:top-24">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">At a glance</p>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="flex items-center gap-2 font-semibold text-brand">
                    <span className="flex size-6 items-center justify-center rounded-lg bg-leaf/10">
                      <span className="text-xs">{crop.emoji}</span>
                    </span>
                    Category
                  </dt>
                  <dd className="mt-1 text-ink/70">{crop.categoryLabel}</dd>
                </div>
                {d?.season && (
                  <div>
                    <dt className="flex items-center gap-2 font-semibold text-brand">
                      <CalendarDays className="size-4 text-gold-600" /> Season
                    </dt>
                    <dd className="mt-1 text-ink/70">{d.season}</dd>
                  </div>
                )}
                {d && d.regions.length > 0 && (
                  <div>
                    <dt className="flex items-center gap-2 font-semibold text-brand">
                      <MapPin className="size-4 text-terracotta" /> Key growing regions
                    </dt>
                    <dd className="mt-1 text-ink/70">{d.regions.join(", ")}</dd>
                  </div>
                )}
                <LivePriceBox name={crop.name} />
              </dl>
              <div className="mt-5 grid gap-2">
                <ButtonLink href="/buyers/post-requirement" variant="primary" className="w-full">
                  Request a quote
                </ButtonLink>
                <ButtonLink href="/register/farmer" variant="outline" className="w-full">
                  Sell this crop
                </ButtonLink>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-cream py-16">
          <Container>
            <h2 className="text-2xl text-brand sm:text-3xl">More in {crop.categoryLabel}</h2>
            <Reveal className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <SpotlightCard
                  key={c.slug}
                  href={`/commodities/${c.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-black/5 bg-white px-5 py-4 shadow-sm transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                >
                  <span className="flex items-center gap-3 font-semibold text-brand">
                    <CropArt slug={c.slug} categoryKey={c.categoryKey} label={c.name} className="w-16 rounded-lg" />
                    {c.name}
                  </span>
                  <ArrowRight className="size-4 text-ink/30 transition-all group-hover:translate-x-1 group-hover:text-leaf" />
                </SpotlightCard>
              ))}
            </Reveal>
          </Container>
        </section>
      )}
    </>
  );
}
