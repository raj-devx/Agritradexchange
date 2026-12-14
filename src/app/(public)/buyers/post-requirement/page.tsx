import { FormBand } from "@/components/form-band";
import type { Metadata } from "next";
import { HERO, HERO_BY_CATEGORY } from "@/lib/heroes";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { getCrop } from "@/lib/crop-index";
import { BuyerRequirementForm } from "@/components/forms/buyer-requirement-form";

export const instant = false;

export const metadata: Metadata = {
  title: "Post a Buying Requirement",
  description: "Tell us what you need to source — commodity, quality, quantity, location and delivery.",
};

export default async function PostRequirementPage({
  searchParams,
}: {
  searchParams: Promise<{ commodity?: string; qty?: string }>;
}) {
  const { commodity, qty } = await searchParams;
  const qtyKg = Number(qty);
  const crop = commodity ? getCrop(commodity) : undefined;
  return (
    <>
      <PageHeader
        image={HERO.market}
        eyebrow="For Buyers"
        title="Post a buying requirement"
        subtitle="Specify what you need to source. Our procurement team validates the requirement and begins matching verified farmer supply."
      />
      <FormBand image={HERO.spice}>
            <BuyerRequirementForm defaultCommodity={crop?.en} defaultQuantityKg={Number.isFinite(qtyKg) && qtyKg > 0 && qtyKg <= 1_000_000 ? qtyKg : undefined} />
          </FormBand>
    </>
  );
}
