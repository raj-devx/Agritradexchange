import Link from "next/link";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

const LINKS = [
  ["/marketplace", "Marketplace"],
  ["/commodities", "Commodities"],
  ["/for-farmers", "For Farmers"],
  ["/for-buyers", "For Buyers"],
  ["/market-insights", "Market insights"],
  ["/contact", "Contact us"],
] as const;

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 items-center bg-cream/60 px-4 pb-16 pt-32 sm:pt-40">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-display text-6xl font-black text-leaf">404</p>
          <h1 className="mt-3 text-3xl font-extrabold text-brand sm:text-4xl">Page not found</h1>
          <p className="mt-3 text-ink/70">
            The page you are looking for does not exist or has moved. Try one of these instead.
          </p>
          <div className="mt-6 flex justify-center">
            <ButtonLink href="/" size="lg">Back to homepage</ButtonLink>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} className="rounded-full border border-black/10 bg-white px-4 py-1.5 text-sm font-medium text-ink/70 hover:border-leaf/40 hover:text-brand">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
