"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * The rendered hero scene. A still picture shows first; the frames of the camera
 * move load afterwards and follow the scroll. With reduced motion or data saving
 * on, the still picture stays.
 */
const films = {
  wide: { path: "/hero/wide", frames: 32 },
  tall: { path: "/hero/tall", frames: 20 },
};
const TALL_SCREEN = "(max-aspect-ratio: 9/10)";

const frameName = (path: string, index: number) => `${path}/${String(index).padStart(2, "0")}.webp`;

/** Every eighth frame first, then the ones between, so scrolling works early. */
function loadOrder(count: number) {
  const order = new Set<number>();
  for (const step of [8, 4, 2, 1]) {
    for (let index = 0; index < count; index += step) order.add(index);
    order.add(count - 1);
  }
  return [...order];
}

function nearestLoaded(images: (HTMLImageElement | undefined)[], wanted: number) {
  for (let distance = 0; distance < images.length; distance++) {
    const image = images[wanted - distance] ?? images[wanted + distance];
    if (image) return image;
  }
  return null;
}

export function HeroFilm({ section }: { section: RefObject<HTMLElement | null> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const camera = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!surface || !context) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tall = window.matchMedia(TALL_SCREEN);
    let stopped = false;
    let request = 0;
    let visible = true;
    let position = -1;
    let drawn: HTMLImageElement | null = null;
    let images: (HTMLImageElement | undefined)[] = [];
    let closing: HTMLImageElement | undefined;
    let batch = 0;
    const drift = { x: 0, y: 0, toX: 0, toY: 0 };

    const fetchImage = async (source: string) => {
      const image = new Image();
      image.src = source;
      await image.decode();
      return image;
    };

    async function load() {
      const current = ++batch;
      const film = tall.matches ? films.tall : films.wide;
      images = new Array(film.frames).fill(undefined);
      closing = undefined;
      drawn = null;
      const order = loadOrder(film.frames);
      // Four at a time, so the rest of the page is not held up.
      const worker = async () => {
        while (order.length && current === batch && !stopped) {
          const index = order.shift()!;
          const image = await fetchImage(frameName(film.path, index)).catch(() => undefined);
          if (image && current === batch) images[index] = image;
        }
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
      const last = await fetchImage(`${film.path}/end.webp`).catch(() => undefined);
      if (current === batch) closing = last;
    }

    function draw(image: HTMLImageElement) {
      const ratio = Math.min(window.devicePixelRatio, 2);
      const width = Math.round(surface!.clientWidth * ratio);
      const height = Math.round(surface!.clientHeight * ratio);
      if (surface!.width !== width || surface!.height !== height) {
        surface!.width = width;
        surface!.height = height;
      }
      // Same crop as the still picture: object-fit cover, object-position below.
      const scale = Math.max(width / image.naturalWidth, height / image.naturalHeight);
      const [alignX, alignY] = tall.matches ? [0.5, 0.9] : [0.78, 0.4];
      context!.drawImage(
        image,
        (width - image.naturalWidth * scale) * alignX,
        (height - image.naturalHeight * scale) * alignY,
        image.naturalWidth * scale,
        image.naturalHeight * scale,
      );
    }

    function tick() {
      request = 0;
      if (stopped || !visible || !section.current) return;
      const box = section.current.getBoundingClientRect();
      const distance = box.height - window.innerHeight;
      const scrolled = distance <= 0 ? 0 : Math.min(1, Math.max(0, -box.top / distance));
      // The closing words on upright screens use this to wait until the books are clear of them.
      section.current.style.setProperty("--hero-scroll", scrolled.toFixed(3));
      const target = reduced.matches ? 0 : scrolled;
      position = position < 0 ? target : position + (target - position) * 0.14;
      if (Math.abs(target - position) < 0.0008) position = target;

      const image =
        position === 1 && closing ? closing : nearestLoaded(images, Math.round(position * (images.length - 1)));
      // The sharper still picture stays in view until the page moves.
      surface!.style.opacity = position > 0.004 && image ? "1" : "0";
      if (image && image !== drawn && position > 0) {
        draw(image);
        drawn = image;
      }
      if (camera.current && !reduced.matches) {
        drift.x += (drift.toX - drift.x) * 0.06;
        drift.y += (drift.toY - drift.y) * 0.06;
        camera.current.style.transform = `scale(1.03) translate3d(${drift.x.toFixed(2)}px, ${drift.y.toFixed(2)}px, 0)`;
      }
      request = requestAnimationFrame(tick);
    }
    const start = () => {
      if (!request && visible && !stopped) request = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    if (section.current) observer.observe(section.current);
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      drift.toX = (0.5 - event.clientX / window.innerWidth) * 18;
      drift.toY = (0.5 - event.clientY / window.innerHeight) * 12;
    };
    const onResize = () => {
      drawn = null;
    };
    const onShape = () => {
      if (!reduced.matches && !connection?.saveData) void load();
    };
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("resize", onResize);
    tall.addEventListener("change", onShape);
    if (!reduced.matches && !connection?.saveData) {
      if (document.readyState === "complete") onShape();
      else window.addEventListener("load", onShape, { once: true });
    }
    start();

    return () => {
      stopped = true;
      cancelAnimationFrame(request);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onShape);
      tall.removeEventListener("change", onShape);
    };
  }, [section]);

  return (
    <div ref={camera} className="absolute inset-0 will-change-transform">
      <picture>
        <source media={TALL_SCREEN} srcSet="/hero/tall/start.webp" />
        {/* A plain img: the two crops are already sized and compressed. */}
        <img
          src="/hero/wide/start.webp"
          alt="A tall stack of course books on a wooden desk, with a graduation cap on top, in morning light"
          fetchPriority="high"
          className="absolute inset-0 size-full object-cover object-[78%_40%] tall:object-[50%_90%]"
        />
      </picture>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 size-full opacity-0" />
    </div>
  );
}
