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
import { PageHeader } from "@/components/page-header";
import { SpotlightCard } from "@/components/spotlight-card";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { getCrop } from "@/lib/crop-index";
import { absoluteUrl, SITE_NAME } from "@/lib/site";
import {
  BLOG_UI, LANG_NAME, OG_LOCALE, blogPath, formatLocalDate, getLocalizedPost, getLocalizedPosts,
  type BlogLang,
} from "@/lib/blog/localized";
import type { Post } from "@/lib/blog/types";

const slugify = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

function alternates(slug?: string) {
  return {
    canonical: undefined as string | undefined,
    languages: {
      en: blogPath("en", slug),
      hi: blogPath("hi", slug),
      "x-default": blogPath("en", slug),
    },
  };
}

export function LangSwitch({ current, slug }: { current: BlogLang | "en"; slug?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      {(["en", "hi"] as const).map((l) =>
        l === current ? (
          <span key={l} lang={l} className="rounded-full bg-gold px-3 py-1 font-semibold text-brand">{LANG_NAME[l]}</span>
        ) : (
          <Link key={l} href={blogPath(l, slug)} hrefLang={l} lang={l} className="rounded-full border border-white/25 px-3 py-1 font-medium text-cream/85 hover:bg-white/10">
            {LANG_NAME[l]}
          </Link>
        ),
      )}
    </div>
  );
}

function LocalCard({ post, lang }: { post: Post; lang: BlogLang }) {
  const ui = BLOG_UI[lang];
  return (
    <SpotlightCard
      href={blogPath(lang, post.slug)}
      spot="rgba(233,198,90,0.18)"
      className="group gborder flex h-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white p-6 shadow-[var(--shadow-soft)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)] sm:p-7"
    >
      <span className="inline-flex w-fit rounded-full bg-leaf/10 px-3 py-1 text-[11px] font-bold tracking-wider text-leaf-600">
        {ui.categories[post.category]}
      </span>
      <h3 lang={lang} className="mt-4 text-lg font-bold leading-snug text-brand">{post.title}</h3>
      <p lang={lang} className="mt-2 text-sm leading-relaxed text-ink/65">{post.excerpt}</p>
      <div className="mt-auto flex items-center justify-between pt-5 text-xs text-ink/50">
        <span className="flex items-center gap-1.5">
          <Clock className="size-3.5" />
          {formatLocalDate(lang, post.date)} · {post.readMinutes} {ui.minRead}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-leaf transition-all group-hover:gap-2">
          {ui.read} <ArrowRight className="size-4" />
        </span>
      </div>
    </SpotlightCard>
  );
}

export function indexMetadata(lang: BlogLang): Metadata {
  const ui = BLOG_UI[lang];
  return {
    title: ui.indexTitle,
    description: ui.indexDesc,
    alternates: alternates(),
    openGraph: { title: `${ui.indexTitle} · ${SITE_NAME}`, description: ui.indexDesc, url: absoluteUrl(blogPath(lang)), type: "website", locale: OG_LOCALE[lang] },
  };
}

export function postMetadata(lang: BlogLang, slug: string): Metadata {
  const post = getLocalizedPost(lang, slug);
  if (!post) return { title: "Not found" };
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: alternates(slug),
    openGraph: { title: post.title, description: post.description, url: absoluteUrl(blogPath(lang, slug)), type: "article", publishedTime: post.date, siteName: SITE_NAME, locale: OG_LOCALE[lang] },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export function LocalizedIndex({ lang }: { lang: BlogLang }) {
  const ui = BLOG_UI[lang];
  const posts = getLocalizedPosts(lang);
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org", "@type": "Blog", inLanguage: lang,
          name: `${SITE_NAME} — ${ui.indexTitle}`, description: ui.indexDesc, url: absoluteUrl(blogPath(lang)),
          blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: absoluteUrl(blogPath(lang, p.slug)), datePublished: p.date, inLanguage: lang })),
        }}
      />
      <PageHeader eyebrow={ui.indexEyebrow} title={ui.indexTitle} subtitle={ui.indexSub} />
      <section className="py-14 sm:py-20">
        <Container>
          <div className="mb-8 rounded-full bg-brand/95 px-4 py-2 w-fit"><LangSwitch current={lang} /></div>
          <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => <LocalCard key={p.slug} post={p} lang={lang} />)}
          </Reveal>
        </Container>
      </section>
    </>
  );
}

