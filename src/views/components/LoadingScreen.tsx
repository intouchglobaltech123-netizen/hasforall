"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

/** From the bottom book up: colour, width and how far it sits off centre. */
const books = [
  ["#1B2747", 150, 0],
  ["#1F55F0", 132, 5],
  ["#15976F", 142, -4],
  ["#FFB020", 120, 3],
  ["#FF6B4A", 130, -2],
] as const;

const SHORTEST = 1300;
const LONGEST = 4000;

/*
 * The styles travel with the screen so that it looks right from the first moment.
 * `loading-leave` also runs by itself after 5 seconds, so the page can never stay covered.
 */
const styles = `
.loading-screen { animation: loading-leave 500ms cubic-bezier(.7,0,.3,1) 5s forwards; }
.loading-screen.is-done { animation-delay: 0s; }
.loading-book { animation: loading-drop 420ms cubic-bezier(.2,1.2,.4,1) both; animation-delay: calc(var(--step) * 130ms); }
.loading-bar { animation: loading-fill 1300ms cubic-bezier(.3,.6,.3,1) both; transform-origin: left; }
@keyframes loading-drop { from { opacity: 0; transform: translateY(-46px) rotate(-5deg); } }
@keyframes loading-fill { from { transform: scaleX(0); } }
@keyframes loading-leave { to { transform: translateY(-100%); visibility: hidden; } }
@media (prefers-reduced-motion: reduce) {
  .loading-book, .loading-bar { animation: none; }
  .loading-screen { animation-name: loading-fade; }
  @keyframes loading-fade { to { opacity: 0; visibility: hidden; } }
}`;

/** Covers the page while it first opens: the books stack up and the cap lands on top. */
export function LoadingScreen() {
  const [stage, setStage] = useState<"loading" | "done" | "gone">("loading");

  useEffect(() => {
    let leave: ReturnType<typeof setTimeout>;
    let remove: ReturnType<typeof setTimeout>;
    let finishing = false;
    const finish = () => {
      if (finishing) return;
      finishing = true;
      clearTimeout(limit);
      // Counted from when the visitor first saw something, so the stack always finishes.
      const shown = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? performance.now();
      leave = setTimeout(() => {
        setStage("done");
        remove = setTimeout(() => setStage("gone"), 600);
      }, Math.max(0, shown + SHORTEST - performance.now()));
    };
    const limit = setTimeout(finish, LONGEST);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    return () => {
      window.removeEventListener("load", finish);
      clearTimeout(limit);
      clearTimeout(leave);
      clearTimeout(remove);
    };
  }, []);

  if (stage === "gone") return null;
  return (
    <div
      role="status"
      className={`loading-screen fixed inset-0 z-[100] grid place-content-center justify-items-center bg-page ${stage === "done" ? "is-done" : ""}`}
    >
      <style>{styles}</style>
      <span className="sr-only">Loading</span>
      <div aria-hidden="true" className="flex flex-col items-center">
        <svg viewBox="0 0 120 62" className="loading-book relative z-10 -mb-1 w-28" style={{ "--step": books.length } as React.CSSProperties}>
          <path d="M34 30v18c0 6 12 11 26 11s26-5 26-11V30Z" fill="#0B1020" />
          <path d="M60 4 116 25 60 46 4 25Z" fill="#1B2747" />
          <path d="M60 25 98 31v19" fill="none" stroke="#FFC247" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M95 49h6l2 12h-10Z" fill="#FFC247" />
        </svg>
        {[...books].reverse().map(([colour, width, shift], index) => (
          <span key={colour} style={{ translate: `${shift}px 0` }}>
            <span
              className="loading-book relative mb-[3px] block h-5 rounded-[5px]"
              style={{ width, backgroundColor: colour, "--step": books.length - 1 - index } as React.CSSProperties}
            >
              <span className="absolute inset-y-0 left-3 w-[3px] bg-white/45" />
              <span className="absolute inset-y-0 right-3 w-[3px] bg-white/45" />
            </span>
          </span>
        ))}
        <span className="mt-8">
          <Logo className="h-20" />
        </span>
        <span className="mt-5 block h-1 w-40 overflow-hidden rounded-full bg-white">
          <span className="loading-bar block h-full rounded-full bg-blue" />
        </span>
      </div>
    </div>
  );
}
