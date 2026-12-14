import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How AgriTradeXchange collects, uses and protects the information farmers and buyers share with us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="What we collect, why we collect it, and the choices you have. We keep farmer identity and contact details private."
      updated="14 December 2026"
      sections={[
        { heading: "Who we are", body: [`${BRAND.name} ("we", "us") is an agricultural procurement and trade network operated from ${BRAND.location}. You can reach us at ${BRAND.email} or ${BRAND.phone}.`] },
        { heading: "Information we collect", body: [
          "Information you give us when you register or use the site:",
          ["Farmers: name, mobile number, state, district, village, crop details, expected quantity, harvest date and approximate crop location.", "Buyers: name, business or organisation name, mobile number, email, location and your buying requirements.", "Orders and quote requests: items, quantities, delivery location and notes.", "Messages you send through the contact form."],
          "Information collected automatically: basic device and browser information, pages visited and approximate region, through cookies and similar technologies, and server logs used for security.",
        ] },
        { heading: "How we use your information", body: [
          ["To verify registrations, assess produce quality and match supply with demand.", "To contact you about your registration, orders, quotes and offers, by phone, SMS, WhatsApp or email.", "To operate, secure and improve the website, and to prevent fraud and misuse.", "To meet legal and regulatory obligations."],
        ] },
        { heading: "What other users can see", body: ["Marketplace listings are anonymised. A farmer's name, village and contact details are not shown to buyers. Buyer contact details are not shown to farmers. We share the minimum details needed to complete a confirmed transaction, and only with the other party to it."] },
        { heading: "Sharing with third parties", body: [
          "We do not sell your personal information. We share it only with:",
          ["Service providers who help us run the platform (hosting, database, messaging and analytics), under confidentiality obligations.", "Field agents, logistics and quality-inspection partners, only as needed for your order or registration.", "Authorities, where the law requires it."],
        ] },
        { heading: "Cookies and analytics", body: ["We use cookies to keep you signed in, remember your language and cart, and, where enabled, to measure site usage with privacy-respecting analytics. You can block cookies in your browser; some features, such as signing in, may then not work."] },
        { heading: "How long we keep information", body: ["We keep registration and order records for as long as needed for the purposes above and to meet accounting and legal requirements, after which we delete or anonymise them."] },
        { heading: "Security", body: ["Sign-in sessions are signed and verified, access to administration is restricted, and data is stored with reputable cloud providers. No system is completely secure, so please keep your login details private and tell us promptly if you suspect misuse."] },
        { heading: "Your choices and rights", body: [
          "You may ask us to:",
          ["show you the information we hold about you;", "correct information that is wrong;", "delete your information, subject to records we must keep by law;", "stop contacting you for marketing."],
          `Write to ${BRAND.email} and we will respond within a reasonable time.`,
        ] },
        { heading: "Children", body: ["The platform is meant for adults engaged in agricultural trade. We do not knowingly collect information from children."] },
        { heading: "Changes to this policy", body: ["We may update this policy from time to time. The date above shows when it was last changed; continued use after a change means you accept the updated policy."] },
      ]}
    />
  );
}
