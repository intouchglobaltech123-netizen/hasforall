import * as THREE from "three";

const BOARD = 0.1;

/**
 * A hardback lying flat, one unit wide (x), thick (y) and tall (z), with its
 * spine towards -x. Returned as two parts so cover and pages can be coloured.
 */
export function createBookGeometry() {
  const outline = new THREE.Shape();
  outline.moveTo(0.5, 0);
  outline.lineTo(-0.44, 0);
  outline.quadraticCurveTo(-0.56, 0.5, -0.44, 1);
  outline.lineTo(0.5, 1);
  outline.lineTo(0.5, 1 - BOARD);
  outline.lineTo(-0.4, 1 - BOARD);
  outline.quadraticCurveTo(-0.5, 0.5, -0.4, BOARD);
  outline.lineTo(0.5, BOARD);
  outline.closePath();
  const cover = new THREE.ExtrudeGeometry(outline, { depth: 1, bevelEnabled: false, curveSegments: 16 });
  cover.translate(0, 0, -0.5);

  const pages = new THREE.BoxGeometry(0.89, 1 - BOARD * 2, 0.95);
  pages.translate(0.02, 0.5, 0);
  return { cover, pages };
}

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
export const easeOut = (value: number) => 1 - Math.pow(1 - clamp01(value), 3);
