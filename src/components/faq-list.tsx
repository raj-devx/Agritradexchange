import { ChevronDown } from "lucide-react";

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="space-y-3">
      {faqs.map((f) => (
        <details
          key={f.q}
          className="group rounded-2xl border border-black/5 bg-white p-5 shadow-[var(--shadow-soft)] transition-shadow open:shadow-[var(--shadow-lift)]"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-brand [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown className="size-5 shrink-0 text-leaf transition-transform duration-300 group-open:rotate-180" />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
