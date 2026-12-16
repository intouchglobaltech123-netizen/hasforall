"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

/** Goes to the home page. When the visitor is already there, it goes back to the top. */
export function HomeLink({ onClick, ...link }: Omit<ComponentProps<typeof Link>, "href">) {
  const pathname = usePathname();
  return (
    <Link
      {...link}
      href="/"
      onClick={(event) => {
        onClick?.(event);
        // A new tab or window is left alone.
        if (pathname !== "/" || event.metaKey || event.ctrlKey || event.shiftKey) return;
        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: still ? "instant" : "smooth" });
      }}
    />
  );
}
