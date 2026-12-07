import type { Metadata } from "next";
import { CropIcon } from "@/components/crop-art";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import { Container } from "@/components/container";
import { Aurora } from "@/components/aurora";
import { Reveal } from "@/components/reveal";
import { Magnetic } from "@/components/magnetic";
import { ButtonLink } from "@/components/ui/button";
import { BlogCard, formatPostDate } from "@/components/blog-card";
import { LangSwitch } from "@/components/blog-localized";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { POSTS, getPost } from "@/lib/blog";
import { getCrop } from "@/lib/crop-index";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const instant = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: {
      canonical: `/blog/${post.slug}`,
      languages: {
        en: `/blog/${post.slug}`,
        hi: `/hi/blog/${post.slug}`,
        "x-default": `/blog/${post.slug}`,
      },
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: "article",
      publishedTime: post.date,
      siteName: SITE_NAME,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = absoluteUrl(`/blog/${post.slug}`);
  const related = (post.relatedCrops ?? []).map(getCrop).filter((c) => c !== undefined);
  const more = POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      keywords: post.keywords.join(", "),
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE_NAME },
      publisher: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faqs?.length) {
    jsonLd.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="grain relative overflow-hidden bg-brand text-cream">
        <Aurora />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
        />
        <Container className="relative z-[1] py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-cream/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-cream/90">{post.category}</span>
          </nav>
          <div className="mb-4"><LangSwitch current="en" slug={post.slug} /></div>
          <span className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-gold/25 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold backdrop-blur">
            {post.category}
          </span>
          <h1
            className="mt-4 max-w-4xl animate-fade-up text-3xl text-white sm:text-5xl"
            style={{ animationDelay: "80ms" }}
          >
            {post.title}
          </h1>
          <p
            className="mt-5 flex animate-fade-up items-center gap-2 text-sm text-cream/70"
            style={{ animationDelay: "160ms" }}
          >
            <Clock className="size-4 text-gold" />
            {formatPostDate(post.date)} · {post.readMinutes} min read · {SITE_NAME}
          </p>
        </Container>
      </section>

      <article className="py-12 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="min-w-0 max-w-3xl">
            {post.intro.map((p, i) => (
              <p key={i} className="mb-5 text-lg leading-relaxed text-ink/80">
                {p}
              </p>
            ))}

            {post.sections.map((s) => (
              <section key={s.heading} id={slugify(s.heading)} className="mt-10 scroll-mt-24">
                <h2 className="text-2xl text-brand sm:text-3xl">{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="mt-4 leading-relaxed text-ink/75">
                    {p}
                  </p>
                ))}
                {s.bullets && (
                  <ul className="mt-4 space-y-2.5">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex gap-3 leading-relaxed text-ink/75">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-gold" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {post.faqs && post.faqs.length > 0 && (
              <section id="faqs" className="mt-14 scroll-mt-24">
                <h2 className="text-2xl text-brand sm:text-3xl">Frequently asked questions</h2>
                <div className="mt-5">
                  <FaqList faqs={post.faqs} />
                </div>
              </section>
            )}

            {related.length > 0 && (
              <section className="mt-14">
                <h2 className="text-xl text-brand">Related commodity guides</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {related.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/commodities/${c.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-2 text-sm font-semibold text-brand shadow-sm transition-all hover:-translate-y-0.5 hover:border-leaf/40"
                    >
                      <CropIcon slug={c.slug} categoryKey={c.categoryKey} />
                      {c.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <div className="grain relative mt-14 overflow-hidden rounded-3xl bg-brand p-8 text-cream">
              <Aurora grid={false} />
              <div className="relative z-[1]">
                <h2 className="text-2xl text-white">Ready to trade smarter?</h2>
                <p className="mt-2 max-w-lg text-sm text-cream/75">
                  Farmers can register produce for free; buyers can post a requirement and get matched.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Magnetic>
                    <ButtonLink href="/register/farmer" variant="gold">
                      Register your produce <ArrowRight className="size-4" />
                    </ButtonLink>
                  </Magnetic>
                  <Magnetic>
                    <ButtonLink
                      href="/buyers/post-requirement"
                      variant="outline"
                      className="glass border-white/30 text-white hover:bg-white/10"
                    >
                      Post a requirement
                    </ButtonLink>
                  </Magnetic>
                </div>
              </div>
            </div>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-3xl border border-black/5 bg-white p-5 shadow-[var(--shadow-soft)]">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">In this article</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {post.sections.map((s) => (
                    <li key={s.heading}>
                      <a href={`#${slugify(s.heading)}`} className="link-underline pb-0.5 text-ink/70 hover:text-brand">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                  {post.faqs && post.faqs.length > 0 && (
                    <li>
                      <a href="#faqs" className="link-underline pb-0.5 text-ink/70 hover:text-brand">
                        FAQs
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            </div>
          </aside>
        </Container>
      </article>

      {more.length > 0 && (
        <section className="bg-cream py-16">
          <Container>
            <h2 className="text-2xl text-brand sm:text-3xl">More articles</h2>
            <Reveal className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </Reveal>
          </Container>
        </section>
      )}
    </>
  );
}
