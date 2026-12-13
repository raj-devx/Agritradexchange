import { photoFor } from "@/lib/photos";
import type { ReactNode } from "react";

/**
 * Original, hand-built SVG illustrations of each commodity (a vintage "specimen plate").
 * Drawn from scratch in code — no stock photos, emoji or third-party artwork, so there is no
 * copyright to clear. Swap in your own photographs later if you prefer.
 */

type Shape =
  | "round" | "oval" | "long" | "kidney" | "kernel" | "tear" | "lens" | "chana" | "cube" | "crystal"
  | "pod" | "chilli" | "puff" | "finger" | "leaf" | "bale" | "cake" | "peanut";

type Spec = { shape: Shape; fill: string; edge: string; size?: number; n?: number; alt?: string };

const SPECS: Record<string, Spec> = {
  wheat: { shape: "oval", fill: "#d9a441", edge: "#8a5f16", size: 7, n: 70 },
  "basmati-rice": { shape: "long", fill: "#f1e7c8", edge: "#a8946b", size: 9, n: 70 },
  "non-basmati-rice": { shape: "oval", fill: "#f4ecd2", edge: "#a8946b", size: 6.5, n: 80 },
  maize: { shape: "kernel", fill: "#e8b52d", edge: "#946a0c", size: 8, n: 60 },
  barley: { shape: "oval", fill: "#cfa85a", edge: "#7d5a1f", size: 7.5, n: 66 },
  jowar: { shape: "round", fill: "#e9dcc0", edge: "#9b8559", size: 6, n: 90, alt: "#b4552f" },
  bajra: { shape: "round", fill: "#a79a8a", edge: "#5d5246", size: 5, n: 110 },
  ragi: { shape: "round", fill: "#8a3d26", edge: "#4a1d10", size: 4, n: 140 },
  groundnut: { shape: "peanut", fill: "#d8a47a", edge: "#8a5430", size: 8, n: 42, alt: "#b4552f" },
  soybean: { shape: "round", fill: "#e6cf8a", edge: "#9b8236", size: 7, n: 64 },
  "mustard-seed": { shape: "round", fill: "#5b3d26", edge: "#2d1c0f", size: 4, n: 150 },
  "sesame-seed": { shape: "tear", fill: "#f0e4c4", edge: "#a38e5b", size: 5, n: 130 },
  "sunflower-seed": { shape: "tear", fill: "#3b3a38", edge: "#161514", size: 9, n: 56, alt: "#e9e5dc" },
  "castor-seed": { shape: "oval", fill: "#8a6a4f", edge: "#3e2c1d", size: 8, n: 54, alt: "#d9c7a8" },
  linseed: { shape: "tear", fill: "#8a4f26", edge: "#46230d", size: 5.5, n: 120 },
  "groundnut-soybean-mustard-oil-cake": { shape: "cake", fill: "#8a6a3f", edge: "#4a3418", size: 14, n: 22 },
  "raw-cotton": { shape: "puff", fill: "#fbf7ee", edge: "#b9ad93", size: 11, n: 16 },
  "cotton-bales": { shape: "bale", fill: "#f2ead7", edge: "#9b8c68", size: 62, n: 3 },
  cottonseed: { shape: "oval", fill: "#4a3a2a", edge: "#1e150c", size: 6, n: 80, alt: "#e9e2d2" },
  "cottonseed-oil-cake": { shape: "cake", fill: "#6d5532", edge: "#33250f", size: 14, n: 22 },
  turmeric: { shape: "finger", fill: "#d98a1c", edge: "#7a470a", size: 22, n: 14 },
  cumin: { shape: "long", fill: "#a98a4f", edge: "#5d4720", size: 9, n: 90, alt: "ridge" },
  coriander: { shape: "round", fill: "#cdb067", edge: "#7e6528", size: 7, n: 64, alt: "ridge" },
  "red-chilli": { shape: "chilli", fill: "#c0301e", edge: "#6d140a", size: 26, n: 14 },
  "black-pepper": { shape: "round", fill: "#2d2723", edge: "#0f0c0a", size: 6, n: 80, alt: "rough" },
  cardamom: { shape: "pod", fill: "#7fa05a", edge: "#3e5a24", size: 13, n: 24 },
  fennel: { shape: "long", fill: "#a9b27a", edge: "#5a6330", size: 10, n: 70, alt: "ridge" },
  fenugreek: { shape: "cube", fill: "#c99a3e", edge: "#785316", size: 6, n: 100 },
  chana: { shape: "chana", fill: "#d2a054", edge: "#85591d", size: 8, n: 60 },
  toor: { shape: "round", fill: "#d6a64a", edge: "#8a6218", size: 6.5, n: 80 },
  moong: { shape: "oval", fill: "#6f9a4a", edge: "#365720", size: 6, n: 90 },
  urad: { shape: "oval", fill: "#2f2a26", edge: "#0f0d0b", size: 6, n: 90 },
  masoor: { shape: "lens", fill: "#d0733a", edge: "#7a3512", size: 6.5, n: 90 },
  "raw-sugar": { shape: "crystal", fill: "#d1a463", edge: "#8a6224", size: 4, n: 160 },
  "refined-sugar": { shape: "crystal", fill: "#fbf9f3", edge: "#aaa291", size: 4, n: 160 },
  jaggery: { shape: "cake", fill: "#b9702a", edge: "#5e3410", size: 18, n: 12 },
  "raw-tobacco": { shape: "leaf", fill: "#9a7a2c", edge: "#4f3b0f", size: 34, n: 6 },
};

