"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { JourneyPart } from "@/controllers/programme.controller";

const WEEKS = 52;

type YearStairsProps = {
  parts: JourneyPart[];
  colours: string[];
  /** The week to rest on while the section is closed, or null once it is open and the climb starts at week 1. */
  pickedWeek: number | null;
  still: boolean;
  /** 0 on the opening screen, then 1 to 6 as each part scrolls into place. */
  getProgress: () => number;
  /** Called whenever the smoothed progress changes. */
  onMove: (progress: number) => void;
};

/**
 * The staircase of 52 books. Closed, it rests on the chosen week. Open, it starts at
 * the first week and climbs with the scroll, in either direction, without jumps:
 * every position is drawn live. A picture of the first view shows if 3D is missing.
 */
export function YearStairs({ parts, colours, pickedWeek, still, getProgress, onMove }: YearStairsProps) {
  const holder = useRef<HTMLDivElement>(null);
  const poster = useRef<HTMLImageElement>(null);
  const latest = useRef({ pickedWeek, still, getProgress, onMove });
  useEffect(() => {
    latest.current = { pickedWeek, still, getProgress, onMove };
  });

  useEffect(() => {
    const box = holder.current;
    if (!box) return;
    // The book each part comes to rest on: the middle of the part, and the last week for the end.
    const stops = parts.map((part, index) =>
      index === parts.length - 1 ? WEEKS - 1 : Math.round((part.firstWeek + part.lastWeek) / 2) - 1,
    );
    const books = Array.from({ length: WEEKS }, (_, index) => {
      const at = parts.findIndex((part) => index + 1 <= part.lastWeek);
      const lesson = parts[at]?.weeks.find((item) => item.week === index + 1);
      return { title: lesson?.title ?? `Week ${index + 1}`, colour: colours[at] };
    });

    // Made here, not in the page, so that each visit gets a fresh drawing surface.
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 size-full";
    let stairs: Awaited<ReturnType<(typeof import("@/views/three/yearStairs"))["createYearStairs"]>> | undefined;
    let stopped = false;
    let asked = false;
    let near = false;
    let request = 0;
    let before = 0;
    let week = -1;
    let drawnWeek = -1;
    let progress = -1;
    let lastTarget = -1;
    let restingSince = 0;
    let side = 0;
    const sharpest = Math.min(window.devicePixelRatio, 2);
    let sharpness = sharpest;
    let slowFrames = 0;
    let wasOpen = latest.current.pickedWeek === null;

    const load = async () => {
      asked = true;
      try {
        const { createYearStairs } = await import("@/views/three/yearStairs");
        if (stopped) return;
        const made = await createYearStairs(canvas, books);
        if (stopped) return made.dispose();
        stairs = made;
      } catch {
        // No WebGL: show the picture instead.
        if (poster.current) poster.current.style.opacity = "1";
      }
    };

    const tick = (time: number) => {
      request = 0;
      if (stopped || !near) return;
      request = requestAnimationFrame(tick);
      const elapsed = Math.min(0.1, (time - before) / 1000);
      const slow = time - before > 45;
      before = time;
      const now = latest.current;

      const target = now.getProgress();
      if (Math.abs(target - lastTarget) > 0.0005) restingSince = time;
      lastTarget = target;
      progress = progress < 0 || now.still ? target : progress + (target - progress) * (1 - Math.exp(-elapsed * 14));
      if (Math.abs(target - progress) < 0.0005) progress = target;
      now.onMove(progress);

      const from = Math.floor(progress);
      const stopAt = (index: number) =>
        index <= 0 ? (now.pickedWeek ?? 1) - 1 : stops[Math.min(index, stops.length) - 1];
      let wanted = stopAt(from) + (stopAt(from + 1) - stopAt(from)) * (progress - from);
      // Once the page rests, the cap settles on the nearest book.
      const resting = now.still || time - restingSince > 140;
      if (resting) wanted = Math.round(wanted);
      if (!stairs) return;
      const isOpen = now.pickedWeek === null;
      if (isOpen !== wasOpen) {
        wasOpen = isOpen;
        // Between the chosen week and the start of the climb: a soft cut, not a rush down the stairs.
        if (week >= 0 && !now.still) {
          week = isOpen ? 0 : Math.max(0, wanted - 3);
          canvas.animate([{ opacity: 0, translate: "0 28px" }, { opacity: 1, translate: "0 0" }], { duration: 600, easing: "ease-out" });
        }
      }
      // The first time it is seen, the cap climbs the last few books to its place.
      if (week < 0 && !now.still) week = Math.max(0, wanted - 5);
      week = week < 0 || now.still ? wanted : week + (wanted - week) * (1 - Math.exp(-elapsed * (resting ? 6 : 10)));
      if (Math.abs(week - wanted) < 0.002) week = wanted;

      // Full sharpness when the stairs stand still; the sharpness this device can keep up with when they move.
      const moving = drawnWeek >= 0 && week !== drawnWeek;
      const size = Math.min(1500, Math.round(box.clientWidth * (moving ? sharpness : sharpest)));
      if (!moving && size === side) return;
      if (size !== side) stairs.resize((side = size));
      stairs.draw(week);
      drawnWeek = week;
      if (!canvas.isConnected) box.append(canvas);
      // A device that cannot keep up gets a slightly softer picture instead of a jerky one.
      slowFrames = moving && slow ? slowFrames + 1 : Math.max(0, slowFrames - 0.25);
      if (slowFrames > 8 && sharpness > 0.75) {
        sharpness = Math.max(0.75, sharpness * 0.75);
        slowFrames = 0;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (!near) return;
        if (!asked) void load();
        if (!request) {
          before = performance.now();
          request = requestAnimationFrame(tick);
        }
      },
      { rootMargin: "100% 0px" },
    );
    observer.observe(box);
    return () => {
      stopped = true;
      cancelAnimationFrame(request);
      observer.disconnect();
      stairs?.dispose();
      canvas.remove();
    };
  }, [parts, colours]);

  return (
    <div
      ref={holder}
      aria-hidden="true"
      className="relative aspect-square w-full [mask-image:linear-gradient(to_bottom,transparent,black_9%,black_86%,transparent)]"
    >
      <Image ref={poster} src="/stairs/first.webp" alt="" fill sizes="(min-width: 1024px) 56vw, 100vw" className="opacity-0" />
    </div>
  );
}
