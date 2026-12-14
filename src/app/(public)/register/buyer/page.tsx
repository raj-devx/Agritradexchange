import { FormBand } from "@/components/form-band";
import type { Metadata } from "next";
import { HERO, HERO_BY_CATEGORY } from "@/lib/heroes";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { BuyerRegistrationForm } from "@/components/forms/buyer-registration-form";

export const metadata: Metadata = {
  title: "Register as a Buyer",
  description: "Create a buyer account to source verified agricultural supply in bulk.",
};

export default function RegisterBuyerPage() {
  return (
    <>
      <PageHeader
        image={HERO.spice}
        eyebrow="For Buyers"
        title="Register as a buyer"
        subtitle="Create an account so our team can verify you and share matched, quality-checked supply."
      />
      <FormBand image={HERO.harvest}>
            <BuyerRegistrationForm />
          </FormBand>
    </>
  );
}
