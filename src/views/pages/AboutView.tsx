import type { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";
import { ButtonLink } from "@/views/components/Button";
import { Gallery } from "@/views/components/Gallery";
import { Headline } from "@/views/components/Headline";
import { SplitHero } from "@/views/components/SplitHero";

export function AboutView({ trainingMethods, figures, photos }: ReturnType<typeof PageController.about>) {
  return (
    <>
      <SplitHero title="About us" picture="/scenes/about-light.webp" colour="#e6dfff">
        <p>
          Everyone has their own measure of happiness and success. We call it your HAS quotient, and we help you draw it
          out.
        </p>
      </SplitHero>

      <dl className="shell grid grid-cols-2 gap-x-6 gap-y-8 pt-14 md:pt-20 lg:grid-cols-4">
        {figures.map(([figure, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="text-lg text-ink-soft">{label}</dt>
            <dd className="font-display whitespace-nowrap text-4xl font-semibold leading-none tracking-[-0.03em] sm:text-5xl 2xl:text-6xl">{figure}</dd>
          </div>
        ))}
      </dl>

      <div className="inset-panel mt-14 grid gap-3 md:mt-20 md:grid-cols-2 lg:gap-4">
        <section data-tilt className="rounded-[1.75rem] bg-mist p-6 lg:p-10" aria-labelledby="mission">
          <Headline id="mission" size="small">
            Our mission
          </Headline>
          <p className="mt-4 text-left text-xl leading-snug">
            To reach millions of people through training and coaching, and to be the world&rsquo;s fastest growing training
            and coaching company.
          </p>
        </section>
        <section data-tilt className="rounded-[1.75rem] bg-[#faeac0] p-6 lg:p-10" aria-labelledby="doing">
          <Headline id="doing" size="small">
            You learn by doing
          </Headline>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {trainingMethods.map((method) => (
              <li key={method} className="rounded-2xl bg-white/80 px-3.5 py-1.5 font-medium leading-snug">
                {method}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section id="gallery" className="shell scroll-mt-8 py-16 md:py-28" aria-labelledby="gallery-title">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <Headline id="gallery-title" size="panel" className="min-w-0 flex-1 basis-80">
            Moments from our trainings
          </Headline>
          <ButtonLink href={site.gallery} variant="outline">
            See the full gallery
          </ButtonLink>
        </div>
        <Gallery photos={photos} />
      </section>
    </>
  );
}
