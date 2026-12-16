import { getImageProps } from "next/image";
import * as THREE from "three";
import type { CoursePicture } from "@/models/course.model";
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

function texture(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void, ready?: Promise<unknown>) {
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
  ready?.then(paint);
  return result;
}

/** Loads the course picture through the site itself, because a 3D cover may not use one from another site. */
async function load(picture: CoursePicture) {
  const image = new window.Image();
  image.crossOrigin = "anonymous";
  image.src = getImageProps({ src: picture.src, alt: "", width: 640, height: 640 }).props.src;
  await image.decode();
  return image;
}

/** The front cover, laid out like the flat covers in the catalogue. */
export function createCoverTexture(title: string, look: CoverLook, picture: CoursePicture | null) {
  let image: HTMLImageElement | null = null;
  let failed = false;
  const square = picture?.shape === "square";
  const ready =
    picture &&
    load(picture).then(
      (loaded) => {
        image = loaded;
      },
      () => {
        failed = true;
      },
    );
  return texture(800, 1120, (context) => {
    context.fillStyle = look.cover;
    context.fillRect(0, 0, 800, 1120);
    if (picture && !failed) {
      const height = square ? 800 : 500;
      context.fillStyle = "#fff";
      context.fillRect(0, 1120 - height, 800, height);
      if (image) {
        const tall = (800 * image.naturalHeight) / image.naturalWidth;
        const fit = Math.min(1, height / tall);
        context.drawImage(image, 400 - 400 * fit, 1120 - height / 2 - (tall * fit) / 2, 800 * fit, tall * fit);
      }
    } else {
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
    }
    const size = titleScale(title, square) * 800;
    context.fillStyle = look.onCover;
    context.font = `600 ${size}px ${FONT}`;
    context.textBaseline = "top";
    linesFor(context, title, 800 * 0.78).forEach((line, index) =>
      context.fillText(line, 800 * 0.12, (square ? 56 : 100) + index * size * 1.03),
    );
    const hinge = context.createLinearGradient(0, 0, 70, 0);
    hinge.addColorStop(0, "rgba(0,0,0,0.12)");
    hinge.addColorStop(0.45, "rgba(255,255,255,0.14)");
    hinge.addColorStop(0.7, "rgba(0,0,0,0.16)");
    hinge.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = hinge;
    context.fillRect(0, 0, 70, 1120);
  }, ready || undefined);
}
