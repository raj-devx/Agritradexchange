"use client";

import { CropArt } from "@/components/crop-art";
import Link from "next/link";
import {
  UserCheck,
  Search,
  BadgeCheck,
  Truck,
  Wallet,
  ArrowRight,
  Sprout,
  Building2,
  ShieldCheck,
  MapPin,
  Clock,
  Scale,
  TrendingUp,
  Globe,
  Layers,
  Fingerprint,
} from "lucide-react";
import { Container } from "@/components/container";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { CATEGORIES } from "@/lib/commodities";
import { CountUp } from "@/components/count-up";
import { LiveTicker } from "@/components/live-prices";
import { HeroV2, QuickActions, FeaturedCategories, PromoBanner, WhyChoose, CtaBand } from "@/components/home-v2";
import { Aurora } from "@/components/aurora";
import { HeroScape } from "@/components/hero-scape";
import { SplitText } from "@/components/split-text";
import { Tilt } from "@/components/tilt";
import { Magnetic } from "@/components/magnetic";
import { SpotlightCard } from "@/components/spotlight-card";
import { CategoryStrip, PopularCommodities, HomeBlog, HomeFaq } from "@/components/home-sections";
import { useSiteT } from "@/lib/use-t";
import type { SiteDict } from "@/lib/i18n";

const STEP_ICONS = [UserCheck, Search, BadgeCheck, Truck, Wallet];
const STEP_COLORS = [
  "bg-leaf/10 text-leaf",
  "bg-gold/15 text-gold-600",
  "bg-brand/10 text-brand",
  "bg-terracotta-100 text-terracotta",
  "bg-leaf/10 text-leaf",
];
const STEP_KEYS: [keyof SiteDict, keyof SiteDict][] = [
  ["step1", "step1t"],
  ["step2", "step2t"],
  ["step3", "step3t"],
  ["step4", "step4t"],
  ["step5", "step5t"],
];

const WHY_ICONS = [ShieldCheck, Scale, MapPin, Clock];
const WHY_ACCENTS = [
  "border-l-leaf",
  "border-l-gold",
  "border-l-terracotta",
  "border-l-brand",
];
const WHY_KEYS: [keyof SiteDict, keyof SiteDict][] = [
  ["why1", "why1t"],
  ["why2", "why2t"],
  ["why3", "why3t"],
  ["why4", "why4t"],
];

const STAT_KEYS: (keyof SiteDict)[] = [
  "stat_economy",
  "stat_exports",
  "stat_categories",
  "stat_traceability",
];
const STAT_NUMS = [
  { end: 25, prefix: "₹", suffix: "L Cr+", icon: TrendingUp },
  { end: 52, prefix: "$", suffix: "B+", icon: Globe },
  { end: 7, prefix: "", suffix: "", icon: Layers },
  { end: 100, prefix: "", suffix: "%", icon: Fingerprint },
];

const categoryTints = [
  "from-leaf/5 to-transparent border-leaf/20 hover:border-leaf/40",
  "from-gold/5 to-transparent border-gold/20 hover:border-gold/40",
  "from-brand/5 to-transparent border-brand/20 hover:border-brand/40",
  "from-terracotta-100 to-transparent border-terracotta/20 hover:border-terracotta/40",
  "from-spice-100 to-transparent border-spice/20 hover:border-spice/40",
  "from-leaf/5 to-transparent border-leaf/20 hover:border-leaf/40",
];

export function HomeContent() {
  const t = useSiteT();

  return (
    <>
      <HeroV2 />
      <QuickActions />
      <FeaturedCategories />
      <PromoBanner />
      <WhyChoose />
      <LiveTicker />
      <CtaBand />
    </>
  );
}
