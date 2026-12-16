"use client";

import { useRef } from "react";
import { ButtonLink } from "./Button";
import { Headline } from "./Headline";
import { HeroFilm } from "./HeroFilm";

const screen = "min-h-svh";
/** On a phone one line would be tiny over the picture, so there the words stack up large. */
const onPhones = "max-sm:[&>*]:text-[3.05rem]! max-sm:[&>*]:leading-[0.94]! max-[22.5rem]:[&>*]:text-[2.15rem]!";

/** Two screens tall: the headline, then the camera closes in on the cap. */
export function Hero({ courseCount }: { courseCount: number }) {
  const section = useRef<HTMLElement>(null);
  const summary = `${courseCount} online courses in life coaching, soul enrichment and personality development.`;
  return (
    <section ref={section} className="on-dark relative text-white" aria-labelledby="hero-title">
      <div className="sticky top-0 h-svh p-2 md:p-2.5">
        <div className="relative h-full overflow-hidden rounded-[1.75rem] bg-[#0b55bd]">
        <HeroFilm section={section} />
        {/* Keeps the words readable over the lighter parts of the wall. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(0deg,rgb(4_16_48/0.9),rgb(5_22_64/0.7)_24%,rgb(6_30_84/0.24)_42%,transparent_58%)] tall:bg-[linear-gradient(180deg,rgb(6_38_104/0.55),rgb(6_38_104/0.25)_34%,transparent_46%)]"
        />
        </div>
      </div>

      <div className="relative -mt-[100svh]">
        <div className={`shell flex flex-col justify-end pb-11 pt-24 tall:justify-between tall:pb-7 tall:pt-28 max-[22.5rem]:pt-[5.125rem]! ${screen}`}>
          <div>
            <Headline as="h1" id="hero-title" size="hero" className={onPhones}>
              Step up to happiness and success
            </Headline>
            <p className="mt-4 max-w-[42ch] text-lg leading-snug max-[22.5rem]:mt-2.5 max-[22.5rem]:text-base sm:text-xl lg:hidden">{summary}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 max-xs:flex-nowrap lg:flex-nowrap wide:mt-6">
            <p className="mr-auto hidden min-w-0 hyphens-none max-w-[42ch] text-xl leading-snug lg:block">{summary}</p>
            <ButtonLink href="/courses" variant="light" className="lg:shrink-0 lg:whitespace-nowrap max-xs:flex-1 max-xs:whitespace-nowrap max-xs:px-2! max-xs:text-base! max-[22.5rem]:text-[0.9375rem]!">
              Browse courses
            </ButtonLink>
            <ButtonLink href="#year" variant="ink" className="lg:shrink-0 lg:whitespace-nowrap max-xs:flex-1 max-xs:whitespace-nowrap max-xs:px-2! max-xs:text-base! max-[22.5rem]:text-[0.9375rem]!">
              2026 programme
            </ButtonLink>
          </div>
        </div>

        <div className={`shell flex flex-col justify-end pb-11 pt-24 tall:justify-start tall:pt-28 ${screen}`}>
          <div className="tall:opacity-[clamp(0,(var(--hero-scroll,1)-0.74)*6,1)]">
            <Headline size="hero" className={onPhones}>
              Over 1 lakh people have joined
            </Headline>
            <p className="mt-4 max-w-[46ch] text-lg leading-snug sm:text-xl">
              The academy has run more than 1,000 live trainings for companies, colleges and schools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
