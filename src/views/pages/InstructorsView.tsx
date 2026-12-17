import Link from "next/link";
import type { PageController } from "@/controllers/page.controller";
import { plural } from "@/lib/format";
import { site } from "@/models/site.model";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { PageIntro } from "@/views/components/PageIntro";
import { Portrait } from "@/views/components/Portrait";

type Instructor = ReturnType<typeof PageController.instructors>[number];

/** Two courses can share a name in different series; the second one then goes by its series. */
function courseLabels({ courses }: Instructor) {
  return courses.map((course, index) => ({
    slug: course.slug,
    label: courses.findIndex((other) => other.title === course.title) === index ? course.title : (course.subtitle?.split(" with ")[0] ?? course.title),
  }));
}

export function InstructorsView({ instructors }: { instructors: Instructor[] }) {
  const [founder, ...coaches] = instructors;
  return (
    <>
      <PageIntro title="Instructors">
        <p className="text-left">The five people behind the courses.</p>
      </PageIntro>

      <section className="inset-panel grid overflow-hidden rounded-[1.75rem] bg-[#ffe4db] md:grid-cols-[2fr_3fr]" aria-label={founder.name}>
        <Portrait name={founder.name} photo={founder.photo} className="h-full rounded-none max-md:aspect-square! md:aspect-auto!" />
        <div className="flex flex-col items-start justify-center p-6 md:p-8 lg:p-12">
          <Headline size="panel">{founder.name}</Headline>
          <p className="mt-1 text-left text-xl text-ink/80">{founder.role}</p>
          <p className="mt-5 max-w-[56ch] text-left">{founder.bio}</p>
          <ButtonLink href={`/courses?instructor=${encodeURIComponent(founder.name)}`} className="mt-7">
            See {plural(founder.courseCount, "course")}
          </ButtonLink>
        </div>
      </section>

      <ul className="shell mt-12 grid gap-x-4 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
        {coaches.map((person) => (
          <li key={person.name} className="flex flex-col">
            <div className="max-sm:flex max-sm:items-center max-sm:gap-4">
              <div data-tilt className="rounded-3xl max-sm:w-28 max-sm:shrink-0">
                <Portrait name={person.name} photo={person.photo} />
              </div>
              <div className="sm:mt-5">
                <h2 className="text-2xl">{person.name}</h2>
                <p className="mt-1 text-left leading-snug text-ink-soft">{person.role}</p>
              </div>
            </div>
            <p className="mt-3 text-left text-base leading-normal">{person.bio}</p>
            <ul className="mt-3 text-base leading-snug">
              {courseLabels(person).map(({ slug, label }) => (
                <li key={slug}>
                  <Link href={`/courses/${slug}`} className="inline-block py-1 font-semibold text-blue underline-offset-4 hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <section className="inset-panel my-16 flex flex-col items-start gap-5 rounded-[1.75rem] bg-mist p-6 md:my-24 md:flex-row md:items-center md:justify-between lg:p-8" aria-labelledby="teach">
        <div className="w-full md:flex-1">
          <Headline id="teach" size="small">
            Teach on HASforall
          </Headline>
          <p className="mt-1.5 text-left text-ink-soft">Build your own course and earn from it.</p>
        </div>
        <ButtonLink href={site.teach} variant="outline">
          Sign up as an instructor
        </ButtonLink>
      </section>
    </>
  );
}
