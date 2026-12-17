"use client";

import Image from "next/image";
import { useState } from "react";

/** Photos from the live site. Any that cannot load are left out. */
export function Gallery({ photos }: { photos: string[] }) {
  const [missing, setMissing] = useState<string[]>([]);
  const shown = photos.filter((photo) => !missing.includes(photo));
  if (shown.length === 0) return null;
  return (
    <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
      {shown.map((photo) => (
        <li key={photo} data-tilt className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sky">
          <Image
            src={photo}
            alt="People at one of the academy's trainings"
            fill
            sizes="(min-width: 768px) 33vw, 50vw"
            className="object-cover text-transparent"
            onError={() => setMissing((list) => [...list, photo])}
          />
        </li>
      ))}
    </ul>
  );
}
