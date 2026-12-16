import type { TopicId } from "@/models/topic.model";

/**
 * Cover patterns, one for each topic, drawn in a 100 by 100 box. The same paths
 * are used by the flat covers (SVG) and the 3D covers (canvas).
 */
export type CoverShape = { path: string; accent: 0 | 1 };

const circle = (x: number, y: number, r: number) =>
  `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
const ring = (x: number, y: number, r: number, width: number) =>
  `${circle(x, y, r)}M${x - r + width} ${y}a${r - width} ${r - width} 0 1 1 ${(r - width) * 2} 0a${r - width} ${r - width} 0 1 1 ${-(r - width) * 2} 0Z`;
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const wave = (y: number) =>
  `M0 ${y}q12.5 -13 25 0t25 0t25 0t25 0v7q-12.5 13 -25 0t-25 0t-25 0t-25 0Z`;

export const coverArt: Record<TopicId, CoverShape[]> = {
  // A calendar page with one day marked.
  year: Array.from({ length: 30 }, (_, index) => ({
    path: box((index % 6) * 16 + 3, Math.floor(index / 6) * 16 + 18, 12, 12),
    accent: index === 20 ? 0 : 1,
  })),
  // Ripples settling.
  mind: [
    { path: ring(50, 62, 46, 7), accent: 1 },
    { path: ring(50, 62, 31, 7), accent: 0 },
    { path: circle(50, 62, 16), accent: 1 },
  ],
  // Steps that grow.
  habits: [0, 1, 2, 3, 4].map((step) => ({
    path: box(step * 20, 84 - step * 17, 20, 16 + step * 17),
    accent: step % 2 ? 0 : 1,
  })),
  energy: [
    { path: wave(30), accent: 0 },
    { path: wave(50), accent: 1 },
    { path: wave(70), accent: 0 },
    { path: wave(90), accent: 1 },
  ],
  // A moon passing in front of the sun.
  soul: [
    { path: circle(62, 46, 30), accent: 0 },
    { path: circle(38, 68, 30), accent: 1 },
  ],
  // Arrows pointing up.
  work: [0, 1, 2].map((row) => ({
    path: `M0 ${62 + row * 24}L50 ${22 + row * 24}L100 ${62 + row * 24}v13L50 ${35 + row * 24}L0 ${75 + row * 24}Z`,
    accent: row === 1 ? 1 : 0,
  })),
  // Light from a torch.
  teach: [
    ...Array.from({ length: 9 }, (_, index) => {
      const angle = Math.PI + (index / 8) * Math.PI;
      const at = (turn: number, r: number) =>
        `${(50 + Math.cos(angle + turn) * r).toFixed(1)} ${(100 + Math.sin(angle + turn) * r).toFixed(1)}`;
      return { path: `M${at(-0.04, 42)}L${at(-0.09, 84)}L${at(0.09, 84)}L${at(0.04, 42)}Z`, accent: 1 as const };
    }),
    { path: circle(50, 100, 32), accent: 0 },
  ],
  // People standing together.
  family: [
    { path: circle(24, 48, 12), accent: 1 },
    { path: "M0 100a24 34 0 0 1 48 0Z", accent: 1 },
    { path: circle(76, 48, 12), accent: 1 },
    { path: "M52 100a24 34 0 0 1 48 0Z", accent: 1 },
    { path: circle(50, 66, 9), accent: 0 },
    { path: "M32 100a18 22 0 0 1 36 0Z", accent: 0 },
  ],
};

/** Title size as a share of the cover's width, so long titles still fit. A square picture leaves less room. */
export const titleScale = (title: string, short = false) => {
  const longest = Math.max(...title.split(/[\s-]+/).map((word) => word.length));
  const byLength = title.length < 18 ? 0.158 : title.length < 30 ? 0.125 : title.length < 42 ? 0.105 : 0.09;
  return Math.min(byLength, 1.5 / longest) * (!short ? 1 : title.length < 24 ? 0.84 : 0.72);
};

/** Thickness from 0 to 1. Uses a root so that 21 and 365 lessons both look right. */
export const thickness = (lessons: number) => Math.min(1, Math.pow(lessons / 365, 0.45));
