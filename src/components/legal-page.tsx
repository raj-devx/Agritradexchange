import Link from "next/link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { HERO } from "@/lib/heroes";
import { BRAND } from "@/lib/brand";

export type LegalSection = { heading: string; body: (string | string[])[] };

/** Shared layout for policy pages: photo header, readable column, contact footer. */
export function LegalPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
  image = HERO.terrace,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  image?: string;
}) {
  return (
    <>
      <PageHeader image={image} eyebrow={eyebrow} title={title} subtitle={intro} />
      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl bg-white p-4 text-sm shadow-sm ring-1 ring-black/5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink/50">On this page</p>
              <ol className="space-y-1.5">
                {sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#s${i + 1}`} className="text-ink/75 hover:text-leaf">{i + 1}. {s.heading}</a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>
          <article className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10">
            <p className="text-sm text-ink/55">Last updated: {updated}</p>
            {sections.map((s, i) => (
              <section key={s.heading} id={`s${i + 1}`} className="mt-8 scroll-mt-24">
                <h2 className="text-xl font-extrabold text-ink sm:text-2xl">{i + 1}. {s.heading}</h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-ink/80">
                  {s.body.map((b, j) =>
                    Array.isArray(b) ? (
                      <ul key={j} className="list-disc space-y-1.5 pl-5">
                        {b.map((li) => <li key={li}>{li}</li>)}
                      </ul>
                    ) : (
                      <p key={j}>{b}</p>
                    ),
                  )}
                </div>
              </section>
            ))}
            <div className="mt-10 rounded-xl bg-cream p-5 text-sm text-ink/75">
              Questions about this page? Write to{" "}
              <a className="font-semibold text-leaf hover:underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>{" "}
              or call {BRAND.phone}. See also our{" "}
              <Link href="/privacy" className="font-semibold text-leaf hover:underline">Privacy Policy</Link>,{" "}
              <Link href="/terms" className="font-semibold text-leaf hover:underline">Terms of Use</Link> and{" "}
              <Link href="/refund-policy" className="font-semibold text-leaf hover:underline">Order &amp; Refund Policy</Link>.
            </div>
          </article>
        </Container>
      </section>
    </>
  );
}
