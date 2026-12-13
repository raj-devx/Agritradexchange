/**
 * Soft-focus farmland at sunrise, drawn in code (sky glow, sun, tree line, crop rows, bokeh).
 * Stands in for a photographic backdrop; swap for a real photo whenever one is available.
 */
export function HeroBackdrop() {
  // crop-row guide lines converging on a vanishing point
  const rows = Array.from({ length: 15 }, (_, i) => -420 + i * 200);
  const bokeh = [
    [140, 120, 26], [310, 70, 18], [520, 150, 22], [860, 95, 30], [1010, 170, 20], [1210, 80, 24], [1330, 190, 16], [70, 250, 14],
  ];
  return (
    <svg aria-hidden viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id="hb-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3d27f" />
          <stop offset="0.35" stopColor="#c9d68f" />
          <stop offset="0.6" stopColor="#6f9f55" />
        </linearGradient>
        <linearGradient id="hb-field" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a8f3c" />
          <stop offset="0.5" stopColor="#2c7230" />
          <stop offset="1" stopColor="#14501f" />
        </linearGradient>
        <radialGradient id="hb-sun" cx="0.2" cy="0.16" r="0.5">
          <stop offset="0" stopColor="#fffbe6" stopOpacity="1" />
          <stop offset="0.25" stopColor="#ffe9a0" stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffd36a" stopOpacity="0" />
        </radialGradient>
        <filter id="hb-blur-s" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id="hb-blur-m" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14" /></filter>
        <filter id="hb-blur-l" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="30" /></filter>
      </defs>
      <rect width="1440" height="760" fill="url(#hb-sky)" />
      <rect width="1440" height="760" fill="url(#hb-sun)" />

      {/* distant tree line */}
      <g filter="url(#hb-blur-m)" fill="#3d7a35" opacity="0.9">
        {Array.from({ length: 22 }, (_, i) => (
          <ellipse key={i} cx={i * 70 - 20} cy={300 + ((i * 37) % 40)} rx={60 + ((i * 53) % 40)} ry={70 + ((i * 29) % 50)} />
        ))}
      </g>
      <g filter="url(#hb-blur-m)" fill="#2c6a2c" opacity="0.85">
        {Array.from({ length: 18 }, (_, i) => (
          <ellipse key={i} cx={i * 86 + 10} cy={350 + ((i * 41) % 30)} rx={70 + ((i * 31) % 40)} ry={60 + ((i * 23) % 40)} />
        ))}
      </g>

      {/* field */}
      <path d="M0 400 C400 380 1000 380 1440 405 L1440 760 L0 760 Z" fill="url(#hb-field)" />
      <g filter="url(#hb-blur-s)" stroke="#8fd16d" strokeOpacity="0.28" strokeWidth="26" strokeLinecap="round">
        {rows.map((x, i) => (
          <line key={i} x1={720 + (x - 720) * 0.12} y1="410" x2={x} y2="780" />
        ))}
      </g>
      <g filter="url(#hb-blur-m)" fill="#a9e07a" opacity="0.32">
        {Array.from({ length: 16 }, (_, i) => (
          <ellipse key={i} cx={i * 100} cy={470 + ((i * 47) % 200)} rx={55} ry={14} />
        ))}
      </g>

      {/* bokeh light */}
      <g filter="url(#hb-blur-s)" fill="#fff6c8" opacity="0.5">
        {bokeh.map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} />
        ))}
      </g>
      <rect width="1440" height="760" fill="url(#hb-sun)" filter="url(#hb-blur-l)" opacity="0.6" />
    </svg>
  );
}
