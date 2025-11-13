// src/config/graph.ts
export const view = { w: 1000, h: 3000 }; // SVG viewBox

// Zig-zag ribbon points (in viewBox units)
export const ribbonPoints = [
  [520, 360],
  [740, 560],
  [280, 760],
  [740, 960],
  [220, 1160],
  [760, 1360],
  [500, 1560],
  [300, 1760],
  [760, 1960],
  [300, 2160],
  [540, 2340],
  [320, 2460],
  [680, 2620],
];

// Nodes: positions in viewBox space + style knobs
export const nodes = {
  intro: { x: 500, y: 300, scale: 11.5, rot: -5 }, // big splash behind "Hi"
  featured: { tx: -300, ty: -1225, sx: 1.65, sy: 1.85 }, // band behind featured
  small: [
    { x: 300, y: 1680, scale: 8.6, rot: -9, side: "left",  label: "Side Project 1" },
    { x: 780, y: 1960, scale: 8.6, rot:  8, side: "right", label: "Side Project 2" },
    { x: 320, y: 2350, scale: 9.2, rot: -6, side: "left",  label: "Side Project 3" },
  ],
};

// Simple helper: convert viewBox coords to percentage anchors for HTML overlays
export const toPct = (x: number, y: number) => ({
  left: `${(x / view.w) * 100}%`,
  top:  `${(y / view.h) * 100}%`,
});
