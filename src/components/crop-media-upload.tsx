"use client";

import { useEffect, useRef, useState } from "react";
import { upload } from "@vercel/blob/client";
import { Camera, Film, Loader2, X } from "lucide-react";
import { useLang } from "@/components/language-provider";
import { FARMER_T } from "@/lib/i18n";
import {
  IMAGE_TYPES,
  MAX_IMAGE_BYTES,
  MAX_MEDIA_FILES,
  MAX_VIDEO_BYTES,
  MEDIA_TYPES,
  kindOf,
  type MediaItem,
} from "@/lib/media";

type Item = MediaItem & { id: string; localUrl: string };

/**
 * Optional photo/video picker for the farmer registration form. Files upload
 * directly from the browser to object storage; the parent receives only the
 * resulting URLs and submits them with the form. Hidden if storage isn't set up.
 */
export function CropMediaUpload({
  onChange,
  onEnabled,
  requiredError,
}: {
  onChange: (items: MediaItem[]) => void;
  onEnabled?: (enabled: boolean) => void;
  requiredError?: string;
}) {
  const t = FARMER_T[useLang().lang];
  const [enabled, setEnabled] = useState(false);
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(0);
  const [error, setError] = useState<string>();
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/media/config")
      .then((r) => r.json())
      .then((d) => {
        if (!live) return;
        setEnabled(!!d.enabled);
        onEnabled?.(!!d.enabled);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    onChange(items.map(({ url, contentType, sizeBytes }) => ({ url, contentType, sizeBytes })));
  }, [items, onChange]);

  // reset after a successful registration (parent calls reset → remount via key is overkill; expose via event)
  useEffect(() => {
    const clear = () => setItems([]);
    window.addEventListener("atx:media-clear", clear);
    return () => window.removeEventListener("atx:media-clear", clear);
  }, []);

  if (!enabled) return null;

  async function onPick(files: FileList | null) {
    if (!files) return;
    setError(undefined);
    const room = MAX_MEDIA_FILES - items.length - busy;
    for (const file of Array.from(files).slice(0, Math.max(room, 0))) {
      const type = file.type === "" && /\.mov$/i.test(file.name) ? "video/quicktime" : file.type;
      const isVideo = kindOf(type) === "video";
      if (!MEDIA_TYPES.includes(type) || file.size > (isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES)) {
        setError(t.f_media_limit);
        continue;
      }
      setBusy((n) => n + 1);
      try {
        const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(-60);
        const blob = await upload(`crops/${safe}`, file, {
          access: "private",
          handleUploadUrl: "/api/media/upload",
          contentType: type,
        });
        setItems((prev) => [
          ...prev,
          { id: blob.url, url: blob.url, contentType: type, sizeBytes: file.size, localUrl: URL.createObjectURL(file) },
        ]);
      } catch {
        setError(t.f_media_err);
      } finally {
        setBusy((n) => n - 1);
      }
    }
    if (input.current) input.current.value = "";
  }

  const full = items.length + busy >= MAX_MEDIA_FILES;

  return (
    <div id="crop-media" className={`rounded-xl border bg-cream/70 p-4 ${requiredError && items.length === 0 ? "border-red-300" : "border-black/5"}`}>
      <p className="text-sm font-semibold text-brand">{t.f_media_title}</p>
      <p className="mt-0.5 text-xs text-ink/60">{t.f_media_sub}</p>
      {requiredError && items.length === 0 && busy === 0 && (
        <p role="alert" className="mt-2 text-xs font-semibold text-red-600">{requiredError}</p>
      )}

      {(items.length > 0 || busy > 0) && (
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
          {items.map((it) => (
            <li key={it.id} className="relative aspect-square overflow-hidden rounded-lg border border-black/10 bg-white">
              {kindOf(it.contentType) === "video" ? (
                <>
                  <video src={it.localUrl} muted playsInline className="size-full object-cover" />
                  <Film className="absolute bottom-1 left-1 size-4 rounded bg-black/55 p-0.5 text-white" />
                </>
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={it.localUrl} alt="" className="size-full object-cover" />
              )}
              <button
                type="button"
                aria-label={t.f_media_remove}
                onClick={() => setItems((p) => p.filter((x) => x.id !== it.id))}
                className="absolute right-1 top-1 flex size-6 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
              >
                <X className="size-3.5" />
              </button>
            </li>
          ))}
          {Array.from({ length: busy }).map((_, i) => (
            <li key={`b${i}`} className="flex aspect-square items-center justify-center rounded-lg border border-dashed border-leaf/40 bg-white text-leaf">
              <Loader2 className="size-5 animate-spin" aria-label={t.f_media_uploading} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          disabled={full}
          onClick={() => input.current?.click()}
          className="inline-flex items-center gap-2 rounded-lg border border-leaf/40 bg-white px-3.5 py-2 text-sm font-semibold text-leaf-600 transition-colors hover:bg-leaf/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Camera className="size-4" /> {t.f_media_add}
        </button>
        <span className="text-[11px] text-ink/50">{t.f_media_limit}</span>
      </div>
      {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}

      <input
        ref={input}
        type="file"
        multiple
        accept={[...IMAGE_TYPES, "video/mp4", "video/quicktime", "video/webm"].join(",")}
        className="sr-only"
        onChange={(e) => onPick(e.target.files)}
      />
    </div>
  );
}
