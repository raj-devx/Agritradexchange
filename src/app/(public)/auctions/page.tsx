import type { Metadata } from "next";
import Link from "next/link";
import { Gavel, ClipboardCheck, ShieldCheck, Clock, Trophy, BadgeIndianRupee, Timer, Eye, UserCheck, Sprout, Building2, ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { FaqList } from "@/components/faq-list";
import { ButtonLink } from "@/components/ui/button";
import { JsonLd } from "@/components/json-ld";
import { HERO } from "@/lib/heroes";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Online Crop Auctions — Daily Bidding for Verified Farm Produce",
  description:
    "How AgriTradeXchange online auctions will work: inspected farmer lots, verified buyers bidding between 9 AM and 5 PM, and the highest bid winning. Coming soon.",
  alternates: { canonical: "/auctions" },
};

const STEPS = [
  { icon: Sprout, title: "Farmer lists the crop", text: "The farmer registers the produce with photos or a video and confirms the Farmer Declaration. They get a permanent Farmer ID." },
  { icon: ClipboardCheck, title: "Agent inspects and samples", text: "Our agent visits (or receives the farmer's sample), checks quality, moisture and quantity, and records a grade with photos and location." },
  { icon: ShieldCheck, title: "Lot approved for auction", text: "Only inspected, approved lots go to auction. Each lot page shows the grade, quantity, location and inspection photos." },
  { icon: Gavel, title: "Auction day, 9 AM to 5 PM", text: "Verified buyers log in and place bids on the lots they want. Each bid must beat the current highest bid by a minimum step." },
  { icon: Trophy, title: "Highest bid wins", text: "At 5 PM the highest bidder wins the lot, if the bid meets the reserve price. The winner and the farmer are notified." },
  { icon: BadgeIndianRupee, title: "Order, collection and payment", text: "An order is created with the Buyer ID and Farmer ID. Collection and payment follow the normal AgriTradeXchange process, against the inspected quality and quantity." },
];

const RULES = [
  { icon: UserCheck, title: "Verified buyers only", text: "Only buyers we have verified and who are logged in can bid. Every bid is tied to a permanent Buyer ID." },
  { icon: Clock, title: "Fixed bidding window", text: "Bids are accepted only between 9 AM and 5 PM (IST) on auction day. The server enforces the time, so nobody can bid early or late." },
  { icon: BadgeIndianRupee, title: "Reserve price", text: "Each lot has a minimum price set by our team using current mandi rates. If the top bid is lower, the lot is not sold and the farmer is protected from a distress sale." },
  { icon: Timer, title: "Fair closing", text: "If a bid arrives in the last few minutes, the closing time extends slightly, so nobody wins by a last-second bid." },
  { icon: Eye, title: "Clear bid history", text: "Buyers see the current highest bid and the time left. Every bid is recorded with its time and Buyer ID." },
  { icon: ShieldCheck, title: "Inspection stays final", text: "The inspected grade and quantity are what is sold. If the produce does not match the declaration, the Farmer Declaration terms apply." },
];

const FAQS = [
  { q: "Is online bidding live yet?", a: "Not yet. This page explains how it will work. Register now as a farmer or a buyer, and your Farmer ID or Buyer ID will be ready when auctions open." },
  { q: "Who can bid?", a: "Verified buyers such as mills, processors, traders and exporters. Register as a buyer and our team verifies your account." },
  { q: "Who can sell in an auction?", a: "Farmers whose lots have been inspected and approved by AgriTradeXchange. List your produce, and our agent will inspect it." },
  { q: "What time is the auction?", a: "Bidding runs from 9 AM to 5 PM IST on auction days. The highest valid bid at 5 PM wins, subject to the reserve price." },
  { q: "What if no one bids high enough?", a: "If the highest bid is below the reserve price, the lot is not sold. The farmer can keep it for the next auction or sell through another route." },
  { q: "Does the farmer pay to list or sell?", a: "Registration and inspection are free. If any fee applies to auctions, we will state it clearly before it starts." },
  { q: "Can the final price change after the auction?", a: "The winning price applies to the inspected grade and quantity. If the delivered produce differs from the inspection report or the Farmer Declaration, the agreed terms allow an adjustment." },
];

