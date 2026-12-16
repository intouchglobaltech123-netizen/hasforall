"use client";

import { useSyncExternalStore } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
export const useReducedMotion = () =>
  useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia(motionQuery);
      query.addEventListener("change", notify);
      return () => query.removeEventListener("change", notify);
    },
    () => window.matchMedia(motionQuery).matches,
    () => false,
  );