export function LocalizedPost({ lang, slug }: { lang: BlogLang; slug: string }) {
  const ui = BLOG_UI[lang];
  const post = getLocalizedPost(lang, slug);
  if (!post) notFound();
  const url = absoluteUrl(blogPath(lang, slug));
  const related = (post.relatedCrops ?? []).map(getCrop).filter((c) => c !== undefined);
  const more = getLocalizedPosts(lang).filter((p) => p.slug !== slug).slice(0, 3);

  const jsonLd: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org", "@type": "Article", inLanguage: lang, headline: post.title, description: post.description,
      datePublished: post.date, dateModified: post.date, keywords: post.keywords.join(", "), mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE_NAME },
      publisher: { "@type": "Organization", name: SITE_NAME, url: absoluteUrl("/") },
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.home, item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: ui.blog, item: absoluteUrl(blogPath(lang)) },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
  if (post.faqs?.length) {
    jsonLd.push({
      "@context": "https://schema.org", "@type": "FAQPage", inLanguage: lang,
      mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
  }

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="grain relative overflow-hidden bg-brand text-cream">
        <Aurora />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
        <Container className="relative z-[1] py-14 sm:py-20">
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-cream/60">
            <Link href="/" className="hover:text-white">{ui.home}</Link>
            <span className="mx-2">/</span>
            <Link href={blogPath(lang)} className="hover:text-white">{ui.blog}</Link>
            <span className="mx-2">/</span>
            <span className="text-cream/90">{ui.categories[post.category]}</span>
          </nav>
          <div className="mb-4"><LangSwitch current={lang} slug={slug} /></div>
          <h1 lang={lang} className="max-w-4xl animate-fade-up text-3xl leading-snug text-white sm:text-5xl sm:leading-tight">{post.title}</h1>
          <p className="mt-5 flex items-center gap-2 text-sm text-cream/70">
            <Clock className="size-4 text-gold" />
            {formatLocalDate(lang, post.date)} · {post.readMinutes} {ui.minRead} · {SITE_NAME}
          </p>
        </Container>
      </section>

      <article lang={lang} className="py-12 sm:py-16">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <div className="min-w-0 max-w-3xl">
            {post.intro.map((p, i) => (
              <p key={i} className="mb-5 text-lg leading-relaxed text-ink/80">{p}</p>
            ))}
            {post.sections.map((s, si) => (
              <section key={si} id={`s${si + 1}`} className="mt-10 scroll-mt-24">
                <h2 className="text-2xl leading-snug text-brand sm:text-3xl">{s.heading}</h2>
                {s.paragraphs.map((p, i) => (
                  <p key={i} className="mt-4 leading-relaxed text-ink/75">{p}</p>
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
                <h2 className="text-2xl text-brand sm:text-3xl">{ui.faqHeading}</h2>
                <div className="mt-5"><FaqList faqs={post.faqs} /></div>
              </section>
            )}
            {related.length > 0 && (
              <section className="mt-14">
                <h2 className="text-xl text-brand">{ui.related}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {related.map((c) => (
                    <Link key={c.slug} href={`/commodities/${c.slug}`} className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-2 text-sm font-semibold text-brand shadow-sm transition-all hover:-translate-y-0.5 hover:border-leaf/40">
                      <CropIcon slug={c.slug} categoryKey={c.categoryKey} />{c.name}
                    </Link>
                  ))}
                </div>
              </section>
            )}
            <div className="grain relative mt-14 overflow-hidden rounded-3xl bg-brand p-8 text-cream">
              <Aurora grid={false} />
              <div className="relative z-[1]">
                <h2 className="text-2xl text-white">{ui.ctaTitle}</h2>
                <p className="mt-2 max-w-lg text-sm text-cream/75">{ui.ctaSub}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Magnetic><ButtonLink href="/register/farmer" variant="gold">{ui.ctaFarmer} <ArrowRight className="size-4" /></ButtonLink></Magnetic>
                  <Magnetic><ButtonLink href="/buyers/post-requirement" variant="outline" className="glass border-white/30 text-white hover:bg-white/10">{ui.ctaBuyer}</ButtonLink></Magnetic>
                </div>
              </div>
            </div>
          </div>
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-3xl border border-black/5 bg-white p-5 shadow-[var(--shadow-soft)]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-leaf">{ui.inArticle}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {post.sections.map((s, si) => (
                  <li key={si}><a href={`#s${si + 1}`} className="link-underline pb-0.5 text-ink/70 hover:text-brand">{s.heading}</a></li>
                ))}
                {post.faqs && post.faqs.length > 0 && (
                  <li><a href="#faqs" className="link-underline pb-0.5 text-ink/70 hover:text-brand">{ui.faqs}</a></li>
                )}
              </ul>
            </div>
          </aside>
        </Container>
      </article>

      {more.length > 0 && (
        <section className="bg-cream py-16">
          <Container>
            <h2 className="text-2xl text-brand sm:text-3xl">{ui.more}</h2>
            <Reveal className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => <LocalCard key={p.slug} post={p} lang={lang} />)}
            </Reveal>
          </Container>
        </section>
      )}
    </>
  );
}
