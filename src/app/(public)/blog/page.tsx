import type { Metadata } from "next";
import { HERO, HERO_BY_CATEGORY } from "@/lib/heroes";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { BlogCard } from "@/components/blog-card";
import { JsonLd } from "@/components/json-ld";
import { POSTS } from "@/lib/blog";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

const DESCRIPTION =
  "Practical guides on selling and sourcing agricultural commodities in India — grading, mandi vs direct selling, export basics, storage and quality for groundnut, cumin, cotton, pulses and more.";

export const metadata: Metadata = {
  title: "Agri Trade Insights & Guides",
  description: DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Agri Trade Insights & Guides · ${SITE_NAME}`,
    description: DESCRIPTION,
    url: absoluteUrl("/blog"),
    type: "website",
  },
};

const catId = (c: string) => `cat-${c.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export default function BlogIndexPage() {
  const [featured, ...rest] = POSTS;
  const categories = [...new Set(POSTS.map((p) => p.category))];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `${SITE_NAME} Insights`,
          description: DESCRIPTION,
          url: absoluteUrl("/blog"),
          blogPost: POSTS.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            url: absoluteUrl(`/blog/${p.slug}`),
            datePublished: p.date,
          })),
        }}
      />
      <PageHeader
        image={HERO.tea}
        eyebrow="Insights"
        title="Agri Trade Insights & Guides"
        subtitle="Straightforward, practical reading for farmers and buyers — how produce is graded, priced, stored and traded."
      />

      <section className="py-14 sm:py-20">
        <Container>
          {POSTS.length === 0 ? (
            <p className="rounded-3xl border border-dashed border-black/15 bg-cream/50 p-12 text-center text-ink/60">
              Articles are on the way. Check back soon.
            </p>
          ) : (
            <>
              {categories.length > 1 && (
                <nav aria-label="Article categories" className="mb-10 flex flex-wrap gap-2">
                  {categories.map((c) => (
                    <a
                      key={c}
                      href={`#${catId(c)}`}
                      className="rounded-full border border-brand/15 bg-white px-4 py-1.5 text-sm font-semibold text-brand shadow-sm transition-all hover:-translate-y-0.5 hover:border-leaf/40 hover:bg-leaf/5"
                    >
                      {c}
                    </a>
                  ))}
                </nav>
              )}

              <Reveal className="mb-12">
                <BlogCard post={featured} featured />
              </Reveal>

              {rest.length > 0 && (
                <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((p) => (
                    <BlogCard key={p.slug} post={p} />
                  ))}
                </Reveal>
              )}

              <div className="mt-16 space-y-12">
                {categories.map((c) => (
                  <div key={c} id={catId(c)} className="scroll-mt-24">
                    <h2 className="ornament text-xs font-bold uppercase tracking-[0.2em] text-leaf">{c}</h2>
                    <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                      {POSTS.filter((p) => p.category === c).map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={`/blog/${p.slug}`}
                            className="link-underline pb-0.5 text-sm font-medium text-ink/80 hover:text-brand"
                          >
                            {p.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}
        </Container>
      </section>
    </>
  );
}
