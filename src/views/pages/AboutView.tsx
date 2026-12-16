import Link from "next/link";
import type { PageController } from "@/controllers/page.controller";
import { site } from "@/models/site.model";
import { ButtonLink } from "@/views/components/Button";
import { Gallery } from "@/views/components/Gallery";
import { Headline } from "@/views/components/Headline";
import { PictureHero } from "@/views/components/PictureHero";

export function AboutView({ trainingMethods, figures, photos }: ReturnType<typeof PageController.about>) {
  return (
    <>
      <PictureHero title="Everyone has their own measure" picture="about">
        <p>
          Happiness and Success Academy helps each person draw out theirs. The academy calls it your
          HAS quotient, and it is where the name HASforall comes from.
        </p>
      </PictureHero>

      <dl className="shell grid grid-cols-2 gap-x-6 gap-y-8 pt-16 md:pt-24 lg:grid-cols-4">
        {figures.map(([figure, label]) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="text-xl text-ink-soft">{label}</dt>
            <dd className="font-display whitespace-nowrap text-5xl font-semibold max-xs:text-4xl leading-none 2xl:text-6xl">{figure}</dd>
          </div>
        ))}
      </dl>

      <section className="shell grid gap-x-20 gap-y-14 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <Headline size="small">What we are here to do</Headline>
          <p className="mt-5 text-xl text-ink-soft">
            Our mission is to reach millions of people through training and coaching, so that they live
            with happiness and success. Our goal is to be the world&rsquo;s fastest growing training and
            coaching company.
          </p>
        </div>
        <div>
          <Headline size="small">Who started it</Headline>
          <p className="mt-5 text-xl text-ink-soft">
            Dr. Poorani founded the academy in Puducherry. She works with companies, colleges and
            schools, and runs free programmes for rural students.
          </p>
          <Link href="/instructors" className="mt-4 inline-block py-1 font-semibold underline decoration-blue decoration-2 underline-offset-4 hover:text-blue">
            Meet the instructors
          </Link>
        </div>
      </section>

      <section className="inset-panel rounded-[1.75rem] bg-mist">
        <div className="grid gap-10 px-5 py-16 md:px-10 md:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:px-14">
          <div>
            <Headline size="panel">You learn by doing</Headline>
            <p className="mt-5 max-w-[44ch] text-xl">
              The training is experiential. Sessions use activities and reflection, so you practise an
              idea as you learn it.
            </p>
          </div>
          <ul className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
            {trainingMethods.map((method) => (
              <li key={method} className="border-b border-ink/25 py-3.5 first:border-t">
                {method}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="gallery" className="shell pt-20 md:pt-28" aria-labelledby="gallery-title">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5">
          <Headline id="gallery-title" className="min-w-0 flex-1 basis-80">
            Moments from our trainings
          </Headline>
          <ButtonLink href={site.gallery} variant="outline">
            See the full gallery
          </ButtonLink>
        </div>
        <Gallery photos={photos} />
      </section>

      <section className="shell flex flex-col items-start gap-6 py-20 md:flex-row md:items-center md:justify-between">
        <div className="w-full md:flex-1">
          <Headline size="small">Visit us in Heritage Town</Headline>
          <p className="mt-3 text-ink-soft">
            {site.address[0]}, Puducherry. Open {site.hours}.
          </p>
        </div>
        <ButtonLink href={site.mapUrl} variant="outline">
          Open in Google Maps
        </ButtonLink>
      </section>
    </>
  );
}
