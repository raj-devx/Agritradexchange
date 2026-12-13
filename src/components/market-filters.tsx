"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, LayoutGrid, MapPin, BadgeCheck } from "lucide-react";

type Opt = { value: string; label: string };

function Pill({ icon, name, value, options, onChange, prefix }: { icon?: React.ReactNode; name: string; value: string; options: Opt[]; onChange: (v: string) => void; prefix?: string }) {
  return (
    <label className="relative inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-sm font-medium text-ink shadow-[0_1px_4px_rgba(0,0,0,0.08)] ring-1 ring-black/5 focus-within:ring-2 focus-within:ring-leaf/40">
      {icon}
      {prefix && <span className="text-ink/60">{prefix}</span>}
      <span className="sr-only">{name}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="cursor-pointer appearance-none bg-transparent pr-5 outline-none">
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 size-4 text-ink/60" />
    </label>
  );
}

export function MarketFilters({ categories, states, grades }: { categories: Opt[]; states: string[]; grades: string[] }) {
  const router = useRouter();
  const sp = useSearchParams();
  const set = (key: string, v: string) => {
    const next = new URLSearchParams(sp.toString());
    if (v) next.set(key, v);
    else next.delete(key);
    next.delete("page");
    const qs = next.toString();
    router.push(qs ? `/marketplace?${qs}` : "/marketplace");
  };
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Pill name="Category" icon={<LayoutGrid className="size-4 text-ink/70" />} value={sp.get("category") ?? ""} onChange={(v) => set("category", v)} options={[{ value: "", label: "All Categories" }, ...categories]} />
      <Pill name="Location" icon={<MapPin className="size-4 text-ink/70" />} value={sp.get("state") ?? ""} onChange={(v) => set("state", v)} options={[{ value: "", label: "Location" }, ...states.map((s) => ({ value: s, label: s }))]} />
      <Pill name="Quality grade" icon={<BadgeCheck className="size-4 text-ink/70" />} value={sp.get("grade") ?? ""} onChange={(v) => set("grade", v)} options={[{ value: "", label: "Quality Grade" }, ...grades.map((g) => ({ value: g, label: g }))]} />
      <div className="ml-auto">
        <Pill name="Sort" prefix="Sort:" value={sp.get("sort") ?? ""} onChange={(v) => set("sort", v)} options={[{ value: "", label: "Newest" }, { value: "oldest", label: "Oldest" }, { value: "qty", label: "Quantity" }]} />
      </div>
    </div>
  );
}
