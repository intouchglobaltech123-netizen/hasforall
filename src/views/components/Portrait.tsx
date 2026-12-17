"use client";

import Image from "next/image";
import { useState } from "react";

/** Shows the instructor's photo, over their initials in case it cannot load. */
export function Portrait({ name, photo, className = "" }: { name: string; photo: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .replace("Dr. ", "")
    .split(" ")
    .map((part) => part[0])
    .join("");
  return (
    <div className={`relative grid aspect-[4/5] place-items-center overflow-hidden rounded-3xl bg-sky text-ink ${className}`}>
      <span aria-hidden="true" className="font-display text-5xl font-semibold">
        {initials}
      </span>
      {!failed && (
        <Image src={photo} alt={name} fill sizes="(min-width: 1024px) 22rem, 50vw" className="object-cover object-top text-transparent" onError={() => setFailed(true)} />
      )}
    </div>
  );
}
