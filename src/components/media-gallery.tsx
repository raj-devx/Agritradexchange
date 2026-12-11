import { Film, Image as ImageIcon } from "lucide-react";

export type GalleryItem = { id: string; url: string; kind: string; contentType: string };

/** Photos open full-size in a new tab; videos play inline. Used by admin and agents. */
export function MediaGallery({ items, className = "" }: { items: GalleryItem[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <ul className={`grid grid-cols-2 gap-2 sm:grid-cols-3 ${className}`}>
      {items.map((m) => (
        <li key={m.id} className="overflow-hidden rounded-lg border border-black/10 bg-black/5">
          {m.kind === "video" ? (
            <video controls preload="metadata" playsInline className="aspect-video w-full bg-black">
              <source src={`/api/media/file/${m.id}`} type={m.contentType} />
            </video>
          ) : (
            <a href={`/api/media/file/${m.id}`} target="_blank" rel="noopener noreferrer" className="block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/api/media/file/${m.id}`} alt="Crop photo" loading="lazy" className="aspect-video w-full object-cover" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export function MediaCount({ items }: { items: { kind: string }[] }) {
  const photos = items.filter((m) => m.kind !== "video").length;
  const videos = items.length - photos;
  return (
    <span className="inline-flex items-center gap-2 text-xs font-medium text-leaf-600">
      {photos > 0 && (
        <span className="inline-flex items-center gap-1"><ImageIcon className="size-3.5" /> {photos}</span>
      )}
      {videos > 0 && (
        <span className="inline-flex items-center gap-1"><Film className="size-3.5" /> {videos}</span>
      )}
    </span>
  );
}
