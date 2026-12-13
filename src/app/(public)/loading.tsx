import { Container } from "@/components/container";

/** Instant skeleton shown while a dynamic page streams in, so navigation never feels blank. */
export default function Loading() {
  return (
    <div className="min-h-[70vh] bg-[#f4f6f4]" aria-busy="true" aria-label="Loading">
      <div className="h-56 animate-pulse bg-gradient-to-r from-[#0d3a1d] to-[#1b6b36] sm:h-64" />
      <Container className="py-8">
        <div className="h-5 w-40 animate-pulse rounded bg-black/10" />
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="rounded-2xl bg-white p-2.5 ring-1 ring-black/5">
              <div className="aspect-[4/3] animate-pulse rounded-xl bg-black/10" />
              <div className="mt-3 h-4 w-2/3 animate-pulse rounded bg-black/10" />
              <div className="mt-2 h-4 w-1/3 animate-pulse rounded bg-black/10" />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
