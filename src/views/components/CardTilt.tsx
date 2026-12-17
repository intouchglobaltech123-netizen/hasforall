"use client";

import { useEffect } from "react";

const TILT = 8;

/**
 * Leans every card marked `data-tilt` towards the pointer, or the finger that presses it.
 * When only a part of the card should lean, that part is marked `data-tilt-face`.
 * One listener serves the whole site; `.is-tilting` in globals.css does the drawing.
 */
export function CardTilt() {
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let face: HTMLElement | null = null;
    let card: Element | null = null;
    let box: DOMRect;

    const release = () => {
      face?.classList.remove("is-tilting");
      face = card = null;
    };
    const lean = (event: PointerEvent) => {
      const next = event.target instanceof Element ? event.target.closest("[data-tilt]") : null;
      if (next !== card) {
        release();
        if (!next || still.matches) return;
        card = next;
        face = next.querySelector<HTMLElement>("[data-tilt-face]") ?? (next as HTMLElement);
        // Measured while it is flat, and kept, because leaning changes its outline.
        box = next.getBoundingClientRect();
      }
      if (!face) return;
      const across = Math.max(-1, Math.min(1, ((event.clientX - box.left) / box.width) * 2 - 1));
      const down = Math.max(-1, Math.min(1, ((event.clientY - box.top) / box.height) * 2 - 1));
      // Wide cards lean less, so that their edges travel as far as those of small ones.
      const most = Math.min(TILT, (TILT * 320) / face.offsetWidth);
      face.style.setProperty("--lean-x", `${(-down * most).toFixed(2)}deg`);
      face.style.setProperty("--lean-y", `${(across * most).toFixed(2)}deg`);
      face.classList.add("is-tilting");
    };
    const move = (event: PointerEvent) => event.pointerType !== "touch" && lean(event);
    const lift = (event: PointerEvent) => event.pointerType === "touch" && release();

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerdown", lean, { passive: true });
    document.addEventListener("pointerup", lift);
    document.addEventListener("pointercancel", release);
    document.addEventListener("scroll", release, { passive: true });
    document.documentElement.addEventListener("pointerleave", release);
    return () => {
      release();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerdown", lean);
      document.removeEventListener("pointerup", lift);
      document.removeEventListener("pointercancel", release);
      document.removeEventListener("scroll", release);
      document.documentElement.removeEventListener("pointerleave", release);
    };
  }, []);
  return null;
}
