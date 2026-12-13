"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2 } from "lucide-react";

/** Inline editor for a lot's marketplace price (₹/kg). Empty = "price on request". */
export function PriceCell({
  id,
  value,
  action,
}: {
  id: string;
  value: number | null;
  action: (id: string, value: string) => Promise<{ ok: boolean; error?: string } | undefined>;
}) {
  const [v, setV] = useState(value == null ? "" : String(value));
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);
  const router = useRouter();
  const dirty = v !== (value == null ? "" : String(value));
  return (
    <form
      className="flex items-center gap-1"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const r = await action(id, v);
          setMsg(r && !r.ok ? (r.error ?? "Invalid") : null);
          router.refresh();
        });
      }}
    >
      <input
        inputMode="decimal"
        value={v}
        onChange={(e) => setV(e.target.value)}
        placeholder="—"
        aria-label="Price per kg"
        className="w-20 rounded-md border border-black/15 bg-white px-2 py-1.5 text-xs outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/25"
      />
      <button disabled={!dirty || pending} className="rounded-md bg-leaf p-1.5 text-white disabled:opacity-30" aria-label="Save price">
        {pending ? <Loader2 className="size-3.5 animate-spin" /> : <Check className="size-3.5" />}
      </button>
      {msg && <span className="text-[10px] text-red-600">{msg}</span>}
    </form>
  );
}
