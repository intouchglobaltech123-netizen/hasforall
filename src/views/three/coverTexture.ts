import * as THREE from "three";
import type { Topic } from "@/models/topic.model";
import { coverArt, titleScale } from "@/views/components/coverArt";

const FONT = '"Mona Sans Variable", sans-serif';

type CoverLook = Pick<Topic, "id" | "cover" | "onCover" | "accents">;

function linesFor(context: CanvasRenderingContext2D, text: string, width: number) {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    const joined = lines.length ? `${lines[lines.length - 1]} ${word}` : word;
    if (lines.length && context.measureText(joined).width <= width) lines[lines.length - 1] = joined;
    else lines.push(word);
  }
  return lines;
}

function texture(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d")!;
  const result = new THREE.CanvasTexture(canvas);
  result.colorSpace = THREE.SRGBColorSpace;
  result.anisotropy = 8;
  const paint = () => {
    draw(context);
    result.needsUpdate = true;
  };
  paint();
  // Paint again once the display font has arrived.
  document.fonts.load(`600 40px ${FONT}`).then(paint, () => {});
  return result;
}

/** The front cover, laid out like the flat covers in the catalogue. */
export const createCoverTexture = (title: string, look: CoverLook) =>
  texture(800, 1120, (context) => {
    context.fillStyle = look.cover;
    context.fillRect(0, 0, 800, 1120);
    context.save();
    // The pattern fills the lower part, anchored to the bottom edge.
    context.beginPath();
    context.rect(0, 1120 * 0.44, 800, 1120 * 0.56);
    context.clip();
    context.translate(0, 1120 - 800);
    context.scale(8, 8);
    for (const shape of coverArt[look.id]) {
      context.fillStyle = look.accents[shape.accent];
      context.fill(new Path2D(shape.path));
    }
    context.restore();
    const size = titleScale(title) * 800;
    context.fillStyle = look.onCover;
    context.font = `600 ${size}px ${FONT}`;
    context.textBaseline = "top";
    linesFor(context, title, 800 * 0.78).forEach((line, index) =>
      context.fillText(line, 800 * 0.12, 100 + index * size * 1.03),
    );
    const hinge = context.createLinearGradient(0, 0, 70, 0);
    hinge.addColorStop(0, "rgba(0,0,0,0.12)");
    hinge.addColorStop(0.45, "rgba(255,255,255,0.14)");
    hinge.addColorStop(0.7, "rgba(0,0,0,0.16)");
    hinge.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = hinge;
    context.fillRect(0, 0, 70, 1120);
  });
