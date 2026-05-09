"use client";

/**
 * Stamped logo — loyalty-card silhouette with QR + stamps + stamp tool,
 * recreated from the brand reference. Sits on the dark coffee-800 chip in
 * Navbar/Footer.
 */
export function Logo({ size = 36 }: { size?: number }) {
  const checkPositions = [
    { cx: 14, cy: 14 },
    { cx: 19, cy: 14 },
    { cx: 24, cy: 14 },
    { cx: 14, cy: 19 },
    { cx: 19, cy: 19 },
  ];
  return (
    <div
      className="rounded-xl bg-coffee-800 flex items-center justify-center shadow-warm"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 32 32" fill="none">
        {/* Loyalty card */}
        <rect x="3" y="6" width="24" height="20" rx="3" fill="#FBF4E8" />

        {/* QR pattern (top-left of card) */}
        <rect x="6" y="9" width="2" height="2" rx="0.4" fill="#5B3A29" />
        <rect x="9" y="9" width="2" height="2" rx="0.4" fill="#5B3A29" />
        <rect x="6" y="12" width="2" height="2" rx="0.4" fill="#5B3A29" />
        <rect x="10" y="13" width="1" height="1" fill="#5B3A29" />

        {/* Stamp circles (5 visible + 1 empty) */}
        {checkPositions.map((p, i) => (
          <g key={i}>
            <circle cx={p.cx} cy={p.cy} r="2" stroke="#5B3A29" strokeWidth="0.7" fill="none" />
            <path
              d={`M${p.cx - 0.9} ${p.cy} L${p.cx - 0.2} ${p.cy + 0.7} L${p.cx + 1} ${p.cy - 0.7}`}
              stroke="#5B3A29"
              strokeWidth="0.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </g>
        ))}
        <circle cx="24" cy="19" r="2" stroke="#5B3A29" strokeWidth="0.7" fill="none" />

        {/* Stamp tool (bottom-right, overlapping card) */}
        <rect x="22" y="24" width="8" height="3" rx="1" fill="#5B3A29" />
        <rect x="24.5" y="20" width="3" height="4" rx="0.6" fill="#5B3A29" />
        <ellipse cx="26" cy="20" rx="1.6" ry="1" fill="#5B3A29" />
      </svg>
    </div>
  );
}
