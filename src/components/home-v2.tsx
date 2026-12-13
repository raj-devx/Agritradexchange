import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Sprout,
  Users,
  ShieldCheck,
  Rocket,
  ShoppingBasket,
  Store,
  LineChart,
  Truck,
  Headphones,
  Brain,
  BadgeCheck,
  Package,
  Smartphone,
  Globe2,
  Scale,
  HeartHandshake,
  TrendingUp,
} from "lucide-react";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/ui/button";
import { ProductArt } from "@/components/produce-art";
import { HeroBackdrop } from "@/components/hero-backdrop";

const MASK = "linear-gradient(to right, transparent 0%, #000 24%, #000 76%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 22%)";
const MASK_STYLE = { WebkitMaskImage: MASK, maskImage: MASK, WebkitMaskComposite: "source-in", maskComposite: "intersect" } as React.CSSProperties;

const FEATURES = [
  { icon: Sprout, title: "Better Prices", text: "Direct market access" },
  { icon: Users, title: "Wider Reach", text: "Buyers across regions" },
  { icon: ShieldCheck, title: "Reliable Trade", text: "Secure & transparent" },
  { icon: Rocket, title: "Grow More", text: "Tools, insights & support" },
];

export function HeroV2() {
  return (
    <section translate="no" className="relative overflow-hidden bg-[#0d3a1d] text-white">
      {/* photographic backdrop: soft-focus field, warm sunrise glow, legibility scrim */}
      <HeroBackdrop />
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_18%_8%,rgba(255,214,120,0.55),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#0b3419]/85 via-[#0b3419]/35 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0b3419]/70 to-transparent" />

      <Container className="relative grid items-end gap-6 pt-28 lg:min-h-[44rem] lg:grid-cols-[1.1fr_0.9fr_0.8fr] lg:pt-32">
        <div className="relative z-[1] pb-28 lg:pb-40">
          <p className="text-xl font-semibold tracking-tight text-white/95 drop-shadow sm:text-2xl">AgriTradeXchange</p>
          <h1 className="mt-3 text-[2.9rem] font-black leading-[1.02] tracking-tight text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-[4.3rem]">
            The Smart Agricultural Trade Platform
          </h1>
          <p translate="no" className="mt-6 max-w-md text-base leading-relaxed text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] sm:text-lg">
            Connect farmers, buyers, and agri-businesses. Trade produce, get better prices, access services, and grow
            together.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/marketplace" variant="primary" size="lg" className="h-13 px-8 text-base font-bold shadow-[0_10px_30px_-8px_rgba(27,143,67,0.8)]">
              Start Trading <ArrowRight className="size-5" />
            </ButtonLink>
            <ButtonLink
              href="/how-it-works"
              variant="outline"
              size="lg"
              className="h-13 border-2 border-white/80 bg-white/5 px-8 text-base font-bold text-white backdrop-blur-sm hover:bg-white/15"
            >
              Learn More
            </ButtonLink>
          </div>
        </div>

        <div className="relative hidden self-end lg:block">
          <Image
            src="/img/farmer.jpg"
            alt="Smiling farmer standing in a green crop field"
            width={606}
            height={1152}
            priority
            sizes="(min-width:1024px) 34vw, 0px"
            style={MASK_STYLE}
            className="relative mx-auto h-[36rem] w-auto object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)] xl:h-[41rem]"
          />
        </div>

        <ul className="relative z-[1] hidden gap-3.5 pb-28 sm:grid sm:grid-cols-2 lg:grid-cols-1 lg:pb-40">
          {FEATURES.map((f) => (
            <li
              key={f.title}
              className="flex items-center gap-4 rounded-2xl border border-white/30 bg-white/[0.14] p-4 shadow-[0_8px_32px_-8px_rgba(0,0,0,0.35)] backdrop-blur-xl"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3dbd62] to-[#168a3b] text-white shadow-inner ring-1 ring-white/30">
                <f.icon className="size-6" />
              </span>
              <span>
                <span className="block text-base font-bold">{f.title}</span>
                <span className="block text-sm text-white/85">{f.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <Image
          src="/img/farmer.jpg"
          alt=""
          width={606}
          height={1152}
          aria-hidden
          className="pointer-events-none absolute -bottom-2 right-[-32%] h-[72%] w-auto opacity-60 lg:hidden"
          style={MASK_STYLE}
        />
      </Container>
    </section>
  );
}

const ACTIONS = [
  { icon: ShoppingBasket, title: "Buy Produce", text: "Source farm products", href: "/marketplace" },
  { icon: Store, title: "Sell Produce", text: "Reach verified buyers", href: "/register/farmer" },
  { icon: LineChart, title: "Market Prices", text: "Real-time price updates", href: "/market-insights" },
  { icon: Truck, title: "Agri Services", text: "Logistics, storage, finance", href: "/how-it-works" },
  { icon: Headphones, title: "Expert Help", text: "Advisory & farming tips", href: "/blog" },
];

export function QuickActions() {
  return (
    <section className="relative z-10 -mt-16 sm:-mt-20">
      <Container>
        <div className="grid grid-cols-3 divide-black/5 rounded-2xl bg-white p-1.5 sm:p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 lg:grid-cols-5 lg:divide-x">
          {ACTIONS.map((a) => (
            <Link
              key={a.title}
              href={a.href}
              className="group flex flex-col items-center rounded-xl px-1.5 py-4 text-center sm:px-3 sm:py-5 transition-colors hover:bg-leaf/5"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e3f4e3] to-[#c9e8cb] text-[#14732b] ring-1 ring-[#14732b]/10 transition-transform group-hover:-translate-y-0.5">
                <a.icon className="size-5" />
              </span>
              <span className="mt-2.5 text-base font-extrabold text-ink">{a.title}</span>
              <span className="mt-0.5 text-xs text-ink/55">{a.text}</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

const CATS = [
  { name: "Grains", sub: "Rice, Wheat, Maize", art: { name: "Wheat", slug: "wheat", cat: "grains" }, href: "/commodities/category/grains" },
  { name: "Fruits", sub: "Mango, Apple, Banana", art: { name: "Mango", slug: "mango", cat: "" }, href: "/commodities/category/fruits" },
  { name: "Vegetables", sub: "Onion, Tomato, Potato", art: { name: "Tomato", slug: "tomato", cat: "" }, href: "/commodities/category/vegetables" },
  { name: "Pulses", sub: "Lentil, Chickpea, Moong", art: { name: "Moong", slug: "moong", cat: "pulses" }, href: "/commodities/category/pulses" },
  { name: "Spices", sub: "Turmeric, Chilli, Cumin", art: { name: "Turmeric", slug: "turmeric", cat: "spices" }, href: "/commodities/category/spices" },
  { name: "Cash Crops", sub: "Cotton, Sugarcane, Jute", art: { name: "Raw Cotton", slug: "raw-cotton", cat: "fiber" }, href: "/commodities/category/commercial" },
];

export function FeaturedCategories() {
  return (
    <section className="py-14">
      <Container>
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="mb-2 block h-1 w-10 rounded-full bg-gold" />
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">Featured Categories</h2>
            <p className="mt-1 text-sm text-ink/60">Browse top agricultural products</p>
          </div>
          <Link href="/commodities" className="inline-flex items-center gap-1 text-sm font-semibold text-leaf hover:underline">
            View All <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {CATS.map((c) => (
            <Link
              key={c.name}
              href={c.href}
              className="group overflow-hidden rounded-xl bg-white shadow-[0_6px_20px_-10px_rgba(20,60,30,0.35)] ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <ProductArt name={c.art.name} slug={c.art.slug} categoryKey={c.art.cat} className="absolute inset-0 size-full transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-3">
                <p className="text-base font-extrabold text-ink">{c.name}</p>
                <p className="mt-0.5 text-xs text-ink/55">{c.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

const TOOLS = [
  { icon: Brain, title: "AI Price Insights", text: "Get smart price forecasts" },
  { icon: BadgeCheck, title: "Verified Users", text: "Trusted & secure trading" },
  { icon: Package, title: "Bulk Orders", text: "Trade at scale" },
  { icon: Smartphone, title: "Mobile-Friendly", text: "Trade anytime, anywhere" },
];

export function PromoBanner() {
  return (
    <section className="pb-14">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#0f4a25] via-[#1d6b34] to-[#4aa355] p-6 text-white shadow-xl sm:p-10">
          <div aria-hidden className="absolute -right-10 -top-16 size-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid items-center gap-6 lg:grid-cols-[1.55fr_1fr]">
            <div>
              <span className="inline-block rounded-md bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">
                New
              </span>
              <h2 className="mt-4 text-2xl text-white sm:text-3xl lg:text-4xl">More Powerful Tools for Farmers &amp; Buyers</h2>
              <ul className="mt-6 grid gap-x-4 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
                {TOOLS.map((t) => (
                  <li key={t.title} className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/15">
                      <t.icon className="size-5" />
                    </span>
                    <span className="text-[13px] leading-snug">
                      <span className="block font-semibold">{t.title}</span>
                      <span className="block text-white/75">{t.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative hidden h-52 lg:block" aria-hidden>
              <div className="absolute bottom-0 left-0 w-[17rem] xl:w-[19rem]">
                <div className="overflow-hidden rounded-t-lg border-[5px] border-b-0 border-[#1c2a22] bg-[#1c2a22] shadow-2xl">
                  <Image src="/img/preview-desktop.jpg" alt="" width={760} height={440} className="block w-full" />
                </div>
                <div className="mx-[-5%] h-2 rounded-b-xl bg-gradient-to-b from-[#c9d1cb] to-[#8e9a92] shadow-lg" />
              </div>
              <div className="absolute -bottom-3 right-0 w-24 overflow-hidden rounded-2xl border-[4px] border-[#1c2a22] bg-[#1c2a22] shadow-2xl xl:right-2">
                <Image src="/img/preview-mobile.jpg" alt="" width={300} height={640} className="block w-full" />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

const WHY = [
  { icon: Globe2, title: "Larger Market", text: "Connect beyond local borders" },
  { icon: Scale, title: "Fair & Transparent", text: "Real-time, honest pricing" },
  { icon: HeartHandshake, title: "End-to-End Support", text: "From listing to delivery" },
  { icon: TrendingUp, title: "Sustainable Growth", text: "Empowering farmers, strengthening food supply" },
];

export function WhyChoose() {
  return (
    <section className="pb-16">
      <Container>
        <span className="mb-2 block h-1 w-10 rounded-full bg-gold" />
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">Why Choose AgriTradeXchange?</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w) => (
            <li key={w.title} className="flex items-start gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e3f4e3] to-[#c9e8cb] text-[#14732b] ring-1 ring-[#14732b]/10">
                <w.icon className="size-6" />
              </span>
              <span>
                <span className="block text-lg font-extrabold text-ink">{w.title}</span>
                <span className="mt-1 block text-sm text-ink/60">{w.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="pb-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b3419] via-[#14532d] to-[#1d7a3a] px-6 py-12 text-white shadow-[0_30px_60px_-25px_rgba(11,52,25,0.7)] sm:px-12 sm:py-16">
          <div aria-hidden className="absolute -right-16 -top-24 size-96 rounded-full bg-[#ffd36a]/25 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-black leading-tight tracking-tight text-white sm:text-5xl">Ready to trade smarter?</h2>
              <p className="mt-3 text-lg text-white/85">Register free. List your produce or post what you need — verified farmers and buyers, fair prices, one platform.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/register/farmer" variant="primary" size="lg" className="h-13 bg-white px-8 text-base font-bold !text-[#14532d] hover:bg-[#e8f5e8]">I&apos;m a Farmer</ButtonLink>
              <ButtonLink href="/register/buyer" variant="outline" size="lg" className="h-13 border-2 border-white/80 bg-transparent px-8 text-base font-bold text-white hover:bg-white/10">I&apos;m a Buyer</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
