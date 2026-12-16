"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

const button =
  "grid size-12 place-items-center rounded-full bg-mist text-ink transition-colors hover:bg-blue hover:text-white disabled:bg-transparent disabled:text-ink/30 disabled:ring-1 disabled:ring-line";

/**
 * A row that slides sideways on small screens and is a grid on large ones.
 * The browser's scrollbar is hidden; a progress line and two arrows take its place.
 */
export function Shelf({ label, className = "", children }: { label: string; className?: string; children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [edge, setEdge] = useState<"start" | "middle" | "end">("start");

  useEffect(() => {
    const row = list.current;
    if (!row) return;
    const update = () => {
      const room = row.scrollWidth - row.clientWidth;
      const size = row.clientWidth / row.scrollWidth;
      const at = room > 0 ? Math.min(1, Math.max(0, row.scrollLeft / room)) : 0;
      if (bar.current) {
        bar.current.style.width = `${size * 100}%`;
        bar.current.style.left = `${at * (1 - size) * 100}%`;
      }
      setEdge(row.scrollLeft < 8 ? "start" : row.scrollLeft > room - 8 ? "end" : "middle");
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(row);
    return () => {
      row.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  /** Moves by as many whole items as fit on the screen. */
  const move = (direction: 1 | -1) => {
    const row = list.current;
    const item = row?.firstElementChild;
    if (!row || !item) return;
    const step = item.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || "0");
    const count = Math.max(1, Math.floor(row.clientWidth / step));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * step * count, behavior: still ? "auto" : "smooth" });
  };

  return (
    <div className={className}>
      <ul
        ref={list}
        className="shell no-scrollbar flex snap-x snap-mandatory scroll-px-[var(--side)] gap-3 overflow-x-auto lg:grid lg:grid-cols-4 lg:gap-x-4 lg:gap-y-12 lg:overflow-visible"
      >
        {children}
      </ul>
      <div className="shell mt-7 flex items-center gap-5 lg:hidden">
        <span aria-hidden="true" className="relative h-1 flex-1 overflow-hidden rounded-full bg-line">
          <span ref={bar} className="absolute inset-y-0 left-0 w-1/4 rounded-full bg-blue" />
        </span>
        <span className="flex gap-2">
          <button type="button" aria-label={`Previous ${label}`} disabled={edge === "start"} onClick={() => move(-1)} className={button}>
            <Icon name="chevron" className="size-5 rotate-90" />
          </button>
          <button type="button" aria-label={`Next ${label}`} disabled={edge === "end"} onClick={() => move(1)} className={button}>
            <Icon name="chevron" className="size-5 -rotate-90" />
          </button>
        </span>
      </div>
    </div>
  );
}
