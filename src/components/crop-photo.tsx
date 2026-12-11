import Image from "next/image";
import { CropArt } from "@/components/crop-art";
import { cn } from "@/lib/cn";

// Placeholder photography from the v2.0 design mockup; swap files in /public/img when real photos are ready.
const BY_NAME: [RegExp, string][] = [
  [/onion/i, "prod-onion"],
  [/wheat/i, "prod-wheat"],
  [/tomato/i, "prod-tomato"],
  [/mango/i, "prod-mango"],
];
const BY_CATEGORY: Record<string, string> = {
  grains: "cat-grains",
  spices: "cat-spices",
  pulses: "cat-pulses",
  commercial: "cat-cash-crops",
  fiber: "cat-cash-crops",
};

export function photoFor(cropName: string, categoryKey?: string): string | null {
  const hit = BY_NAME.find(([re]) => re.test(cropName));
  if (hit) return hit[1];
  return (categoryKey && BY_CATEGORY[categoryKey]) || null;
}

export function CropPhoto({
  cropName,
  categoryKey,
  slug,
  className,
  priority,
}: {
  cropName: string;
  categoryKey?: string;
  slug?: string;
  className?: string;
  priority?: boolean;
}) {
  const file = photoFor(cropName, categoryKey);
  if (!file) return <CropArt slug={slug ?? ""} categoryKey={categoryKey ?? ""} label={cropName} className={className} />;
  return (
    <div className={cn("relative aspect-[4/3] w-full overflow-hidden", className)}>
      <Image src={`/img/${file}.jpg`} alt={cropName} fill priority={priority} sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
    </div>
  );
}
