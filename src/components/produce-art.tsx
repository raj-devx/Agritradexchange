import { photoFor } from "@/lib/photos";
import { CropArt } from "@/components/crop-art";

/**
 * Original, code-drawn produce illustrations with studio-style shading (no stock photos).
 * Fruit/veg kinds get lit, glossy renderings; everything else falls back to the grain/seed pile art.
 */
type Kind = "tomato" | "mango" | "onion";

const KINDS: [RegExp, Kind][] = [
  [/tomato/i, "tomato"],
  [/mango/i, "mango"],
  [/onion/i, "onion"],
];

export function produceKind(name: string): Kind | null {
  return KINDS.find(([re]) => re.test(name))?.[1] ?? null;
}

function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LEAF = "M0 0C14 -14 40 -16 58 -2C40 10 14 12 0 0Z";

function Tomato({ x, y, s, rot }: { x: number; y: number; s: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="26" rx="24" ry="5" fill="#000" opacity="0.18" />
      <path d="M0 -24C22 -26 30 -6 28 8C26 24 12 30 0 30C-12 30 -26 24 -28 8C-30 -6 -22 -26 0 -24Z" fill="url(#t-body)" />
      <path d="M0 -24C22 -26 30 -6 28 8C26 24 12 30 0 30" fill="none" stroke="#7a1208" strokeWidth="1" opacity="0.35" />
      <ellipse cx="-10" cy="-10" rx="7" ry="4" fill="#fff" opacity="0.55" transform="rotate(-30 -10 -10)" />
      <g fill="#2f7a2a" stroke="#1d5a1a" strokeWidth="0.6">
        {[0, 72, 144, 216, 288].map((a) => (
          <path key={a} d="M0 0C4 -4 10 -3 12 2C8 5 3 4 0 0Z" transform={`translate(0 -22) rotate(${a}) scale(1.2)`} />
        ))}
      </g>
      <rect x="-1" y="-30" width="2.4" height="9" rx="1" fill="#3a7d2a" />
    </g>
  );
}

function Mango({ x, y, s, rot }: { x: number; y: number; s: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="2" cy="32" rx="28" ry="5" fill="#000" opacity="0.16" />
      <path d="M-4 -30C18 -34 36 -14 34 8C32 26 14 34 -6 32C-26 30 -34 12 -30 -6C-27 -20 -16 -28 -4 -30Z" fill="url(#m-body)" />
      <path d="M-4 -30C-2 -34 6 -36 8 -32" fill="none" stroke="#6d4a14" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="-12" cy="-12" rx="9" ry="5" fill="#fff" opacity="0.45" transform="rotate(-35 -12 -12)" />
      <path d="M22 18C14 26 0 28 -10 26" fill="none" stroke="#d5532a" strokeWidth="5" opacity="0.28" strokeLinecap="round" />
    </g>
  );
}

function Onion({ x, y, s, rot }: { x: number; y: number; s: number; rot: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <ellipse cx="0" cy="26" rx="25" ry="5" fill="#000" opacity="0.16" />
      <path d="M0 -30C6 -22 8 -18 18 -12C32 -4 32 20 14 28C6 31 -6 31 -14 28C-32 20 -32 -4 -18 -12C-8 -18 -6 -22 0 -30Z" fill="url(#o-body)" />
      <g fill="none" stroke="#6e1f4d" strokeWidth="0.8" opacity="0.4">
        <path d="M-6 -20C-20 -6 -20 14 -8 28" />
        <path d="M0 -22C-8 -4 -8 14 0 30" />
        <path d="M6 -20C18 -6 18 14 8 28" />
      </g>
      <ellipse cx="-11" cy="-4" rx="5" ry="9" fill="#fff" opacity="0.35" transform="rotate(20 -11 -4)" />
      <path d="M-3 -30L0 -38L3 -30" fill="#c9a24a" />
    </g>
  );
}

export function ProduceArt({ kind, className = "", label }: { kind: Kind; className?: string; label?: string }) {
  const r = seeded(kind);
  // a small pile, back row first
  const spots: { x: number; y: number; s: number; rot: number }[] = [];
  const rows = [
    { y: 58, n: 3, sc: 0.62 },
    { y: 84, n: 4, sc: 0.72 },
    { y: 112, n: 3, sc: 0.82 },
  ];
  for (const row of rows) {
    for (let i = 0; i < row.n; i++) {
      const spread = 150 / row.n;
      spots.push({
        x: 25 + spread * (i + 0.5) + (r() - 0.5) * 14,
        y: row.y + (r() - 0.5) * 8,
        s: row.sc * (0.9 + r() * 0.25),
        rot: (r() - 0.5) * 40,
      });
    }
  }
  const Fruit = kind === "tomato" ? Tomato : kind === "mango" ? Mango : Onion;
  const bg =
    kind === "tomato" ? ["#f3f8ee", "#cfe4c6"] : kind === "mango" ? ["#fbf8ec", "#e2ecc9"] : ["#f8f3f6", "#e9dde6"];
  return (
    <svg viewBox="0 0 200 150" role="img" aria-label={label ?? kind} className={className} preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id={`pg-${kind}`} cx="50%" cy="35%" r="80%">
          <stop offset="0" stopColor={bg[0]} />
          <stop offset="1" stopColor={bg[1]} />
        </radialGradient>
        <radialGradient id="t-body" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#ff6a52" />
          <stop offset="0.55" stopColor="#d9261a" />
          <stop offset="1" stopColor="#8f1208" />
        </radialGradient>
        <radialGradient id="m-body" cx="35%" cy="30%" r="85%">
          <stop offset="0" stopColor="#ffe36b" />
          <stop offset="0.5" stopColor="#f4a81f" />
          <stop offset="1" stopColor="#c9651a" />
        </radialGradient>
        <radialGradient id="o-body" cx="35%" cy="30%" r="85%">
          <stop offset="0" stopColor="#e3a6c9" />
          <stop offset="0.55" stopColor="#b2527f" />
          <stop offset="1" stopColor="#6f2450" />
        </radialGradient>
      </defs>
      <rect width="200" height="150" fill={`url(#pg-${kind})`} />
      <path d={LEAF} fill="#3d8a3a" opacity="0.55" transform="translate(-6 30) rotate(-20) scale(1.1)" />
      <path d={LEAF} fill="#2f7a2a" opacity="0.5" transform="translate(206 26) rotate(200) scale(1.1)" />
      {spots.map((p, i) => (
        <Fruit key={i} {...p} />
      ))}
    </svg>
  );
}

/** Real product photo for any crop name (falls back to a category photo). */
export function ProductArt({
  name,
  slug,
  categoryKey,
  className,
}: {
  name: string;
  slug?: string;
  categoryKey?: string;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photoFor(name, slug, categoryKey)} alt={name} loading="lazy" decoding="async" className={`object-cover ${className ?? ""}`} />
  );
}
