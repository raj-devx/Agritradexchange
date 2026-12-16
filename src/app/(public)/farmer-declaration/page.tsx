import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { HERO } from "@/lib/heroes";
import { DECLARATION_VERSION } from "@/lib/declaration";

export const metadata: Metadata = {
  title: "Farmer Declaration",
  description: "The declaration every farmer confirms when listing produce on AgriTradeXchange: genuine produce, original photos and videos, inspection and price terms.",
  alternates: { canonical: "/farmer-declaration" },
};

export default function FarmerDeclarationPage() {
  return (
    <LegalPage
      image={HERO.harvest}
      eyebrow="Farmers"
      title="Farmer Declaration"
      intro="What you confirm when you list produce, and what happens at inspection. Please read it carefully."
      updated={`16 December 2026 (version ${DECLARATION_VERSION})`}
      sections={[
        { heading: "Who this applies to", body: ["This declaration applies to every farmer or produce owner who lists a crop on AgriTradeXchange (“we”, “us”). You accept it each time you list produce, and we record the version you accepted, the date and time, and your device's IP address."] },
        { heading: "1. You are the genuine farmer or owner", body: ["The details you give us (name, mobile number, village, district, crop, quantity and expected harvest) are true and complete. The produce is yours, or you are authorised by the owner to sell it, and it is not already sold or pledged to someone else."] },
        { heading: "2. Your photos and videos are original", body: [
          "Every photo and video you upload must:",
          ["show this exact produce that you are listing;", "be taken by you or on your behalf, recently;", "not be edited, filtered to hide defects, taken from the internet, or taken from another farmer's or another lot's produce."],
          "Uploading someone else's or misleading media is a serious breach of this declaration.",
        ] },
        { heading: "3. Our agent will find the same produce", body: ["When our field agent visits you, or when we receive your sample, the produce should match what you described and showed: crop and variety, quality grade, moisture, quantity and condition. The agent records what they find in an inspection report, with photos and location, and you can see it in your dashboard."] },
        { heading: "4. Mismatch, price deduction and final price", body: [
          "If inspection shows the produce does not match your description or media, we may do one or more of the following:",
          ["reduce the price to reflect the actual quality, grade or quantity found;", "change the quantity we accept;", "reject the lot, in whole or in part."],
          "The price and quantity we decide after inspection are final and binding for that lot. If you do not agree, you may withdraw the lot before collection and we will not purchase or sell it; no deduction or fee is charged for withdrawing before collection.",
        ] },
        { heading: "5. Unsafe produce", body: ["Produce that is unsafe or unfit for sale will be rejected. This includes, for example, banned or excess pesticide or chemical residue, mould, rot, contamination, foreign matter, or adulteration (mixing in other grades, stones, water or colour). We may report serious cases to the authorities and may suspend or remove your account."] },
        { heading: "6. No guarantee of sale", body: ["Listing produce does not guarantee that it will be bought. A sale happens only when a buyer accepts your lot (at a price or through an auction or negotiation) and we confirm it with you. Registration and inspection are free."] },
        { heading: "7. Your Farmer ID", body: ["We give each farmer one permanent Farmer ID (for example ATX-F-7K3Q9X2M), created from your mobile number the first time you list. The same ID is used for every listing, inspection report, receipt and support conversation. Quote it whenever you contact us."] },
        { heading: "8. Changes to this declaration", body: ["If we change this declaration, we publish the new version here with a new version number and ask you to accept it the next time you list produce. Listings you already made stay under the version you accepted."] },
      ]}
    />
  );
}
