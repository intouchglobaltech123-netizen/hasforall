import Image from "next/image";
import type { ReactNode } from "react";
import { Headline } from "./Headline";

/** Clear glass for small panels that lie on a light picture. */
export const lightGlass = "border border-white/70 bg-white/50 shadow-[0_18px_40px_-24px_rgb(11_16_32/0.45)] backdrop-blur-xl backdrop-saturate-150";

/**
 * A bright, full-width opening: the words on the left, the books of the picture on the right.
 * On phones and tablets the picture stands below the words. `colour` is the picture's own light at its top edge.
 */
export function SceneHero({ title, lead, picture, colour, children }: { title: string; lead: string; picture: string; colour: string; children?: ReactNode }) {
  return (
    <section className="p-2 md:p-2.5">
      <div className="relative flex flex-col overflow-hidden rounded-[1.75rem] lg:min-h-[min(46rem,calc(100svh-1.25rem))] lg:justify-center" style={{ backgroundColor: colour }}>
        <Image src={picture} alt="" fill priority sizes="100vw" className="object-cover object-[78%_100%] max-lg:hidden" />
        <div className="shell-framed relative pb-6 pt-28 lg:pb-16 lg:pt-32">
          <Headline as="h1" size="hero" className="lg:max-w-[37%]">
            {title}
          </Headline>
          <p className="mt-4 max-w-[30ch] hyphens-none text-left text-xl leading-snug lg:max-w-[min(26ch,36%)] xl:text-2xl xl:leading-snug">{lead}</p>
          {children && <div className="mt-7 max-w-[30rem] lg:max-w-[37%]">{children}</div>}
        </div>
        <div className="relative aspect-[5/4] sm:aspect-[2/1] lg:hidden">
          <Image src={picture} alt="" fill priority sizes="(min-width: 640px) 100vw, 180vw" className="object-cover object-[88%_100%] [mask-image:linear-gradient(transparent,black_25%)]" />
        </div>
      </div>
    </section>
  );
}
