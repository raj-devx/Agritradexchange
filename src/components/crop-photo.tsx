import { ProductArt } from "@/components/produce-art";
import { cn } from "@/lib/cn";

/** Product image slot (4:3). Uses original illustrations until real photography is supplied. */
export function CropPhoto({
  cropName,
  categoryKey,
  slug,
  className,
}: {
  cropName: string;
  categoryKey?: string;
  slug?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("relative aspect-[4/3] w-full overflow-hidden", className)}>
      <ProductArt name={cropName} slug={slug} categoryKey={categoryKey} className="absolute inset-0 size-full" />
    </div>
  );
}
