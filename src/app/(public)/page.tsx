import type { Metadata } from "next";
import { HomeContent } from "@/components/home-content";
import { JsonLd } from "@/components/json-ld";
import { HOME_FAQ } from "@/lib/home-faq";
import { BRAND } from "@/lib/brand";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME} — Buy & Sell Agri Commodities in Bulk | India B2B Agri Marketplace` },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            name: SITE_NAME,
            url: absoluteUrl("/"),
            logo: absoluteUrl("/icon.svg"),
            email: BRAND.email,
            telephone: BRAND.phone,
            description: BRAND.tagline,
            address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
          },
          { "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HOME_FAQ.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
      <HomeContent />
    </>
  );
}
