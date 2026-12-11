/**
 * Original vector landscape used behind the home hero: sunrise sky, rolling
 * hills and crop rows. Drawn in code (no photo / stock artwork), so no licensing.
 * A dark-left gradient keeps the white headline readable.
 */
export function HeroScape({ className = "" }: { className?: string }) {
  const rows = Array.from({ length: 14 }, (_, i) => i);
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 640"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
    >
      <defs>
        <linearGradient id="hs-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f7d6b" />
          <stop offset="0.45" stopColor="#8fbf7f" />
          <stop offset="0.8" stopColor="#f6d98b" />
          <stop offset="1" stopColor="#f9c870" />
        </linearGradient>
        <radialGradient id="hs-sun" cx="0.72" cy="0.62" r="0.5">
          <stop offset="0" stopColor="#fff4c4" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffe08a" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hs-shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#06311c" stopOpacity="0.82" />
          <stop offset="0.5" stopColor="#0d4a29" stopOpacity="0.42" />
          <stop offset="1" stopColor="#0d4a29" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="hs-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f9b3f" />
          <stop offset="1" stopColor="#1d6b2c" />
        </linearGradient>
      </defs>
      <rect width="1440" height="640" fill="url(#hs-sky)" />
      <rect width="1440" height="640" fill="url(#hs-sun)" />
      {/* far hills */}
      <path d="M0 360 C180 300 330 330 520 345 C720 360 860 300 1060 330 C1230 355 1340 320 1440 335 V640 H0Z" fill="#6fae5a" opacity="0.65" />
      <path d="M0 400 C220 350 380 395 590 392 C800 388 980 340 1180 372 C1300 392 1380 375 1440 380 V640 H0Z" fill="#4f9a45" opacity="0.8" />
      {/* tree line */}
      <g fill="#2f7a3a" opacity="0.85">
        {Array.from({ length: 22 }, (_, i) => (
          <ellipse key={i} cx={30 + i * 68 + (i % 3) * 9} cy={392 + (i % 4) * 4} rx={26 + (i % 3) * 8} ry={22 + (i % 2) * 8} />
        ))}
      </g>
      {/* field */}
      <path d="M0 430 C260 410 520 425 760 420 C1040 414 1240 428 1440 418 V640 H0Z" fill="url(#hs-ground)" />
      {/* converging crop rows */}
      <g stroke="#15622a" strokeOpacity="0.55" strokeWidth="5" strokeLinecap="round" fill="none">
        {rows.map((i) => {
          const x = -400 + i * 190;
          return <path key={i} d={`M${720 + (x - 720) * 0.1} 424 L${x} 650`} />;
        })}
      </g>
      <g stroke="#7fcf5a" strokeOpacity="0.5" strokeWidth="2.2" strokeLinecap="round" fill="none">
        {rows.map((i) => {
          const x = -340 + i * 190;
          return <path key={i} d={`M${720 + (x - 720) * 0.1} 424 L${x} 650`} />;
        })}
      </g>
      <rect width="1440" height="640" fill="url(#hs-shade)" />
    </svg>
  );
}
