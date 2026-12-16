"use client";

import Image from "next/image";
import { useCallback, useState, type ReactNode } from "react";
import type { CoursePicture } from "@/models/course.model";

/** The academy's own picture, printed on a book's cover. Shows the children if it cannot load. */
export function CoverPicture({ picture, children }: { picture: CoursePicture; children: ReactNode }) {
  const [failed, setFailed] = useState(false);
  // The picture can fail before React is listening, so look once at the start too.
  const check = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete && image.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) return children;
  return (
    <div className={`absolute inset-x-0 bottom-0 bg-white ${picture.shape === "wide" ? "aspect-[8/5]" : "aspect-square"}`}>
      <Image ref={check} src={picture.src} alt="" fill sizes="12rem" className="object-contain" onError={() => setFailed(true)} />
    </div>
  );
}
