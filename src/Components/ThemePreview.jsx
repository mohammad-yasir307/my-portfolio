// Light-weight project visuals (pure SVG / CSS, only 1-2 slow transform
// animations). Used by the newer projects so that the Projects section
// stays smooth even with 8 projects.

const chip =
  "absolute rounded-full border border-white/15 bg-black/40 px-3 py-1.5 text-[8px] font-semibold tracking-[0.18em] text-white/80 sm:text-[10px]";

const Styles = () => (
  <style>{`
    @keyframes tpFloat {
      0%, 100% { transform: translate3d(0, 0, 0); }
      50% { transform: translate3d(0, -10px, 0); }
    }
    @keyframes tpDash {
      to { stroke-dashoffset: -60; }
    }
    .tp-float { animation: tpFloat 7s ease-in-out infinite; will-change: transform; }
    .tp-float-slow { animation: tpFloat 10s ease-in-out infinite reverse; will-change: transform; }
    .tp-dash { animation: tpDash 4s linear infinite; }
    @media (prefers-reduced-motion: reduce) {
      .tp-float, .tp-float-slow, .tp-dash { animation: none; }
    }
  `}</style>
);

/* FITNESS: activity rings + weekly bars */
const Rings = ({ accent }) => (
  <>
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <g transform="translate(850 280)" className="tp-float">
        {[
          { r: 170, c: accent, v: 0.82 },
          { r: 130, c: "#22D3EE", v: 0.64 },
          { r: 90, c: "#F472B6", v: 0.48 },
        ].map(({ r, c, v }) => {
          const len = 2 * Math.PI * r;
          return (
            <g key={r} transform="rotate(-90)">
              <circle r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="26" />
              <circle
                r={r}
                fill="none"
                stroke={c}
                strokeWidth="26"
                strokeLinecap="round"
                strokeDasharray={`${len * v} ${len}`}
              />
            </g>
          );
        })}
      </g>

      <g className="tp-float-slow">
        {[90, 150, 110, 190, 140, 220, 170].map((h, i) => (
          <rect
            key={i}
            x={110 + i * 62}
            y={330 - h}
            width="34"
            height={h}
            rx="10"
            fill={accent}
            opacity={0.18 + i * 0.07}
          />
        ))}
      </g>
    </svg>

    <span className={`${chip} right-[10%] top-[14%]`}>8,420 STEPS</span>
    <span className={`${chip} left-[9%] top-[10%]`}>12 DAY STREAK</span>
    <span className={`${chip} right-[28%] top-[52%]`}>540 KCAL</span>
  </>
);

/* TRAVEL: sun, mountains and a dashed route */
const Route = ({ accent }) => (
  <>
    <svg
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="tpSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f5f66" stopOpacity="0.55" />
          <stop offset="0.7" stopColor={accent} stopOpacity="0.28" />
          <stop offset="1" stopColor="#110906" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="1200" height="700" fill="url(#tpSky)" />
      <circle cx="840" cy="250" r="95" fill={accent} opacity="0.85" className="tp-float" />
      <circle cx="840" cy="250" r="160" fill={accent} opacity="0.12" />

      <polygon points="0,560 220,330 420,520 640,300 880,540 1040,380 1200,520 1200,700 0,700" fill="#0b1c22" opacity="0.9" />
      <polygon points="0,640 260,470 500,620 760,450 980,610 1200,500 1200,700 0,700" fill="#07121a" />

      <path
        d="M150 600 C 330 420, 520 560, 700 430 S 980 330, 1060 410"
        fill="none"
        stroke="#fff"
        strokeOpacity="0.75"
        strokeWidth="3"
        strokeDasharray="10 14"
        className="tp-dash"
      />
      <circle cx="150" cy="600" r="9" fill="#fff" />
      <circle cx="1060" cy="410" r="12" fill={accent} stroke="#fff" strokeWidth="3" />
    </svg>

    <span className={`${chip} right-[8%] top-[12%]`}>GOA / 4 DAYS</span>
    <span className={`${chip} left-[10%] top-[14%]`}>DAY 1 - 4 ITINERARY</span>
    <span className={`${chip} right-[22%] top-[58%]`}>EST. BUDGET INCLUDED</span>
  </>
);

/* CODE: editor window + snippet tags */
const Code = ({ accent }) => {
  const lines = [
    [14, 38, 22],
    [10, 55],
    [24, 30, 16],
    [8, 44, 26],
    [18, 62],
    [12, 28, 34],
    [30, 20],
    [10, 48, 14],
  ];
  const colors = [accent, "#F472B6", "#A3E635", "#FBBF24"];

  return (
    <>
      <div className="tp-float absolute right-[7%] top-[9%] hidden w-[46%] rounded-2xl border border-white/10 bg-black/45 p-4 sm:block">
        <div className="mb-4 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]" />
          <span className="ml-3 text-[9px] tracking-[0.2em] text-white/40">useDebounce.js</span>
        </div>

        <div className="space-y-2.5">
          {lines.map((line, i) => (
            <div key={i} className="flex items-center gap-2" style={{ paddingLeft: (i % 3) * 14 }}>
              <span className="w-4 text-[8px] text-white/25">{i + 1}</span>
              {line.map((w, j) => (
                <span
                  key={j}
                  className="h-2 rounded-full"
                  style={{
                    width: `${w}%`,
                    maxWidth: 140,
                    backgroundColor: colors[(i + j) % colors.length],
                    opacity: 0.55,
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <span className={`${chip} right-[8%] top-[6%] sm:hidden`}>useDebounce.js</span>
      <span className={`${chip} left-[9%] top-[10%]`}>#react</span>
      <span className={`${chip} left-[22%] top-[22%]`}>#hooks</span>
      <span className={`${chip} right-[10%] top-[50%]`}>COPIED</span>
    </>
  );
};

const motifs = { rings: Rings, route: Route, code: Code };

const ThemePreview = ({ motif = "rings", accent = "#fff", theme }) => {
  const Motif = motifs[motif] || Rings;

  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(ellipse 70% 60% at 75% 25%, ${theme?.glow2 ?? "#222"}aa, transparent 70%), ${
          theme?.base ?? "#080808"
        }`,
      }}
    >
      <Styles />
      <Motif accent={accent} />
    </div>
  );
};

export default ThemePreview;
