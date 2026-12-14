import type { Metadata } from "next";
import { Manrope, Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/brand";
import { SITE_URL } from "@/lib/site";
import { LanguageProvider } from "@/components/language-provider";
import { Analytics } from "@/components/analytics";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} — Buy & Sell Agri Commodities in Bulk | India B2B Agri Marketplace`,
    template: `%s · ${BRAND.name}`,
  },
  description:
    "AgriTradeXchange is a farmer-first B2B agri trade network from Gujarat. Register produce for free, get quality-checked, and connect with bulk buyers for groundnut, cumin, cotton, turmeric, pulses and more.",
  keywords: [
    "agri commodity trading platform",
    "buy agricultural commodities in bulk India",
    "sell crops directly to buyers",
    "B2B agri marketplace India",
    "Gujarat agri trade",
    "groundnut suppliers India",
    "cumin jeera suppliers Gujarat",
    "bulk spices pulses oilseeds sourcing",
    "farmer direct selling platform",
    "agri export India",
  ],
  applicationName: BRAND.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    locale: "en_IN",
    title: `${BRAND.name} — Agricultural Procurement & Trade Network`,
    description:
      "Quality-based, transparent agri trade: farmers register free, buyers post requirements, we match supply to confirmed demand.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Agricultural Procurement & Trade Network`,
    description:
      "Farmer-first, buyer-backed B2B agri trade from Gujarat. Groundnut, cumin, cotton, turmeric, pulses and more.",
  },
  robots: { index: true, follow: true },
  // Google Search Console HTML-tag verification (set NEXT_PUBLIC_GSC_VERIFICATION in Vercel)
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } } : {}),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-ink">
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
      </body>
    </html>
  );
}