const BY_CATEGORY: Record<string, string> = {
  grains: "wheat", oilseeds: "groundnut", fiber: "raw-cotton", spices: "cumin", pulses: "chana", commercial: "jaggery",
};

function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Item({ spec, s, r }: { spec: Spec; s: number; r: () => number }): ReactNode {
  const { shape, fill, edge, alt } = spec;
  const sw = Math.max(0.5, s * 0.07);
  const hi = (
    <ellipse cx={-s * 0.18} cy={-s * 0.22} rx={s * 0.22} ry={s * 0.12} fill="#fff" opacity={0.35} />
  );
  switch (shape) {
    case "round":
      return (
        <>
          <circle r={s * 0.5} fill={fill} stroke={edge} strokeWidth={sw} />
          {alt === "ridge" && <path d={`M${-s * 0.3} 0H${s * 0.3}M0 ${-s * 0.3}V${s * 0.3}`} stroke={edge} strokeWidth={sw * 0.7} opacity={0.5} />}
          {alt === "rough" && <circle cx={s * 0.12} cy={s * 0.1} r={s * 0.1} fill={edge} opacity={0.5} />}
          {alt && alt[0] === "#" && r() > 0.8 && <circle r={s * 0.5} fill={alt} stroke={edge} strokeWidth={sw} />}
          {hi}
        </>
      );
    case "oval":
      return (
        <>
          <ellipse rx={s * 0.62} ry={s * 0.4} fill={fill} stroke={edge} strokeWidth={sw} />
          {alt && alt[0] === "#" && <path d={`M${-s * 0.5} 0Q0 ${-s * 0.3} ${s * 0.5} 0`} fill="none" stroke={alt} strokeWidth={sw * 1.4} opacity={0.8} />}
          <path d={`M${-s * 0.4} 0H${s * 0.4}`} stroke={edge} strokeWidth={sw * 0.6} opacity={0.35} />
          {hi}
        </>
      );
    case "long":
      return (
        <>
          <path d={`M${-s * 0.7} 0Q0 ${-s * 0.34} ${s * 0.7} 0Q0 ${s * 0.34} ${-s * 0.7} 0Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          {alt === "ridge" && <path d={`M${-s * 0.5} ${-s * 0.06}H${s * 0.5}M${-s * 0.5} ${s * 0.08}H${s * 0.5}`} stroke={edge} strokeWidth={sw * 0.7} opacity={0.55} />}
          {hi}
        </>
      );
    case "kernel":
      return (
        <>
          <path d={`M${-s * 0.4} ${-s * 0.5}H${s * 0.4}Q${s * 0.55} ${s * 0.1} ${s * 0.15} ${s * 0.5}H${-s * 0.15}Q${-s * 0.55} ${s * 0.1} ${-s * 0.4} ${-s * 0.5}Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          {hi}
        </>
      );
    case "tear":
      return (
        <>
          <path d={`M${-s * 0.55} 0Q${-s * 0.1} ${-s * 0.42} ${s * 0.6} 0Q${-s * 0.1} ${s * 0.42} ${-s * 0.55} 0Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          {alt && alt[0] === "#" && <path d={`M${-s * 0.4} 0Q0 ${-s * 0.2} ${s * 0.4} 0`} stroke={alt} strokeWidth={sw * 2} fill="none" opacity={0.7} />}
          {hi}
        </>
      );
    case "lens":
      return (
        <>
          <ellipse rx={s * 0.5} ry={s * 0.5} fill={fill} stroke={edge} strokeWidth={sw} />
          <path d={`M${-s * 0.5} 0H${s * 0.5}`} stroke={edge} strokeWidth={sw * 0.7} opacity={0.5} />
          {hi}
        </>
      );
    case "chana":
      return (
        <>
          <path d={`M${-s * 0.5} ${s * 0.05}Q${-s * 0.55} ${-s * 0.5} ${s * 0.05} ${-s * 0.5}Q${s * 0.2} ${-s * 0.62} ${s * 0.3} ${-s * 0.4}Q${s * 0.6} ${-s * 0.1} ${s * 0.3} ${s * 0.4}Q${-s * 0.1} ${s * 0.65} ${-s * 0.5} ${s * 0.05}Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          {hi}
        </>
      );
    case "peanut":
      return (
        <>
          <path d={`M${-s * 0.55} ${-s * 0.2}Q${-s * 0.6} ${-s * 0.5} ${-s * 0.2} ${-s * 0.4}Q${s * 0.05} ${-s * 0.3} ${s * 0.2} ${-s * 0.4}Q${s * 0.6} ${-s * 0.5} ${s * 0.55} ${-s * 0.1}Q${s * 0.6} ${s * 0.4} ${s * 0.2} ${s * 0.35}Q${-s * 0.05} ${s * 0.25} ${-s * 0.2} ${s * 0.4}Q${-s * 0.6} ${s * 0.45} ${-s * 0.55} ${-s * 0.2}Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          <path d={`M${-s * 0.4} ${-s * 0.1}Q${-s * 0.1} ${-s * 0.25} ${s * 0.1} ${-s * 0.05}`} stroke={alt} strokeWidth={sw * 0.8} fill="none" opacity={0.6} />
          {hi}
        </>
      );
    case "cube":
      return <rect x={-s * 0.45} y={-s * 0.35} width={s * 0.9} height={s * 0.7} rx={s * 0.12} fill={fill} stroke={edge} strokeWidth={sw} />;
    case "crystal":
      return (
        <>
          <rect x={-s * 0.5} y={-s * 0.5} width={s} height={s} fill={fill} stroke={edge} strokeWidth={sw * 0.8} />
          <path d={`M${-s * 0.5} ${-s * 0.5}L${s * 0.5} ${s * 0.5}`} stroke="#fff" strokeWidth={sw * 0.6} opacity={0.5} />
        </>
      );
    case "pod":
      return (
        <>
          <path d={`M${-s * 0.5} 0Q0 ${-s * 0.5} ${s * 0.5} 0Q0 ${s * 0.5} ${-s * 0.5} 0Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          <path d={`M${-s * 0.4} 0Q0 ${-s * 0.16} ${s * 0.4} 0M${-s * 0.4} 0Q0 ${s * 0.16} ${s * 0.4} 0M${-s * 0.4} 0H${s * 0.4}`} fill="none" stroke={edge} strokeWidth={sw * 0.6} opacity={0.55} />
        </>
      );
    case "chilli":
      return (
        <>
          <path d={`M${-s * 0.5} ${-s * 0.1}Q0 ${-s * 0.25} ${s * 0.45} ${s * 0.15}Q${s * 0.6} ${s * 0.3} ${s * 0.5} ${s * 0.32}Q${s * 0.05} ${s * 0.12} ${-s * 0.5} ${s * 0.12}Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          <path d={`M${-s * 0.5} ${-s * 0.04}l${-s * 0.1} ${-s * 0.1}`} stroke="#4b6a2e" strokeWidth={sw * 2} strokeLinecap="round" />
          <path d={`M${-s * 0.3} ${-s * 0.1}Q0 ${-s * 0.16} ${s * 0.2} ${-s * 0.04}`} stroke="#fff" strokeWidth={sw * 0.8} fill="none" opacity={0.35} />
        </>
      );
    case "puff":
      return (
        <>
          {[[-0.3, 0.1, 0.42], [0.25, 0.05, 0.4], [0, -0.28, 0.42], [-0.05, 0.25, 0.36]].map(([x, y, rr], i) => (
            <circle key={i} cx={x * s} cy={y * s} r={rr * s} fill={fill} stroke={edge} strokeWidth={sw * 0.8} />
          ))}
          <ellipse cx={s * 0.02} cy={s * 0.3} rx={s * 0.12} ry={s * 0.08} fill="#6e5a3c" />
        </>
      );
    case "finger":
      return (
        <>
          <path d={`M${-s * 0.5} ${-s * 0.1}Q${-s * 0.3} ${-s * 0.26} ${s * 0.1} ${-s * 0.2}Q${s * 0.5} ${-s * 0.18} ${s * 0.5} ${s * 0.05}Q${s * 0.4} ${s * 0.22} ${s * 0.05} ${s * 0.2}Q${-s * 0.4} ${s * 0.22} ${-s * 0.5} ${-s * 0.1}Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          {[-0.25, -0.05, 0.15, 0.32].map((x, i) => (
            <path key={i} d={`M${x * s} ${-s * 0.17}Q${(x + 0.03) * s} 0 ${x * s} ${s * 0.18}`} stroke={edge} strokeWidth={sw * 0.6} fill="none" opacity={0.5} />
          ))}
        </>
      );
    case "leaf":
      return (
        <>
          <path d={`M${-s * 0.5} 0Q${-s * 0.1} ${-s * 0.42} ${s * 0.5} 0Q${-s * 0.1} ${s * 0.42} ${-s * 0.5} 0Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          <path d={`M${-s * 0.5} 0H${s * 0.45}`} stroke={edge} strokeWidth={sw} opacity={0.7} />
          <path d={`M${-s * 0.2} 0l${s * 0.15} ${-s * 0.18}M${s * 0.05} 0l${s * 0.15} ${-s * 0.15}M${-s * 0.2} 0l${s * 0.15} ${s * 0.18}M${s * 0.05} 0l${s * 0.15} ${s * 0.15}`} stroke={edge} strokeWidth={sw * 0.6} opacity={0.5} />
        </>
      );
    case "bale":
      return (
        <>
          <rect x={-s * 0.5} y={-s * 0.3} width={s} height={s * 0.6} rx={s * 0.04} fill={fill} stroke={edge} strokeWidth={sw} />
          {[-0.28, 0, 0.28].map((x, i) => (
            <path key={i} d={`M${x * s} ${-s * 0.3}V${s * 0.3}`} stroke="#6b5a3a" strokeWidth={sw * 1.2} />
          ))}
          <path d={`M${-s * 0.45} ${-s * 0.1}Q${-s * 0.2} ${-s * 0.18} 0 ${-s * 0.1}M${-s * 0.4} ${s * 0.12}Q${-s * 0.1} ${s * 0.06} ${s * 0.3} ${s * 0.12}`} stroke={edge} strokeWidth={sw * 0.5} fill="none" opacity={0.5} />
        </>
      );
    case "cake":
      return (
        <>
          <path d={`M${-s * 0.5} ${-s * 0.28}L${-s * 0.3} ${-s * 0.5}H${s * 0.45}L${s * 0.5} ${-s * 0.2}L${s * 0.35} ${s * 0.45}H${-s * 0.45}Z`} fill={fill} stroke={edge} strokeWidth={sw} />
          <path d={`M${-s * 0.3} ${-s * 0.5}L${-s * 0.3} ${-s * 0.15}L${s * 0.5} ${-s * 0.2}`} fill="none" stroke={edge} strokeWidth={sw * 0.6} opacity={0.4} />
          <ellipse cx={-s * 0.15} cy={-s * 0.32} rx={s * 0.18} ry={s * 0.07} fill="#fff" opacity={0.22} />
        </>
      );
  }
}

export function cropArtSlug(slug: string, categoryKey?: string): string {
  if (SPECS[slug]) return slug;
  const hit = Object.keys(SPECS).find((k) => slug.startsWith(k));
  return hit ?? BY_CATEGORY[categoryKey ?? ""] ?? "wheat";
}

export function CropArtSvg({
  slug,
  categoryKey,
  className = "",
  label,
  frame = false,
}: {
  slug: string;
  categoryKey?: string;
  className?: string;
  label?: string;
  frame?: boolean;
}) {
  const key = cropArtSlug(slug, categoryKey);
  const spec = SPECS[key];
  const r = rng(key);
  const n = spec.n ?? 60;

  // pile: a mound — dense at the base, narrowing to a peak; drawn back (top) to front (bottom)
  const bale = spec.shape === "bale";
  const rotLimit = bale ? 6 : spec.shape === "cake" || spec.shape === "leaf" ? 50 : 360;
  const items = bale
    ? [
        { x: 62, y: 112, rot: -2, sc: 1, k: 0 },
        { x: 138, y: 112, rot: 2, sc: 1, k: 0 },
        { x: 100, y: 78, rot: -3, sc: 1, k: 0 },
      ]
    : Array.from({ length: Math.round(n * 1.7) }, () => {
        const t = Math.pow(r(), 0.7); // bias toward the base
        const y = 56 + t * 70;
        const half = 14 + t * 76;
        const x = 100 + (r() + r() - 1) * half;
        const rot = rotLimit === 360 ? r() * 360 : (r() * 2 - 1) * rotLimit;
        const sc = 0.85 + r() * 0.35;
        return { x, y, rot, sc, k: r() };
      }).sort((a, b) => a.y - b.y);

  return (
    <svg
      viewBox="0 0 200 150"
      role="img"
      aria-label={label ?? `${key.replace(/-/g, " ")} illustration`}
      className={`${frame ? "plate " : ""}${className}`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={`bg-${key}`} cx="50%" cy="38%" r="75%">
          <stop offset="0" stopColor="#f7fbf4" />
          <stop offset="1" stopColor="#d8e9d3" />
        </radialGradient>
      </defs>
      <rect width="200" height="150" fill={`url(#bg-${key})`} />
      <ellipse cx="100" cy="134" rx="84" ry="9" fill="#0d4a29" opacity="0.14" />
      {items.map((it, i) => (
        <g key={i} transform={`translate(${it.x.toFixed(1)} ${it.y.toFixed(1)}) rotate(${it.rot.toFixed(0)})`}>
          <Item spec={spec} s={spec.size! * it.sc * (bale ? 1 : 1.3)} r={r} />
        </g>
      ))}
      {frame && <rect x="5" y="5" width="190" height="140" fill="none" stroke="#1b8f43" strokeWidth="0.8" opacity="0.35" />}
    </svg>
  );
}

/** Tiny round illustration used where an emoji icon used to sit (menus, chips, search). */
export function CropIcon({ slug = "", categoryKey, className = "size-5" }: { slug?: string; categoryKey?: string; className?: string }) {
  return (
    <span className={`inline-block shrink-0 overflow-hidden rounded-full ring-1 ring-leaf/40 ${className}`} aria-hidden>
      <CropArtSvg slug={slug} categoryKey={categoryKey} frame={false} className="block size-full scale-[1.9]" />
    </span>
  );
}

/** Real photograph for a crop (falls back to a category photo). */
export function CropArt({ slug, categoryKey, className = "", label }: { slug: string; categoryKey?: string; className?: string; label?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photoFor(label, slug, categoryKey)} alt={label ?? ""} loading="lazy" decoding="async" className={`aspect-[4/3] object-cover ${className}`} />
  );
}
