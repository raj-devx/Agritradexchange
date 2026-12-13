import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import {
  ArrowRight, BadgeCheck, Search, ShieldCheck, Truck, TrendingUp, TrendingDown, UserPlus, ClipboardList, Sprout,
  Store, LineChart, Handshake, FileCheck2, PackageCheck, Wallet,
} from "lucide-react";
import { Container } from "@/components/container";
import { prisma } from "@/lib/prisma";
import { CATEGORIES } from "@/lib/commodities";
import { cropSlug } from "@/lib/crop-index";
import { photoFor } from "@/lib/photos";
import { getPriceSummaries, formatInr } from "@/lib/prices";
import { pricePerKg } from "@/lib/price-match";
import { MARKETPLACE_STATUSES } from "@/lib/status";
import { LISTING_SELECT, toListing } from "@/lib/marketplace";
import { MarketplaceCard } from "@/components/marketplace-card";
import { HomeBlog, HomeFaq } from "@/components/home-sections";
import { CtaBand } from "@/components/home-v2";

const Photo = ({ k, className }: { k: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/img/photos/${k}.jpg`} alt="" loading="lazy" decoding="async" className={className} />
);

const CAT_PHOTO: Record<string, string> = {
  grains: "wheat", oilseeds: "groundnut", fiber: "cotton", spices: "turmeric",
  pulses: "chana", commercial: "sugar", fruits: "mango", vegetables: "tomato",
};

function SectionHead({ title, sub, href, cta = "See all" }: { title: string; sub?: string; href?: string; cta?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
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

/* ---------- Hero: category rail | banner with search | account card ---------- */
function Hero() {
  return (
    <section className="bg-[#eef2ee] pb-6 pt-4 sm:pt-6">
      <Container>
        <div className="grid gap-4 lg:grid-cols-[250px_minmax(0,1fr)_280px]">
          <nav aria-label="Categories" className="hidden rounded-2xl bg-white p-2 shadow-sm ring-1 ring-black/5 lg:block">
            <p className="px-3 pb-1 pt-2 text-xs font-bold uppercase tracking-wider text-ink/50">Shop by category</p>
            <ul>
              {CATEGORIES.map((c) => (
                <li key={c.key}>
                  <Link href={`/commodities/category/${c.key}`} className="group flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-leaf/10">
                    <Photo k={CAT_PHOTO[c.key]} className="size-8 rounded-full object-cover" />
                    <span className="flex-1 text-sm font-semibold text-ink group-hover:text-leaf">{c.label}</span>
                    <ArrowRight className="size-4 text-ink/30 group-hover:text-leaf" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative min-h-[26rem] overflow-hidden rounded-2xl bg-[#0d3a1d] text-white shadow-sm">
            <Photo k="hero" className="absolute inset-0 size-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#082a14]/90 via-[#0b3419]/60 to-[#0b3419]/10" />
            <div className="relative flex h-full flex-col justify-center p-6 sm:p-10">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#ffd166]">India&apos;s farm-direct B2B marketplace</p>
              <h1 className="mt-3 max-w-xl text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
                Buy &amp; sell agri produce in bulk — direct from farmers
              </h1>
              <p className="mt-4 max-w-lg text-base text-white/90">
                Quality-checked lots, transparent mandi-linked prices and one request for multiple quotes.
              </p>
              <form action="/marketplace" className="mt-6 flex max-w-xl overflow-hidden rounded-xl bg-white shadow-xl">
                <label className="relative flex-1">
                  <span className="sr-only">Search produce</span>
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-5 -translate-y-1/2 text-ink/60" />
                  <input name="q" placeholder="What are you looking for? e.g. Groundnut, Cumin" className="h-14 w-full bg-transparent pl-11 pr-3 text-[15px] text-ink outline-none placeholder:text-ink/50" />
                </label>
                <button className="bg-[#f59e0b] px-6 text-sm font-extrabold text-[#2b1a00] transition-colors hover:bg-[#e08e00]">Search</button>
              </form>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/marketplace" className="inline-flex h-12 items-center gap-2 rounded-xl bg-leaf px-6 text-sm font-bold text-white shadow-lg hover:bg-leaf-600">Browse marketplace <ArrowRight className="size-4" /></Link>
                <Link href="/buyers/post-requirement" className="inline-flex h-12 items-center rounded-xl border-2 border-white/80 px-6 text-sm font-bold text-white hover:bg-white/15">Request quotes</Link>
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-4">
            <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
              <p className="font-display text-lg font-extrabold text-ink">Welcome to AgriTradeXchange</p>
              <p className="mt-1 text-sm text-ink/60">Sign in to track orders, quotes and lots.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link href="/buyer/login" className="flex h-11 items-center justify-center rounded-xl bg-leaf text-sm font-bold text-white hover:bg-leaf-600">Log in</Link>
                <Link href="/register/buyer" className="flex h-11 items-center justify-center rounded-xl border border-leaf text-sm font-bold text-leaf hover:bg-leaf/5">Register</Link>
              </div>
            </div>
            <div className="grid flex-1 gap-2 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5">
              {[
                { href: "/register/farmer", icon: Sprout, t: "List your produce", s: "Free for farmers" },
                { href: "/buyers/post-requirement", icon: ClipboardList, t: "Post a requirement", s: "Get matched supply" },
                { href: "/market-insights", icon: LineChart, t: "Mandi price trends", s: "Daily Agmarknet data" },
              ].map((a) => (
                <Link key={a.t} href={a.href} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-leaf/10">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-leaf/10 text-leaf"><a.icon className="size-5" /></span>
                  <span><span className="block text-sm font-bold text-ink">{a.t}</span><span className="block text-xs text-ink/60">{a.s}</span></span>
                </Link>
              ))}
            </div>
          </aside>
        </div>

        {/* mobile category chips */}
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:hidden [scrollbar-width:none]">
          {CATEGORIES.map((c) => (
            <Link key={c.key} href={`/commodities/category/${c.key}`} className="flex shrink-0 items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-ink shadow-sm ring-1 ring-black/5">
              <Photo k={CAT_PHOTO[c.key]} className="size-7 rounded-full object-cover" /> {c.label}
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

function TrustBar() {
  const items = [
    { icon: BadgeCheck, t: "Verified farmers", s: "Identity & produce checked" },
    { icon: ShieldCheck, t: "Quality assessed", s: "Field-agent grading on every lot" },
    { icon: Wallet, t: "Transparent pricing", s: "Linked to live mandi rates" },
    { icon: Truck, t: "Logistics support", s: "Pickup, packing & delivery" },
  ];
  return (
    <section className="border-y border-black/5 bg-white">
      <Container className="grid grid-cols-2 gap-4 py-5 lg:grid-cols-4">
        {items.map((i) => (
          <div key={i.t} className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-leaf/10 text-leaf"><i.icon className="size-5" /></span>
            <span><span className="block text-sm font-bold text-ink">{i.t}</span><span className="block text-xs text-ink/60">{i.s}</span></span>
          </div>
        ))}
      </Container>
    </section>
  );
}

function CategoryGrid() {
  return (
    <section className="py-10 sm:py-14">
      <Container>
        <SectionHead title="Shop by category" sub="Everything we trade, organised the way buyers source it." href="/commodities" cta="All commodities" />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link key={c.key} href={`/commodities/category/${c.key}`} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Photo k={CAT_PHOTO[c.key]} className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-3.5">
                <p className="text-base font-extrabold text-ink">{c.label}</p>
                <p className="mt-0.5 line-clamp-1 text-xs text-ink/60">{c.crops.slice(0, 3).map((x) => x.en.replace(/\s*\(.*\)/, "")).join(", ")}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Live (DB) sections, streamed ---------- */
async function LiveSections() {
  await connection();
  const [prices, rows, lotCount, states] = await Promise.all([
    getPriceSummaries().catch(() => []),
    prisma.farmerRegistration.findMany({ where: { status: { in: [...MARKETPLACE_STATUSES] } }, select: LISTING_SELECT, orderBy: { createdAt: "desc" }, take: 8 }).catch(() => []),
    prisma.farmerRegistration.count({ where: { status: { in: [...MARKETPLACE_STATUSES] } } }).catch(() => 0),
    prisma.farmerRegistration.groupBy({ by: ["state"], where: { status: { in: [...MARKETPLACE_STATUSES] } } }).catch(() => []),
  ]);
  const listings = rows.map(toListing);
  const top = prices.slice(0, 8);
  const markets = prices.reduce((m, p) => Math.max(m, p.markets), 0);
  const stats = [
    { n: lotCount, l: "Lots listed now" },
    { n: states.length, l: "States supplying" },
    { n: prices.length, l: "Commodities with live prices" },
    { n: CATEGORIES.reduce((a, c) => a + c.crops.length, 0), l: "Crops you can source" },
  ];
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

      <section className="bg-gradient-to-br from-[#0d3a1d] to-[#1b6b36] py-10 text-white">
        <Container className="grid grid-cols-2 gap-6 text-center md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l}>
              <p className="text-4xl font-black tracking-tight">{s.n.toLocaleString("en-IN")}</p>
              <p className="mt-1 text-sm text-white/80">{s.l}</p>
            </div>
          ))}
        </Container>
      </section>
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

export function HomeMarket() {
  return (
    <>
      <Hero />
      <TrustBar />
      <CategoryGrid />
      <Suspense fallback={<LiveFallback />}>
        <LiveSections />
      </Suspense>
      <Audiences />
      <HowItWorks />
      <Trending />
      <HomeBlog />
      <HomeFaq />
      <CtaBand />
    </>
  );
}
