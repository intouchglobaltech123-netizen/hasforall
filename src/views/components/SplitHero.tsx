import Image from "next/image";
import type { ReactNode } from "react";
import { Headline } from "./Headline";

/** A light opening: a few words on one side, a pale picture on the other. `colour` is the picture's own backdrop. */
export function SplitHero({ title, picture, colour, children }: { title: string; picture: string; colour: string; children: ReactNode }) {
  return (
    <section className="p-2 md:p-2.5">
      <div className="grid overflow-hidden rounded-[1.75rem] md:min-h-[30rem] md:grid-cols-[1fr_1.1fr] lg:min-h-[36rem]" style={{ backgroundColor: colour }}>
        <div className="flex flex-col justify-center px-[calc(var(--side)-0.5rem)] pb-2 pt-28 md:pb-14 md:pl-[calc(var(--side)-0.625rem)] md:pr-0">
          <Headline as="h1" size="page">
            {title}
          </Headline>
          <div className="mt-4 max-w-[36ch] [&_p]:text-left text-lg leading-snug text-ink/80 lg:text-xl lg:leading-snug">{children}</div>
        </div>
        <div className="relative aspect-[7/5] md:aspect-auto">
          <Image
            src={picture}
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 52vw, 100vw"
            className="object-cover max-md:[mask-image:linear-gradient(transparent,black_22%)] md:[mask-image:linear-gradient(90deg,transparent,black_22%)]"
          />
        </div>
      </div>
    </section>
  );
}
