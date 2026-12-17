import type { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";
import { ButtonLink } from "@/views/components/Button";
import { Gallery } from "@/views/components/Gallery";
import { Headline } from "@/views/components/Headline";
import { SceneHero, lightGlass } from "@/views/components/SceneHero";

/** One soft colour for each way of training. */
const tints = ["#ffd9cc", "#ffe9a8", "#c4f0de", "#cfe0ff", "#e0d8ff", "#ffd6e8"];

export function AboutView({ trainingMethods, figures, photos }: ReturnType<typeof PageController.about>) {
  return (
    <>
      <SceneHero title="About us" lead="Everyone has their own measure of happiness and success. We help you find yours." picture="/scenes/about-light.webp" colour="#d1cefa">
        <dl className="grid grid-cols-2 gap-2">
          {figures.map(([figure, label]) => (
            <div key={label} className={`flex flex-col-reverse justify-end rounded-3xl px-4 py-3.5 lg:px-5 lg:py-4 ${lightGlass}`}>
              <dt className="text-base leading-tight text-ink/80">{label}</dt>
              <dd className="whitespace-nowrap text-[1.75rem] font-semibold leading-none tracking-[-0.04em] lg:text-4xl">{figure}</dd>
            </div>
          ))}
        </dl>
      </SceneHero>

      <section className="shell py-16 md:py-28" aria-labelledby="mission">
        <h2 id="mission" className="text-xl text-blue">
          Our mission
        </h2>
        <p className="mt-4 max-w-[26ch] text-left text-[clamp(1.75rem,1rem+3.1vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-balance">
          To reach millions of people through training and coaching, so they live with happiness and success.
        </p>
      </section>

      <section className="shell" aria-labelledby="doing">
        <Headline id="doing">You learn by doing</Headline>
        <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-3">
          {trainingMethods.map((method, index) => (
            <li
              key={method}
              data-tilt
              className="flex min-h-32 items-end rounded-[1.75rem] p-4 text-lg font-semibold leading-[1.1] tracking-[-0.03em] text-balance sm:min-h-44 sm:p-6 sm:text-2xl lg:min-h-52 lg:p-7 lg:text-[1.75rem]"
              style={{ backgroundColor: tints[index % tints.length] }}
            >
              {method}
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
