import Image from "next/image";
import type { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";
import { ButtonLink } from "@/views/components/Button";
import { Gallery } from "@/views/components/Gallery";
import { Headline } from "@/views/components/Headline";
import { Icon } from "@/views/components/Icon";
import { SceneHero, lightGlass } from "@/views/components/SceneHero";

const storyTints = ["#ffd9cc", "#ffe9a8", "#c4f0de", "#d9d0ff"];
const reasonTints = ["#cfe0ff", "#ffd6e8", "#ffe9a8", "#c4f0de", "#e0d8ff", "#ffd9cc"];

export function AboutView({ figures, story, signs, reasons, photos }: ReturnType<typeof PageController.about>) {
  return (
    <>
      <SceneHero title="About us" lead="One destination for your happiness and success." picture="/scenes/about-light.webp" colour="#d1cefa">
        <dl className="grid grid-cols-2 gap-2">
          {figures.map(([figure, label]) => (
            <div key={label} className={`flex flex-col-reverse justify-end rounded-3xl px-4 py-3.5 lg:px-5 lg:py-4 ${lightGlass}`}>
              <dt className="text-base leading-tight text-ink/80">{label}</dt>
              <dd className="whitespace-nowrap text-[1.75rem] font-semibold leading-none tracking-[-0.04em] lg:text-4xl">{figure}</dd>
            </div>
          ))}
        </dl>
      </SceneHero>

      <section className="shell pt-16 md:pt-28" aria-labelledby="story">
        <Headline id="story">How it started</Headline>
        {/* The line runs behind the dots: downwards on phones, across on computers. */}
        <ol className="relative mt-8 grid gap-3 before:absolute before:bottom-10 before:left-[0.6875rem] before:top-3 before:w-0.5 before:bg-blue/25 md:mt-12 lg:grid-cols-4 lg:before:bottom-auto lg:before:left-0 lg:before:right-0 lg:before:top-[0.6875rem] lg:before:h-0.5 lg:before:w-auto">
          {story.map((step, index) => (
            <li key={step.title} className="relative flex flex-col max-lg:pl-10">
              <span aria-hidden="true" className="absolute left-0 top-0 size-6 rounded-full border-[6px] border-blue bg-white" />
              <p className="text-left font-semibold leading-6 text-blue-deep lg:pl-9 lg:[&>span]:bg-page lg:[&>span]:px-2">
                <span>{step.when}</span>
              </p>
              <div data-tilt className="mt-3 flex-1 rounded-[1.75rem] p-5 lg:mt-5 lg:min-h-48 lg:p-6" style={{ backgroundColor: storyTints[index] }}>
                <h3 className="text-2xl leading-[1.05] text-balance">{step.title}</h3>
                <p className="mt-3 text-left leading-snug">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="inset-panel relative mt-16 overflow-hidden rounded-[1.75rem] bg-[#c6f8e4] md:mt-28" aria-labelledby="signs">
        <Image src="/scenes/is-this-you.webp" alt="" fill sizes="(min-width: 1024px) 85vw, 0px" className="object-cover object-[0%_100%] max-lg:hidden" />
        <div className="relative grid gap-7 p-5 sm:p-8 lg:min-h-[38rem] lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-12 lg:p-10">
          <div className="lg:pt-4">
            <Headline id="signs">Is this you?</Headline>
            <p className="mb-6 mt-3 max-w-[28ch] text-left text-xl leading-snug">If one of these feels true, we can help.</p>
            <ButtonLink href="/services#sessions">Start with a clarity session</ButtonLink>
          </div>
          <ul className="self-center rounded-[1.75rem] bg-white p-5 sm:px-7 lg:shadow-[0_30px_70px_-40px_rgb(11_16_32/0.5)]">
            {signs.map((sign) => (
              <li key={sign} className="flex gap-3.5 border-t border-line py-4 text-lg leading-snug first:border-t-0">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sky text-blue">
                  <Icon name="check" className="size-3.5" />
                </span>
                {sign}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell pt-16 md:pt-28" aria-labelledby="reasons">
        <Headline id="reasons">Why people choose us</Headline>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
          {reasons.map((reason, index) => (
            <li key={reason.title} data-tilt className="flex flex-col justify-between gap-6 rounded-[1.75rem] p-5 sm:min-h-48 sm:p-6 lg:min-h-56 lg:p-7" style={{ backgroundColor: reasonTints[index] }}>
              <h3 className="text-[1.625rem] leading-none lg:text-[1.75rem]">{reason.title}</h3>
              <p className="max-w-[30ch] text-left text-lg leading-snug">{reason.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="gallery" className="shell scroll-mt-10 py-16 md:py-28" aria-labelledby="gallery-title">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <Headline id="gallery-title" className="min-w-0 flex-1 basis-80">
            Moments from our trainings
          </Headline>
          <ButtonLink href={site.gallery} variant="light">
            See the full gallery
          </ButtonLink>
        </div>
        <Gallery photos={photos} />
      </section>
    </>
  );
}
