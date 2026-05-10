"use client";

import type { ReactNode } from "react";

/**
 * Reusable iPhone shell, coffee-tinted bezel, dynamic island, status bar.
 * Children render below the status bar (use `top-[58px]` inside the screen).
 *
 * `size` controls native pixel width (no transform/scale → bleibt knackscharf):
 *   sm  → 260 / 280 / 290    (Side-Phones in der „Die App"-Section)
 *   md  → 300 / 320 / 340    (Default für alle anderen Phones)
 *   lg  → 320 / 360 / 380    (Hero-Phone, „Die Lösung"-Phone, Center-Phone)
 */
type PhoneFrameSize = "sm" | "md" | "lg";

const SIZES: Record<PhoneFrameSize, string> = {
  sm: "w-[280px] sm:w-[300px] lg:w-[315px]",
  md: "w-[300px] sm:w-[320px] lg:w-[340px]",
  lg: "w-[320px] sm:w-[360px] lg:w-[380px]",
};

export function PhoneFrame({
  children,
  time = "18:23",
  size = "md",
}: {
  children: ReactNode;
  time?: string;
  size?: PhoneFrameSize;
}) {
  return (
    <div
      className="relative animate-float-slow"
      style={{
        backfaceVisibility: "hidden",
        WebkitFontSmoothing: "antialiased",
        transform: "translate3d(0, 0, 0)",
        willChange: "transform",
      }}
    >
      <div
        className={`relative ${SIZES[size]} bg-coffee-950 rounded-[52px] p-[3px]`}
        style={{
          border: "3px solid rgba(91,58,41,0.45)",
          boxShadow:
            "0 30px 80px -20px rgba(91,58,41,0.45), 0 12px 30px -10px rgba(91,58,41,0.30), 0 4px 8px rgba(91,58,41,0.10)",
        }}
      >
        <div
          className="relative bg-white rounded-[48px] overflow-hidden"
          style={{ aspectRatio: "9 / 19.5" }}
        >
          {/* Dynamic island */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[88px] h-[26px] bg-coffee-950 z-30 rounded-full" />

          {/* Status bar */}
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-6 pt-3 pb-1 text-[11px] font-bold text-stone-900">
            <span>{time}</span>
            <div className="flex items-center gap-1">
              <div className="flex gap-[2px]">
                <span className="w-[3px] h-[3px] rounded-full bg-stone-900" />
                <span className="w-[3px] h-[3px] rounded-full bg-stone-900" />
                <span className="w-[3px] h-[3px] rounded-full bg-stone-900" />
                <span className="w-[3px] h-[3px] rounded-full bg-stone-900" />
              </div>
              <svg width="13" height="9" viewBox="0 0 13 9" fill="none" className="ml-0.5">
                <path d="M6.5 8.2c.5 0 .9-.4.9-.9s-.4-.9-.9-.9-.9.4-.9.9.4.9.9.9zM3.4 5.1l1 .9c.5-.5 1.3-.9 2.1-.9s1.6.4 2.1.9l1-.9c-.8-.8-1.9-1.3-3.1-1.3s-2.3.5-3.1 1.3zM.5 2.2l.9.9c1.4-1.3 3.2-2.1 5.1-2.1 2 0 3.8.8 5.1 2.1l1-1C11 .5 8.8-.5 6.5-.5S2 .5.5 2.2z" fill="currentColor" />
              </svg>
              <div className="ml-1 w-[22px] h-[10px] border border-stone-900 rounded-[3px] relative">
                <div className="absolute inset-[1.5px] right-[2px] bg-stone-900 rounded-[1px]" />
                <div className="absolute -right-[3px] top-1/2 -translate-y-1/2 w-[2px] h-[5px] bg-stone-900 rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* Screen content area */}
          <div className="absolute inset-0 overflow-hidden">{children}</div>
        </div>
      </div>
    </div>
  );
}
