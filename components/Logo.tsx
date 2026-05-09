"use client";

/**
 * Stamped logo — loyalty card only (no stamp tool).
 * White card on dark coffee chip with:
 *   • QR icon top-left
 *   • 6 stamp circles in 2 rows × 3 cols
 *       - Row 1: ✓ ✓ ✓
 *       - Row 2: ✓ ✓ ○   (rightmost empty)
 */
export function Logo({ size = 38 }: { size?: number }) {
  const filled = [
    { cx: 13, cy: 17 },
    { cx: 19, cy: 17 },
    { cx: 25, cy: 17 },
    { cx: 13, cy: 23 },
    { cx: 19, cy: 23 },
  ];
  return (
    <div
      className="rounded-xl flex items-center justify-center overflow-hidden"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(135deg, #5B3A29 0%, #3D2718 100%)",
        boxShadow:
          "0 1px 0 rgba(255,255,255,0.10) inset, 0 8px 18px -6px rgba(91,58,41,0.45)",
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 36 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Stamped"
        style={{ display: "block" }}
      >
        {/* White loyalty card — centered, no overlap */}
        <rect x="3" y="5" width="30" height="22" rx="3.5" fill="#FFFFFF" />

        {/* QR icon (top-left of card) */}
        <g fill="#3D2718">
          <rect x="6" y="8.5" width="2.4" height="2.4" rx="0.4" />
          <rect x="9" y="8.5" width="2.4" height="2.4" rx="0.4" />
          <rect x="6" y="11.5" width="2.4" height="2.4" rx="0.4" />
          <rect x="9.6" y="12" width="1.4" height="1.4" rx="0.2" />
        </g>

        {/* 5 filled stamp circles (with checkmark) */}
        {filled.map((p, i) => (
          <g key={i}>
            <circle
              cx={p.cx}
              cy={p.cy}
              r="2.2"
              stroke="#3D2718"
              strokeWidth="0.7"
              fill="none"
            />
            <path
              d={`M ${p.cx - 1} ${p.cy + 0.05} L ${p.cx - 0.2} ${p.cy + 0.85} L ${p.cx + 1.1} ${p.cy - 0.7}`}
              stroke="#3D2718"
              strokeWidth="0.85"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        ))}

        {/* 6th: empty stamp (just the outline) */}
        <circle
          cx="25"
          cy="23"
          r="2.2"
          stroke="#3D2718"
          strokeWidth="0.7"
          fill="none"
        />
      </svg>
    </div>
  );
}
