export type ChartPoint = { label: string; value: number };

/**
 * Dependency-free responsive line + area chart (server-rendered SVG).
 * Native <title> tooltips on each point keep it accessible without client JS.
 */
export function LineChart({
  points,
  format = (n) => String(n),
  className = "",
  title = "Price trend",
}: {
  points: ChartPoint[];
  format?: (n: number) => string;
  className?: string;
  title?: string;
}) {
  const W = 640, H = 240, PL = 56, PR = 16, PT = 16, PB = 28;
  if (points.length === 0) return null;

  const vals = points.map((p) => p.value);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (lo === hi) { lo -= 1; hi += 1; }
  const pad = (hi - lo) * 0.12;
  const nonNeg = lo >= 0;
  lo -= pad; hi += pad;
  if (nonNeg && lo < 0) lo = 0;

  const x = (i: number) => PL + (points.length === 1 ? (W - PL - PR) / 2 : (i / (points.length - 1)) * (W - PL - PR));
  const y = (v: number) => PT + (1 - (v - lo) / (hi - lo)) * (H - PT - PB);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(" ");
  const area = `${line} L${x(points.length - 1).toFixed(1)} ${H - PB} L${x(0).toFixed(1)} ${H - PB} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => lo + (hi - lo) * t);
  const xi = points.length <= 8 ? points.map((_, i) => i) : [0, Math.floor((points.length - 1) / 2), points.length - 1];
  const last = points[points.length - 1];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${title}, latest ${format(last.value)}`} className={`w-full ${className}`}>
      <defs>
        <linearGradient id="lc-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1b8f43" stopOpacity="0.28" />
          <stop offset="1" stopColor="#1b8f43" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={PL} x2={W - PR} y1={y(t)} y2={y(t)} stroke="#1c2a22" strokeOpacity="0.08" />
          <text x={PL - 8} y={y(t) + 4} textAnchor="end" fontSize="13" fill="#1c2a22" fillOpacity="0.7">{format(t)}</text>
        </g>
      ))}
      <path d={area} fill="url(#lc-fill)" />
      <path d={line} fill="none" stroke="#1b8f43" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {points.map((p, i) => (
        <circle key={i} cx={x(i)} cy={y(p.value)} r={points.length > 30 ? 2 : 3.5} fill="#fff" stroke="#1b8f43" strokeWidth="2">
          <title>{`${p.label}: ${format(p.value)}`}</title>
        </circle>
      ))}
      {xi.map((i) => (
        <text key={i} x={x(i)} y={H - 8} textAnchor={i === 0 ? "start" : i === points.length - 1 ? "end" : "middle"} fontSize="13" fill="#1c2a22" fillOpacity="0.7">
          {points[i].label}
        </text>
      ))}
    </svg>
  );
}
