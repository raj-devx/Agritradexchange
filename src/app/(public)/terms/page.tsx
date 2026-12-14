import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { HERO } from "@/lib/heroes";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use AgriTradeXchange as a farmer, buyer or visitor.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      image={HERO.harvest}
      eyebrow="Legal"
      title="Terms of Use"
      intro="Please read these terms before you register, list produce or place an order on AgriTradeXchange."
      updated="14 December 2026"
      sections={[
        { heading: "About the platform", body: [`${BRAND.name} is an agricultural procurement and trade network. We connect farmers with buyers, arrange quality assessment and coordinate logistics. Unless a written agreement says otherwise, we act as a facilitator and not as the owner of the produce.`] },
        { heading: "Eligibility and accounts", body: ["You must be an adult able to enter a binding contract, and the information you give us must be true and kept up to date. You are responsible for activity under your account and for keeping your login details private."] },
        { heading: "Listings, quality and prices", body: [
          ["Listings are created from registrations that our field team has assessed. Grades, moisture and quantities are our assessment at the time of inspection and may change before delivery.", "Prices shown as mandi averages are indicative and are not a quote. A lot's asking price is set by our team and can change until an order is confirmed.", "A registration or listing is not a guaranteed sale or purchase."],
        ] },
        { heading: "Orders and quotes", body: ["Placing an order or requesting a quote submits a request. It becomes binding only when we confirm it to you. Availability is checked at confirmation, and we may decline or adjust a request that cannot be met. Payment, invoicing, taxes and delivery terms are agreed with our team for each order. See the Order & Refund Policy for cancellations and disputes."] },
        { heading: "What you agree not to do", body: [
          ["give false or misleading information about produce, identity or quantities;", "bypass the platform to avoid agreed fees or terms for buyers or farmers we introduced;", "scrape, copy or misuse the site, or attempt to interfere with its security;", "list or request goods you are not permitted to trade under applicable law, including regulated commodities outside the permitted conditions."],
        ] },
        { heading: "Regulated commodities", body: ["Some commodities, such as tobacco and certain grains, are subject to state or central rules. They are handled only where legally permitted and under the compliance steps we specify."] },
        { heading: "Content and intellectual property", body: ["The site's design, text and software belong to us or our licensors. Photographs are used under their respective licences. You may not reproduce our content without permission. Content you submit may be used by us to operate the service."] },
        { heading: "Disclaimers and limits of liability", body: ["The platform is provided on an as-is basis. To the extent permitted by law we are not liable for indirect or consequential loss, for market or price movements, or for delays caused by weather, transport or events outside our control. Nothing here limits liability that cannot be limited by law."] },
        { heading: "Suspension and termination", body: ["We may suspend or close an account that breaks these terms, harms other users or the platform, or is used for fraud. You may stop using the platform and ask us to close your account at any time."] },
        { heading: "Governing law", body: ["These terms are governed by the laws of India. Courts at Ahmedabad, Gujarat have jurisdiction, subject to any mandatory rights you have as a consumer."] },
        { heading: "Changes", body: ["We may update these terms. The date above shows the latest version; using the platform after a change means you accept it."] },
      ]}
    />
  );
}
