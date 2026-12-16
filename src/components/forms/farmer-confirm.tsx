"use client";

import { useState } from "react";
import Link from "next/link";
import { ShieldCheck, AlertTriangle } from "lucide-react";
import { DECLARATION_CLAUSES, DECLARATION_INTRO, DECLARATION_TITLE, DECLARATION_UI, type Lang } from "@/lib/declaration";
import type { FarmerValues } from "@/lib/validation";
import { SubmitButton } from "./fields";

/** Step 2 of listing produce: the farmer reviews the listing and confirms the Farmer Declaration. */
export function FarmerConfirm({
  lang,
  values,
  mediaCount,
  pending,
  error,
  onBack,
  onConfirm,
}: {
  lang: Lang;
  values: FarmerValues;
  mediaCount: number;
  pending: boolean;
  error?: string;
  onBack: () => void;
  onConfirm: () => void;
}) {
  const clauses = DECLARATION_CLAUSES[lang];
  const ui = DECLARATION_UI[lang];
  const [ticked, setTicked] = useState<boolean[]>(() => clauses.map(() => false));
  const [agree, setAgree] = useState(false);
  const all = agree && ticked.every(Boolean);

  const rows: [string, string][] = [
    ["Name", values.fullName],
    ["Mobile", `+91 ${values.mobile}`],
    ["Crop", values.cropName],
    ["Quantity", `${values.expectedQuantity} ${values.unit}`],
    ["Location", `${values.village}, ${values.district}, ${values.state}`],
    ["Photos / videos", mediaCount ? `${mediaCount} file${mediaCount === 1 ? "" : "s"}` : "None added"],
  ];

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-leaf/10 ring-1 ring-leaf/25">
          <ShieldCheck className="size-6 text-leaf" />
        </span>
        <div>
          <h3 className="font-display text-2xl font-bold text-brand">{DECLARATION_TITLE[lang]}</h3>
          <p className="mt-1 text-sm text-ink/65">{DECLARATION_INTRO[lang]}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-black/10 bg-white p-4">
        <p className="text-xs font-bold uppercase tracking-wider text-ink/50">{ui.summary}</p>
        <dl className="mt-2 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
          {rows.map(([k, v]) => (
            <div key={k} className="flex gap-2">
              <dt className="w-28 shrink-0 text-ink/55">{k}</dt>
              <dd className="font-medium text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="space-y-2.5">
        {clauses.map((c, i) => (
          <li key={c.title}>
            <label className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors ${ticked[i] ? "border-leaf/40 bg-leaf/5" : "border-black/10 bg-cream/60 hover:border-leaf/30"}`}>
              <input
                type="checkbox"
                checked={ticked[i]}
                onChange={(e) => setTicked((t) => t.map((v, j) => (j === i ? e.target.checked : v)))}
                className="mt-0.5 size-4 shrink-0 accent-leaf"
              />
              <span>
                <b className="block text-ink">{i + 1}. {c.title}</b>
                <span className="mt-0.5 block leading-relaxed text-ink/70">{c.text}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>

      <div className="flex items-start gap-2 rounded-xl border border-gold/40 bg-gold/10 p-3 text-xs text-ink/75">
        <AlertTriangle className="mt-0.5 size-4 shrink-0 text-gold-600" />
        <span>
          <Link href="/farmer-declaration" target="_blank" className="font-semibold text-brand underline">{ui.readFull}</Link>
          {" · "}{ui.sendingNote}
        </span>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-black/10 bg-white p-3.5 text-sm font-medium text-ink">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-leaf" />
        <span>{ui.accept}</span>
      </label>

      {error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
      {!all && <p className="text-xs text-ink/55">{ui.mustTick}</p>}

      <div className="flex flex-col gap-3 sm:flex-row-reverse">
        <SubmitButton pending={pending} disabled={!all} onClick={onConfirm} type="button">{ui.confirm}</SubmitButton>
        <button type="button" onClick={onBack} disabled={pending} className="rounded-xl border border-black/10 px-5 py-3 text-sm font-semibold text-ink/75 hover:bg-cream">
          {ui.back}
        </button>
      </div>
    </div>
  );
}
