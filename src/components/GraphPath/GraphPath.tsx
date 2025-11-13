"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

type AnyRef = React.MutableRefObject<HTMLElement | null>;

interface GraphPathProps {
  /** Refs to the nodes in order of appearance (title, featured, p1, p2, p3, …) */
  anchors: AnyRef[];
  /** Refs to the burst wrappers (same order). We cut the path under these. */
  burstHoles: AnyRef[];
  /** Ribbon color */
  color?: string;
}

/**
 * GraphPath
 *  - Draws a thick, zig-zag path that connects the centers/edges of each burst.
 *  - Uses an SVG mask so the path disappears underneath the bursts (looks attached).
 *  - Recomputes on resize/scroll.
 */
const GraphPath: React.FC<GraphPathProps> = ({ anchors, burstHoles, color = "#ff003e" }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [viewport, setViewport] = useState({ w: 0, h: 0 });
  const [pts, setPts] = useState<Array<{ x: number; y: number }>>([]);
  const [holes, setHoles] = useState<Array<{ x: number; y: number; w: number; h: number }>>([]);

  // Helper: convert DOM rect to SVG coords
  const toSvgXY = (clientX: number, clientY: number) => {
    const svg = svgRef.current!;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const m = svg.getScreenCTM();
    if (!m) return { x: clientX, y: clientY };
    const p = pt.matrixTransform(m.inverse());
    return { x: p.x, y: p.y };
  };

  // Compute points and hole rects
  const recompute = () => {
    const stage = svgRef.current?.ownerSVGElement ?? svgRef.current;
    if (!stage) return;

    const holesRects: Array<{ x: number; y: number; w: number; h: number }> = [];
    const centers: Array<{ x: number; y: number; r: DOMRect }> = [];

    burstHoles.forEach((r) => {
      const el = r.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const s = toSvgXY(rect.left, rect.top);
      const s2 = toSvgXY(rect.right, rect.bottom);
      holesRects.push({ x: s.x, y: s.y, w: s2.x - s.x, h: s2.y - s.y });
    });

    anchors.forEach((r) => {
      const el = r.current;
      if (!el) return;
      const inner = el.querySelector(":scope > div") as HTMLElement | null;
      const box = (inner ?? el).getBoundingClientRect();
      const c = toSvgXY(box.left + box.width / 2, box.top + box.height / 2);
      centers.push({ x: c.x, y: c.y, r: box });
    });

    // Build “edge attachment” points: connect from the edge of the current burst
    const edgePoints: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < centers.length; i++) {
      const c = centers[i];
      if (!holesRects[i]) continue;
      const hr = holesRects[i];

      // Decide which edge to attach (towards the next center)
      let attach: { x: number; y: number } = { x: hr.x + hr.w / 2, y: hr.y + hr.h }; // default: bottom center
      if (i < centers.length - 1) {
        const n = centers[i + 1];
        const dx = n.x - (hr.x + hr.w / 2);
        const dy = n.y - (hr.y + hr.h / 2);

        if (Math.abs(dx) > Math.abs(dy)) {
          // connect horizontally
          attach = {
            x: dx > 0 ? hr.x + hr.w : hr.x,
            y: hr.y + hr.h * 0.55,
          };
        } else {
          // connect vertically
          attach = {
            x: hr.x + hr.w / 2,
            y: dy > 0 ? hr.y + hr.h : hr.y,
          };
        }
      }
      edgePoints.push(attach);
    }

    // Add elbows to make a nice zig-zag between points
    const ribbon: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < edgePoints.length; i++) {
      const p = edgePoints[i];
      ribbon.push(p);
      const next = edgePoints[i + 1];
      if (!next) break;
      // elbow midway
      const midX = (p.x + next.x) / 2;
      const midY = (p.y + next.y) / 2;
      // choose a sharp elbow: horizontal then vertical (or vice versa)
      ribbon.push({ x: next.x, y: midY });
    }

    setPts(ribbon);
    setHoles(holesRects);

    // viewport (for viewBox size)
    const stageBox = (svgRef.current as SVGSVGElement).getBoundingClientRect();
    const s1 = toSvgXY(stageBox.left, stageBox.top);
    const s2 = toSvgXY(stageBox.right, stageBox.bottom);
    setViewport({ w: s2.x - s1.x, h: s2.y - s1.y });
  };

  useLayoutEffect(() => {
    recompute();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const onResize = () => recompute();
    const onScroll = () => {
      // throttle with rAF
      requestAnimationFrame(recompute);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const polyPoints = useMemo(
    () => pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "),
    [pts]
  );

  const gradientId = "gp-fade-" + Math.random().toString(36).slice(2);

  return (
    <>
      <svg
        ref={svgRef}
        className="path-scene"
        viewBox={`0 0 ${Math.max(viewport.w, 1)} ${Math.max(viewport.h, 1)}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          {/* mask to cut path under bursts */}
          <mask id="ribbonMask">
            <rect x="0" y="0" width={viewport.w} height={viewport.h} fill="white" />
            {holes.map((h, i) => (
              <rect
                key={i}
                x={h.x - 2}
                y={h.y - 2}
                width={h.w + 4}
                height={h.h + 4}
                rx="10"
                ry="10"
                fill="black"
              />
            ))}
          </mask>

          <filter id="ribbonShadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="12" stdDeviation="0" floodColor="black" floodOpacity="0.45" />
          </filter>

          {/* fade to red at the bottom */}
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,0,62,0)" />
            <stop offset="12%" stopColor={color} />
            <stop offset="100%" stopColor={color} />
          </linearGradient>
        </defs>

        {/* The ribbon */}
        {polyPoints && (
          <polyline
            filter="url(#ribbonShadow)"
            mask="url(#ribbonMask)"
            fill="none"
            stroke={color}
            strokeWidth={78}
            strokeLinejoin="miter"
            strokeLinecap="butt"
            points={polyPoints}
          />
        )}

        {/* Red takeover panel anchored after the last node (covers the bottom) */}
        {holes.length > 0 && (
          <rect
            x={0}
            y={Math.max(...holes.map((h) => h.y + h.h)) + 80}
            width={viewport.w}
            height={viewport.h}
            fill={`url(#${gradientId})`}
          />
        )}
      </svg>
      {/* fallback, in case CSS is needed for older browsers */}
      <div className="red-takeover" />
    </>
  );
};

export default GraphPath;
