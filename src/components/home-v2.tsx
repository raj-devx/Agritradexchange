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

const MASK = "radial-gradient(ellipse 52% 52% at 50% 52%, #000 62%, transparent 100%)";

const FEATURES = [
  { icon: Sprout, title: "Better Prices", text: "Direct market access" },
  { icon: Users, title: "Wider Reach", text: "Buyers across regions" },
  { icon: ShieldCheck, title: "Reliable Trade", text: "Secure & transparent" },
  { icon: Rocket, title: "Grow More", text: "Tools, insights & support" },
];

export function HeroV2() {
  return (
    <section className="relative overflow-hidden bg-brand text-white">
      <Image
        src="/img/farmer.jpg"
        alt=""
        fill
        priority
        aria-hidden
        className="scale-150 object-cover opacity-90 blur-xl"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-brand via-brand/75 to-brand/40" />
      <Container className="relative grid items-end gap-6 pt-14 lg:grid-cols-[1.15fr_0.8fr_0.85fr] lg:pt-16">
        <div className="pb-24 lg:pb-32">
          <p className="text-xl font-semibold text-white/90 sm:text-2xl">AgriTradeXchange v2.0</p>
          <h1 className="mt-3 text-[2.5rem] leading-[1.05] text-white sm:text-5xl lg:text-[3.4rem]">
            The Smart Agricultural Trade Platform
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/85 sm:text-lg">
            Connect farmers, buyers, and agri-businesses. Trade produce, get better prices, access services, and grow
            together.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/marketplace" variant="primary" size="lg">
              Start Trading <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink
              href="/how-it-works"
              variant="outline"
              size="lg"
              className="border-white/60 bg-transparent text-white hover:bg-white/10"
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
            sizes="(min-width:1024px) 30vw, 0px"
            style={{ WebkitMaskImage: MASK, maskImage: MASK }}
            className="relative mx-auto h-[30rem] w-auto object-contain object-bottom xl:h-[34rem]"
          />
        </div>

        <ul className="grid gap-3 pb-24 sm:grid-cols-2 lg:grid-cols-1 lg:pb-32">
          {FEATURES.map((f) => (
            <li
              key={f.title}
              className="flex items-center gap-4 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-leaf text-white">
                <f.icon className="size-6" />
              </span>
              <span>
                <span className="block font-semibold">{f.title}</span>
                <span className="block text-sm text-white/75">{f.text}</span>
              </span>
            </li>
          ))}
        </ul>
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
        <div className="grid grid-cols-2 divide-black/5 rounded-2xl bg-white p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x">
          {ACTIONS.map((a) => (
            <Link
              key={a.title}
              href={a.href}
              className="group flex flex-col items-center rounded-xl px-3 py-5 text-center transition-colors hover:bg-leaf/5"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-leaf/10 text-leaf transition-transform group-hover:-translate-y-0.5">
                <a.icon className="size-5" />
              </span>
              <span className="mt-2.5 font-semibold text-ink">{a.title}</span>
              <span className="mt-0.5 text-xs text-ink/55">{a.text}</span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}

const CATS = [
  { name: "Grains", sub: "Rice, Wheat, Maize", img: "grains", href: "/commodities/category/grains" },
  { name: "Fruits", sub: "Mango, Apple, Banana", img: "fruits", href: "/commodities" },
  { name: "Vegetables", sub: "Onion, Tomato, Potato", img: "vegetables", href: "/commodities" },
  { name: "Pulses", sub: "Lentil, Chickpea, Moong", img: "pulses", href: "/commodities/category/pulses" },
  { name: "Spices", sub: "Turmeric, Chilli, Cumin", img: "spices", href: "/commodities/category/spices" },
  { name: "Cash Crops", sub: "Cotton, Sugarcane, Jute", img: "cash-crops", href: "/commodities/category/commercial" },
];

export function FeaturedCategories() {
  return (
    <section className="py-14">
      <Container>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl text-ink sm:text-3xl">Featured Categories</h2>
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
              className="group overflow-hidden rounded-xl bg-white shadow-[var(--shadow-soft)] ring-1 ring-black/5 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={`/img/cat-${c.img}.jpg`}
                  alt={`${c.name} category`}
                  fill
                  sizes="(min-width:1024px) 16vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3">
                <p className="font-semibold text-ink">{c.name}</p>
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
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#14532d] via-[#1b6b3a] to-[#2f8f4e] p-6 text-white shadow-xl sm:p-10">
          <div aria-hidden className="absolute -right-10 -top-16 size-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.4fr_0.6fr]">
            <div>
              <span className="inline-block rounded-md bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">
                New in v2.0
              </span>
              <h2 className="mt-4 text-2xl text-white sm:text-3xl lg:text-4xl">More Powerful Tools for Farmers &amp; Buyers</h2>
              <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {TOOLS.map((t) => (
                  <li key={t.title} className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/15">
                      <t.icon className="size-5" />
                    </span>
                    <span className="text-sm">
                      <span className="block font-semibold">{t.title}</span>
                      <span className="block text-white/75">{t.text}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative hidden lg:block">
              <div className="rounded-xl border-4 border-white/25 bg-white p-2 shadow-2xl">
                <Image
                  src="/img/farmer.jpg"
                  alt="Preview of the AgriTradeXchange app"
                  width={400}
                  height={260}
                  className="h-44 w-full rounded-md object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-6 -right-2 w-20 rounded-xl border-4 border-white/25 bg-white p-1 shadow-2xl">
                <Image
                  src="/img/cat-fruits.jpg"
                  alt=""
                  width={120}
                  height={160}
                  className="h-24 w-full rounded-md object-cover"
                />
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
        <h2 className="text-2xl text-ink sm:text-3xl">Why Choose AgriTradeXchange?</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w) => (
            <li key={w.title} className="flex items-start gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-leaf/10 text-leaf">
                <w.icon className="size-6" />
              </span>
              <span>
                <span className="block font-semibold text-ink">{w.title}</span>
                <span className="mt-1 block text-sm text-ink/60">{w.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