export default function AuctionsPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              { "@type": "ListItem", position: 2, name: "Auctions", item: absoluteUrl("/auctions") },
            ],
          },
        ]}
      />
      <PageHeader
        image={HERO.market}
        eyebrow="Coming soon"
        title="Online crop auctions"
        subtitle="Inspected farm produce, verified buyers, one bidding day from 9 AM to 5 PM. The highest bid wins, so farmers get the best price the market will pay."
      />

      <section className="py-14 sm:py-20">
        <Container className="max-w-4xl">
          <p className="rounded-2xl border border-gold/40 bg-gold/10 px-5 py-4 text-sm text-ink/80">
            <b>Planned feature.</b> Auctions are not open yet. This page shows how we are designing them, and details may change before launch.
          </p>
          <h2 className="mt-10 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">The idea in one minute</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            Today a farmer often takes whatever price the nearest trader offers. On {SITE_NAME}, a farmer lists a crop, our agent inspects and grades it, and the lot is
            shown to many verified buyers at once on an auction day. Buyers bid openly between 9 AM and 5 PM, and the highest bid wins. Because every lot is inspected first,
            buyers bid with confidence, and because many buyers compete, farmers get a fair price.
          </p>
        </Container>
      </section>

      <section className="bg-cream/70 py-14 sm:py-20">
        <Container>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">How an auction works</h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-3xl border border-black/5 bg-white p-6 shadow-[var(--shadow-soft)]">
                <span className="absolute right-5 top-4 font-display text-5xl font-black text-leaf/10">{i + 1}</span>
                <span className="flex size-12 items-center justify-center rounded-2xl bg-leaf/10 ring-1 ring-leaf/20"><s.icon className="size-6 text-leaf" /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-brand">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">A typical auction day</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-4">
            {[
              ["Before 9 AM", "Lots are published with grade, quantity and inspection photos. Buyers review them."],
              ["9:00 AM", "Bidding opens. Buyers place bids; the highest bid and time left show on each lot."],
              ["Until 5:00 PM", "Buyers can keep raising their bids by the minimum step. Late bids extend the close slightly."],
              ["5:00 PM", "Bidding closes. The highest bid at or above the reserve wins. Winners and farmers are notified."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                <p className="font-display text-lg font-extrabold text-leaf">{t}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream/70 py-14 sm:py-20">
        <Container>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Rules that keep it fair</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {RULES.map((r) => (
              <div key={r.title} className="rounded-3xl border border-black/5 bg-white p-6 shadow-[var(--shadow-soft)]">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-gold/15 ring-1 ring-gold/30"><r.icon className="size-5 text-gold-600" /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-brand">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{r.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-white p-7 shadow-[var(--shadow-soft)] ring-1 ring-black/5">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-leaf/10"><Sprout className="size-6 text-leaf" /></span>
            <h3 className="mt-4 text-2xl font-extrabold text-brand">For farmers</h3>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/75">
              <li>• Many buyers compete for your lot, so the price is set by demand, not by one trader.</li>
              <li>• A reserve price protects you from selling too low.</li>
              <li>• Free registration and inspection; honest, original photos and the Farmer Declaration build trust with buyers.</li>
              <li>• One permanent Farmer ID for every listing and every chat with us.</li>
            </ul>
            <ButtonLink href="/register/farmer" className="mt-6">List your produce <ArrowRight className="size-4" /></ButtonLink>
          </div>
          <div className="rounded-3xl bg-white p-7 shadow-[var(--shadow-soft)] ring-1 ring-black/5">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-gold/15"><Building2 className="size-6 text-gold-600" /></span>
            <h3 className="mt-4 text-2xl font-extrabold text-brand">For buyers</h3>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/75">
              <li>• Every lot is inspected and graded before it is listed. You see the report and photos before you bid.</li>
              <li>• Source directly from farmers in one bidding day, with a clear record of every bid.</li>
              <li>• Only verified buyers take part, so bids are serious.</li>
              <li>• One permanent Buyer ID across requirements, orders and auctions.</li>
            </ul>
            <ButtonLink href="/register/buyer" variant="gold" className="mt-6">Register as a buyer <ArrowRight className="size-4" /></ButtonLink>
          </div>
        </Container>
      </section>

      <section className="bg-cream/70 py-14 sm:py-20">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Auction questions</h2>
          <div className="mt-6"><FaqList faqs={FAQS} /></div>
          <p className="mt-8 text-sm text-ink/70">
            Want to know when auctions open? <Link href="/contact" className="font-semibold text-brand underline">Contact us</Link>, or read the{" "}
            <Link href="/farmer-declaration" className="font-semibold text-brand underline">Farmer Declaration</Link> and{" "}
            <Link href="/how-it-works" className="font-semibold text-brand underline">how the platform works</Link>.
          </p>
        </Container>
      </section>
    </>
  );
}
