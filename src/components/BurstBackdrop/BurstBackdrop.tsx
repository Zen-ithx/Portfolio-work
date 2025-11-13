"use client";

import React, { useMemo } from "react";

/**
 * BurstBackdrop
 *  - Renders a comic-style burst (or a band) behind its parent.
 *  - It auto-scales to the parent's box, and you can enlarge it via `padding`.
 *  - Parent must be `position: relative`.
 */
type Props = {
  /** "burst" (spiky) or "band" (wide pill with clipped ends) */
  variant?: "burst" | "band";
  /** Extra pixels around the parent box the burst should extend */
  padding?: number;
  /** Main color */
  color?: string;
  /** Drop shadow opacity (0–1) */
  shadowOpacity?: number;
};

const BurstBackdrop: React.FC<Props> = ({
  variant = "burst",
  padding = 32,
  color = "#ff003e",
  shadowOpacity = 0.45,
}) => {
  // Build polygon points for a cleaner, comic-like star burst
  const points = useMemo(() => {
    if (variant !== "burst") return "";

    const spikes = 16;              // number of corners (even = nicer symmetry)
    const rOuter = 48;              // base outer radius in viewBox units
    const rInner = 32;              // base inner radius
    const jitter = 0.14;            // small irregularity to feel hand-drawn

    const arr: string[] = [];
    for (let i = 0; i < spikes; i++) {
      const t = (i / spikes) * Math.PI * 2;
      const isOuter = i % 2 === 0;
      const r = (isOuter ? rOuter : rInner) * (1 + (Math.random() - 0.5) * jitter);
      const x = 50 + r * Math.cos(t);
      const y = 50 + r * Math.sin(t);
      arr.push(`${x.toFixed(2)},${y.toFixed(2)}`);
    }
    return arr.join(" ");
  }, [variant]);

  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        inset: -padding,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {variant === "burst" ? (
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <defs>
            <filter id="bb-ds" x="-40%" y="-40%" width="180%" height="180%">
              <feOffset dx="0" dy="8" />
              <feColorMatrix
                type="matrix"
                values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${shadowOpacity} 0`}
              />
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <polygon
            filter="url(#bb-ds)"
            fill={color}
            stroke="rgba(0,0,0,.80)"
            strokeWidth="0.6"
            points={points}
          />
        </svg>
      ) : (
        // Band: a skewed rounded-rect that spans the whole parent
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <defs>
            <filter id="bb2-ds" x="-40%" y="-40%" width="180%" height="180%">
              <feOffset dx="0" dy="10" />
              <feColorMatrix
                type="matrix"
                values={`0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${shadowOpacity} 0`}
              />
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g filter="url(#bb2-ds)" transform="skewX(-8)">
            <rect
              x="2"
              y="30"
              width="96"
              height="40"
              rx="10"
              fill={color}
              stroke="rgba(0,0,0,.70)"
              strokeWidth="0.6"
            />
            {/* clipped arrow-ish ends */}
            <polygon fill={color} points="2,30 10,20 10,80 2,70" />
            <polygon fill={color} points="98,30 90,20 90,80 98,70" />
          </g>
        </svg>
      )}
    </div>
  );
};

export default BurstBackdrop;
