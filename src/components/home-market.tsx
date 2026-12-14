import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  ArrowRight, BadgeCheck, TrendingUp, TrendingDown, UserPlus, Store, Handshake, FileCheck2, PackageCheck,
} from "lucide-react";
import { Container } from "@/components/container";
import { prisma } from "@/lib/prisma";
import { cropSlug } from "@/lib/crop-index";
import { photoFor } from "@/lib/photos";
import { getPriceSummaries, formatInr } from "@/lib/prices";
import { pricePerKg } from "@/lib/price-match";
import { MARKETPLACE_STATUSES } from "@/lib/status";
import { LISTING_SELECT, toListing } from "@/lib/marketplace";
import { MarketplaceCard } from "@/components/marketplace-card";
import { HomeBlog, HomeFaq } from "@/components/home-sections";
import { HeroV2, QuickActions, FeaturedCategories, PromoBanner, WhyChoose, CtaBand } from "@/components/home-v2";
import { HeroSearch } from "@/components/header-search";

const Photo = ({ k, className }: { k: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/img/photos/${k}.webp`} alt="" loading="lazy" decoding="async" className={className} />
);


function SectionHead({ title, sub, href, cta = "See all" }: { title: string; sub?: string; href?: string; cta?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <span className="mb-2 block h-1 w-10 rounded-full bg-gold" />
        <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{title}</h2>
        {sub && <p className="mt-1 text-sm text-ink/60 sm:text-base">{sub}</p>}
      </div>
      {href && (
        <Link href={href} className="inline-flex items-center gap-1 text-sm font-bold text-leaf hover:underline">
          {cta} <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  );
}

/* ---------- Live (DB) sections, streamed ---------- */
async function LiveSections() {
  await connection();
  const [prices, rows] = await Promise.all([
    getPriceSummaries().catch(() => []),
    prisma.farmerRegistration.findMany({ where: { status: { in: [...MARKETPLACE_STATUSES] } }, select: LISTING_SELECT, orderBy: { createdAt: "desc" }, take: 8 }).catch(() => []),
  ]);
  const listings = rows.map(toListing);
  const top = prices.slice(0, 8);
  const markets = prices.reduce((m, p) => Math.max(m, p.markets), 0);
  return (
    <>
      {top.length > 0 && (
        <section className="bg-white py-10 sm:py-14">
          <Container>
            <SectionHead title="Today's mandi prices" sub={`Network-average modal price per quintal from Agmarknet${markets ? ` · up to ${markets} markets` : ""}`} href="/market-insights" cta="Full price trends" />
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              {top.map((p) => {
                const up = (p.changePct ?? 0) >= 0;
                return (
                  <Link key={p.commodity} href={`/market-insights?commodity=${encodeURIComponent(p.commodity)}`} className="rounded-2xl border border-black/5 bg-[#f7faf7] p-4 transition hover:border-leaf/40 hover:shadow-md">
                    <p className="text-sm font-bold text-ink">{p.commodity}</p>
                    <p className="mt-1 text-xl font-extrabold text-brand">{formatInr(p.avgModal)}<span className="text-xs font-semibold text-ink/50"> /qtl</span></p>
                    {p.changePct != null && Math.abs(p.changePct) >= 0.05 ? (
                      <p className={`mt-1 inline-flex items-center gap-1 text-xs font-bold ${up ? "text-leaf" : "text-red-600"}`}>
                        {up ? <TrendingUp className="size-3.5" /> : <TrendingDown className="size-3.5" />} {Math.abs(p.changePct).toFixed(1)}% vs prev. day
                      </p>
                    ) : (
                      <p className="mt-1 text-xs text-ink/50">Stable</p>
                    )}
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {listings.length > 0 && (
        <section className="py-10 sm:py-14">
          <Container>
            <SectionHead title="Fresh from the farms" sub="Newly assessed lots — farmer identity stays private until you order." href="/marketplace" />
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
              {listings.map((l) => <MarketplaceCard key={l.id} listing={l} perKg={pricePerKg(l.cropName, prices)} />)}
            </div>
          </Container>
        </section>
      )}

    </>
  );
}

function LiveFallback() {
  return (
    <div className="py-14">
      <Container>
        <div className="h-7 w-56 animate-pulse rounded bg-black/10" />
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-24 animate-pulse rounded-2xl bg-black/[0.07]" />)}
        </div>
      </Container>
    </div>
  );
}

function Audiences() {
  const cols = [
    { t: "For buyers", sub: "Source bulk produce with confidence", href: "/for-buyers", cta: "Start sourcing", photo: "cumin",
      pts: ["Post one requirement, receive matched quotes", "Quality-graded lots with moisture & grade data", "Mandi-linked pricing, no hidden margins", "Single point for logistics and invoicing"] },
    { t: "For farmers", sub: "Sell directly, at a fair price", href: "/for-farmers", cta: "List your produce", photo: "wheat",
      pts: ["Free registration in Gujarati, Hindi or English", "Field agent inspects and grades your crop", "See a clear offer before you commit", "Skip the multi-day mandi queue"] },
  ];
  return (
    <section className="py-10 sm:py-14">
      <Container className="grid gap-5 md:grid-cols-2">
        {cols.map((c) => (
          <div key={c.t} className="relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
            <Photo k={c.photo} className="absolute -right-10 -top-10 size-48 rounded-full object-cover opacity-90 ring-8 ring-leaf/10" />
            <h3 className="relative text-2xl font-extrabold text-ink">{c.t}</h3>
            <p className="relative mt-1 text-ink/60">{c.sub}</p>
            <ul className="relative mt-5 space-y-2.5">
              {c.pts.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm text-ink/80"><BadgeCheck className="mt-0.5 size-4 shrink-0 text-leaf" />{p}</li>
              ))}
            </ul>
            <Link href={c.href} className="relative mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-leaf px-5 text-sm font-bold text-white hover:bg-leaf-600">{c.cta} <ArrowRight className="size-4" /></Link>
          </div>
        ))}
      </Container>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: UserPlus, t: "Register", s: "Free account for farmers and buyers." },
    { icon: Store, t: "List or request", s: "Farmers list produce; buyers post requirements." },
    { icon: FileCheck2, t: "Quality check", s: "Field agents inspect and grade every lot." },
    { icon: Handshake, t: "Match & quote", s: "We match supply to demand and share clear offers." },
    { icon: PackageCheck, t: "Deliver & settle", s: "Logistics coordinated; invoicing handled offline." },
  ];
  return (
    <section className="bg-white py-10 sm:py-14">
      <Container>
        <SectionHead title="How AgriTradeXchange works" sub="From registration to delivery in five steps." href="/how-it-works" cta="Learn more" />
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.t} className="relative rounded-2xl border border-black/5 bg-[#f7faf7] p-5">
              <span className="absolute right-4 top-3 text-4xl font-black text-leaf/15">{i + 1}</span>
              <span className="flex size-11 items-center justify-center rounded-xl bg-leaf text-white"><s.icon className="size-5" /></span>
              <p className="mt-4 text-base font-extrabold text-ink">{s.t}</p>
              <p className="mt-1 text-sm text-ink/65">{s.s}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

const TRENDING = ["Groundnut (Peanut)", "Cumin (Jeera)", "Turmeric", "Raw Cotton", "Mango", "Onion", "Chana (Chickpea)", "Red Chilli"];

function Trending() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <SectionHead title="Popular commodities" sub="Learn about grades, seasons and price drivers before you buy." href="/commodities" cta="Browse all" />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {TRENDING.map((n) => (
            <Link key={n} href={`/commodities/${cropSlug(n)}`} className="group flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5 transition hover:shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photoFor(n, cropSlug(n))} alt="" loading="lazy" className="size-16 shrink-0 rounded-xl object-cover" />
              <span className="min-w-0"><span className="block truncate text-sm font-extrabold text-ink group-hover:text-leaf">{n.replace(/\s*\(.*\)/, "")}</span><span className="block text-xs text-ink/55">Guide &amp; prices →</span></span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function SeoIntro() {
  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-4xl">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          India&apos;s B2B agricultural commodity marketplace
        </h2>
        <div className="mt-4 space-y-4 leading-relaxed text-ink/75">
          <p>
            AgriTradeXchange is a farmer-first agricultural trade platform based in Gujarat. Farmers can{" "}
            <Link href="/for-farmers" className="font-semibold text-brand underline-offset-2 hover:underline">register their produce for free</Link>,
            have it inspected and graded by our field agents, and receive a transparent, quality-based offer. Buyers such as
            mills, processors, exporters and traders can{" "}
            <Link href="/for-buyers" className="font-semibold text-brand underline-offset-2 hover:underline">source verified bulk supply</Link>{" "}
            or post a requirement and be matched with inspected lots.
          </p>
          <p>
            Browse the <Link href="/commodities" className="font-semibold text-brand underline-offset-2 hover:underline">commodity catalogue</Link> for
            grains, pulses, oilseeds, spices, fruits, vegetables and cash crops including groundnut, cumin, cotton, wheat, turmeric,
            mustard and chickpea. Check daily mandi rates in{" "}
            <Link href="/market-insights" className="font-semibold text-brand underline-offset-2 hover:underline">market insights</Link>,
            shop available lots in the <Link href="/marketplace" className="font-semibold text-brand underline-offset-2 hover:underline">marketplace</Link>,
            and see <Link href="/how-it-works" className="font-semibold text-brand underline-offset-2 hover:underline">how the process works</Link>{" "}
            from registration and sampling to collection and payment.
          </p>
        </div>
      </Container>
    </section>
  );
}

export function HomeMarket() {
  return (
    <div className="bg-cream/70">
      <HeroV2 />
      <QuickActions />
      <section className="pt-8">
        <Container>
          <HeroSearch />
        </Container>
      </section>
      <FeaturedCategories />
      <PromoBanner />
      <Suspense fallback={<LiveFallback />}>
        <LiveSections />
      </Suspense>
      <Audiences />
      <HowItWorks />
      <Trending />
      <WhyChoose />
      <HomeBlog />
      <SeoIntro />
      <HomeFaq />
      <CtaBand />
    </div>
  );
}
