import type { PageController } from "@/controllers/page.controller";
import { plural } from "@/lib/format";
import { site } from "@/models/site.model";
import { ButtonLink } from "@/views/components/Button";
import { Headline } from "@/views/components/Headline";
import { TeamDeck } from "@/views/components/TeamDeck";

type Instructor = ReturnType<typeof PageController.instructors>[number];

/** Two courses can share a name in different series; the second one then goes by its series. */
function linksFor({ name, courses, courseCount }: Instructor) {
  if (courses.length === 0) return [{ href: `/courses?instructor=${encodeURIComponent(name)}`, label: `See ${plural(courseCount, "course")}` }];
  return courses.map((course, index) => ({
    href: `/courses/${course.slug}`,
    label: courses.findIndex((other) => other.title === course.title) === index ? course.title : (course.subtitle?.split(" with ")[0] ?? course.title),
  }));
}

export function InstructorsView({ instructors }: { instructors: Instructor[] }) {
  return (
    <>
      <section className="p-2 md:p-2.5">
        <div className="flex min-h-[min(50rem,calc(100svh-1.25rem))] flex-col justify-center overflow-hidden rounded-[1.75rem] bg-[linear-gradient(115deg,#fff0c2,#ffe1ea_55%,#d9e2ff)] pb-10 pt-28">
          <div className="shell-framed">
            <TeamDeck team={instructors.map((person) => ({ name: person.name, role: person.role, bio: person.bio, photo: person.photo, links: linksFor(person) }))}>
              <Headline as="h1" size="page" className="max-lg:text-center">
                Instructors
              </Headline>
            </TeamDeck>
          </div>
        </div>
      </section>

      <section className="shell flex flex-col items-start gap-5 py-14 md:flex-row md:items-center md:justify-between md:py-24" aria-labelledby="teach">
        <div className="w-full md:flex-1">
          <Headline id="teach" size="panel">
            Teach on HASforall
          </Headline>
          <p className="mt-2 text-left text-xl text-ink-soft">Build your own course and earn from it.</p>
        </div>
        <ButtonLink href={site.teach}>Sign up as an instructor</ButtonLink>
      </section>
    </>
  );
}
