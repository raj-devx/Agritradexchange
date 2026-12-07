import { notFound } from "next/navigation";
import { LocalizedPost, postMetadata } from "@/components/blog-localized";
import { POSTS } from "@/lib/blog";
import { hasTranslation } from "@/lib/blog/localized";

export const instant = false;

export function generateStaticParams() {
  return POSTS.filter((p) => hasTranslation("hi", p.slug)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return postMetadata("hi", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!hasTranslation("hi", slug)) notFound();
  return <LocalizedPost lang="hi" slug={slug} />;
}
