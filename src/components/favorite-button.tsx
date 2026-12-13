"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/cn";

const KEY = "atx:saved-lots";
const read = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
};

/** Save a lot to a local wishlist (stored on this device only). */
export function FavoriteButton({ id, className, label }: { id: string; className?: string; label?: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => setOn(read().includes(id)), [id]);
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={on ? "Remove from saved lots" : "Save this lot"}
      onClick={() => {
        const cur = read();
        const next = cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id];
        localStorage.setItem(KEY, JSON.stringify(next));
        setOn(next.includes(id));
      }}
      className={cn("inline-flex items-center gap-1.5 text-ink/60 transition-colors hover:text-red-500", on && "text-red-500", className)}
    >
      <Heart className={cn("size-5", on && "fill-current")} />
      {label}
    </button>
  );
}
