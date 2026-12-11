import { z } from "zod";

export const MAX_MEDIA_FILES = 6;
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const VIDEO_TYPES = ["video/mp4", "video/quicktime", "video/webm"];
export const MEDIA_TYPES = [...IMAGE_TYPES, ...VIDEO_TYPES];

export const kindOf = (contentType: string): "image" | "video" =>
  VIDEO_TYPES.includes(contentType) ? "video" : "image";

/** Only accept URLs that point at a Vercel Blob store (ours is private; public kept for safety). */
export function isTrustedMediaUrl(url: string): boolean {
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      (u.hostname.endsWith(".private.blob.vercel-storage.com") || u.hostname.endsWith(".public.blob.vercel-storage.com"))
    );
  } catch {
    return false;
  }
}

export const mediaItemSchema = z
  .object({
    url: z.string().url().max(600),
    contentType: z.enum(MEDIA_TYPES as [string, ...string[]]),
    sizeBytes: z.number().int().positive().max(MAX_VIDEO_BYTES),
  })
  .refine((m) => isTrustedMediaUrl(m.url), "Untrusted media URL")
  .refine(
    (m) => kindOf(m.contentType) === "video" || m.sizeBytes <= MAX_IMAGE_BYTES,
    "Image too large",
  );

export const mediaListSchema = z.array(mediaItemSchema).max(MAX_MEDIA_FILES);
export type MediaItem = z.infer<typeof mediaItemSchema>;
