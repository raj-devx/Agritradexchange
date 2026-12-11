import { ArrowRight, Clock } from "lucide-react";
import { SpotlightCard } from "@/components/spotlight-card";
import type { Post } from "@/lib/blog/types";

export function formatPostDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function BlogCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  return (
    <SpotlightCard
      href={`/blog/${post.slug}`}
      spot="rgba(226,162,51,0.18)"
      className="group gborder flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] sm:p-7"
    >
      <span className="inline-flex w-fit rounded-full bg-leaf/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-leaf-600">
        {post.category}
      </span>
      <h3
        className={`mt-4 font-display font-bold leading-snug text-brand ${featured ? "text-2xl sm:text-3xl" : "text-lg"}`}
      >
        {post.title}
      </h3>
      <p className={`mt-2 text-ink/65 ${featured ? "text-base" : "text-sm"} leading-relaxed`}>
        {post.excerpt}
      </p>
      <div className="mt-auto flex items-center justify-between pt-5 text-xs text-ink/50">
        <span className="flex items-center gap-1.5">
          <Clock className="size-3.5" />
          {formatPostDate(post.date)} · {post.readMinutes} min read
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-leaf transition-all group-hover:gap-2">
          Read <ArrowRight className="size-4" />
        </span>
      </div>
    </SpotlightCard>
  );
}
