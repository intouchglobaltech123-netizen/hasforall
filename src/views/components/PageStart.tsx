"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/** Runs before the page is drawn: a refreshed page starts at its top, not where the visitor had scrolled to. */
const onRefresh = `try {
  if (performance.getEntriesByType("navigation")[0].type === "reload") {
    history.scrollRestoration = "manual";
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }
} catch {}`;

const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });

/**
 * Every page opens at its top, also after a refresh. The exceptions are links to a place
 * in a page (#name), links marked `data-keep-place`, and the browser's back and forward
 * buttons, which return to where the visitor was.
 */
export function PageStart() {
  const pathname = usePathname();
  const last = useRef(pathname);
  const returnedTo = useRef<string | null>(null);

  useLayoutEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    const returned = returnedTo.current === pathname;
    returnedTo.current = null;
    if (!returned && !window.location.hash) toTop();
  }, [pathname]);

  useEffect(() => {
    const onReturn = () => {
      returnedTo.current = window.location.pathname;
    };
    // A link to the page that is already open, such as another subject on the courses page.
    const onClick = (event: MouseEvent) => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.hash || link.target || link.origin !== window.location.origin) return;
      // The links home scroll up smoothly by themselves.
      if (link.pathname === "/" || link.pathname !== window.location.pathname || "keepPlace" in link.dataset) return;
      toTop();
    };
    // Some browsers put a refreshed page back where it was even so, up to when it has loaded.
    const entry = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    let moved = entry?.type !== "reload";
    const onMove = () => {
      moved = true;
    };
    const moves = ["wheel", "touchmove", "keydown", "pointerdown"];
    for (const name of moves) window.addEventListener(name, onMove, { passive: true, once: true });
    const hold = () => !moved && toTop();
    hold();
    window.addEventListener("scroll", hold, { passive: true });
    // Once the page has settled, back and forward may restore the scroll position again.
    let settle: ReturnType<typeof setTimeout>;
    const onLoad = () => {
      settle = setTimeout(() => {
        moved = true;
        window.removeEventListener("scroll", hold);
        window.history.scrollRestoration = "auto";
      }, 700);
    };
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });
    window.addEventListener("popstate", onReturn);
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(settle);
      for (const name of moves) window.removeEventListener(name, onMove);
      window.removeEventListener("scroll", hold);
      window.removeEventListener("load", onLoad);
      window.removeEventListener("popstate", onReturn);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return <script dangerouslySetInnerHTML={{ __html: onRefresh }} />;
}
