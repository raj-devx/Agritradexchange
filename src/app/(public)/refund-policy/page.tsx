import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { HERO } from "@/lib/heroes";

export const metadata: Metadata = {
  title: "Order & Refund Policy",
  description: "How orders, cancellations, quality disputes and refunds work on AgriTradeXchange.",
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      image={HERO.market}
      eyebrow="Legal"
      title="Order & Refund Policy"
      intro="How an order moves from request to delivery, and what happens if something is not as agreed."
      updated="14 December 2026"
      sections={[
        { heading: "How orders work", body: [
          ["You place an order or quote request on the site. No online payment is taken at this stage.", "Our team checks availability, confirms the final price, quantity, packaging and delivery details with you, and issues an invoice.", "The order is binding once we confirm it in writing (message, email or invoice).", "Payment is made against the invoice using the method we share with you."],
        ] },
        { heading: "Prices and totals", body: ["Order totals shown on the site are calculated from the lot's current asking price per kg. Taxes, freight and packaging charges that are not shown are added on the invoice. The invoice price prevails."] },
        { heading: "Cancelling an order", body: [
          ["Before confirmation: you can cancel at any time at no charge by contacting us.", "After confirmation but before dispatch or collection: you can cancel, and any advance you have paid is refunded, less costs we have already incurred for inspection, packing or transport that cannot be recovered.", "After dispatch: cancellation is not possible; use the quality dispute process below if the goods are not as agreed."],
        ] },
        { heading: "Quality and quantity disputes", body: [
          "If delivered goods differ materially from the confirmed grade, moisture or quantity:",
          ["Tell us within 48 hours of delivery, with clear photos and, where possible, a sample.", "Do not use, sell or discard the goods until we have reviewed the complaint.", "Our quality team will inspect or compare against the original assessment report."],
          "If the complaint is upheld we will, at your choice where practical, replace the goods, adjust the price for the shortfall or difference in grade, or refund the affected amount.",
        ] },
        { heading: "Refunds", body: ["Approved refunds are paid to the original payment method or bank account within 7 to 10 working days of approval. Refunds are for the affected portion of the order only."] },
        { heading: "Perishable produce", body: ["Fruit and vegetables are perishable. Delivery windows and cold-chain arrangements are agreed per order, and complaints must be raised on the day of delivery. Natural variation in size and ripeness within the agreed grade is not a defect."] },
        { heading: "Farmers", body: ["A registration is not a guaranteed sale. If you accept an offer and later withdraw, tell us as early as possible. Where a buyer rejects goods for a reason covered by the agreed grade, we will work with you on a fair resolution, such as re-grading or re-selling the lot."] },
        { heading: "Contacting us about an order", body: ["Please quote your order or registration reference when you write or call us, so that we can resolve it quickly."] },
      ]}
    />
  );
}
