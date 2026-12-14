import { FormBand } from "@/components/form-band";
import type { Metadata } from "next";
import { HERO, HERO_BY_CATEGORY } from "@/lib/heroes";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { FarmerRegistrationForm } from "@/components/forms/farmer-registration-form";

export const metadata: Metadata = {
  title: "Register Your Produce",
  description: "Free farmer registration — reach more buyers with quality-based pricing.",
};

export default function RegisterFarmerPage() {
  return (
    <>
      <PageHeader
        image={HERO.paddy}
        eyebrow="For Farmers"
        title="Register your produce"
        subtitle="Free and mobile-friendly. An agent will follow up to inspect quality and share a transparent offer."
      />
      <FormBand image={HERO.terrace}>
            <FarmerRegistrationForm />
          </FormBand>
    </>
  );
}
